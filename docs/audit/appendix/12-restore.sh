#!/usr/bin/env bash
# DROMOS, brings a nightly copy back into a NEW, EMPTY project. Belongs to 12-INFRASTRUCTURE.md, chapter 9.3 (finding OPS-06).
# Place: in the top folder of the private repository of the copy, next to 12-copy-extras.sql and 12-copy-numbers.sql.
# Use:   NEW_DB_URL='<connection text of the new project>' bash 12-restore.sh dromos-2027-01-15.tar.gz.age backup-key.txt
# State on 25 December 2026: NOT part of the product yet. Tested in a local copy with invented data for four states of the database:
# decrypt, unpack, all psql calls, the stop at a project that is not empty, the comparison at the end. A hosted project was not available.
# Needs: the programs age and psql and the private half of the key. Everything else is inside the copy (12-nightly-copy.yml).
set -euo pipefail
umask 077

COPY=${1:?name of the encrypted copy is missing}
KEY=${2:?file with the private key is missing}
: "${NEW_DB_URL:?connection text of the NEW project is missing. Never use the one of production}"

# Safety: only into an empty project. The damaged one stays as it is, you still need it to compare.
found=$(psql "$NEW_DB_URL" -Atc "select count(*) from pg_tables where schemaname = 'public'")
if [ "$found" -ne 0 ]; then echo "This project already has $found tables. Nothing was changed."; exit 1; fi

# A folder of an earlier try can hold personal data and would be mixed with the new copy.
if [ -e restore ]; then echo "The folder restore of an earlier try is still here. It can hold personal data. Delete it and start again. Nothing was changed."; exit 1; fi
mkdir restore
age -d -i "$KEY" "$COPY" | tar -xz -C restore
for part in roles.sql schema.sql data.sql history_schema.sql history_data.sql extras.sql numbers.sql numbers.txt; do
  test -s "restore/$part" || { echo "The part $part is missing in this copy. Nothing was changed."; exit 1; }
done

# A new project gives away rights on every new table by itself. The first three lines switch that off: the copy brings its own rights.
psql --quiet --single-transaction --variable ON_ERROR_STOP=1 \
  --command 'alter default privileges in schema public revoke all on tables from anon, authenticated, service_role' \
  --command 'alter default privileges in schema public revoke all on sequences from anon, authenticated, service_role' \
  --command 'alter default privileges in schema public revoke all on functions from anon, authenticated, service_role' \
  --file restore/roles.sql --file restore/schema.sql \
  --command 'SET session_replication_role = replica' \
  --file restore/data.sql --dbname "$NEW_DB_URL"

psql --quiet --single-transaction --variable ON_ERROR_STOP=1 \
  --file restore/history_schema.sql --file restore/history_data.sql --dbname "$NEW_DB_URL"

good=yes
psql --quiet --single-transaction --variable ON_ERROR_STOP=1 --file restore/extras.sql --dbname "$NEW_DB_URL" || {
  good=no; echo "The data is in, the last part is not. Correct restore/extras.sql and run it again before anybody uses this project."; }

# Count again and compare with the numbers that the nightly copy wrote down in production.
psql --quiet --no-align --tuples-only --field-separator ': ' --variable ON_ERROR_STOP=1 --file restore/numbers.sql --dbname "$NEW_DB_URL" > restore/numbers-now.txt
if diff restore/numbers.txt restore/numbers-now.txt; then
  echo "All $(wc -l < restore/numbers.txt) control numbers are the same as in production on the night of the copy."
else
  good=no; echo "These numbers differ (< production, > this project). A few rows can come from changes during the copy. Every other line must be the same."
fi

echo "Still to do by hand: files from restore/files, sign-in settings, mail sender, keys, timers (chapters 9.3 and 9.4)."
echo "Then delete the folder restore. It contains personal data."
[ "$good" = yes ]
