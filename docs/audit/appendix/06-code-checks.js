// DROMOS, SIX COUNTS OF THE CODE. Belongs to 06-FRONTEND-AUDIT.md (findings BE-21, FE-03, FE-10, FE-14, FE-16, FE-19, FE-21).
// What it is: the counting scripts of this audit in one file. Some findings are done when "the script reports 0". This is that script.
// It only reads the files below src/. It changes nothing and needs no database and no connection. It uses the TypeScript package of the project.
// State on 24 December 2026: run with Node 22.24 and TypeScript 5.9.3. It is a proposal and NOT part of the product yet.
// Suggested place: scripts/code-checks.js
//
// Use:     node 06-code-checks.js <project folder> <count> [only this folder or file below src/]
//
// Count    What it looks for                                                       Result on commit 4684151
// links    addresses that do not exist, pages that no other file links to (FE-19)  6 places with 5 addresses, 3 pages
// unused   files that nothing reaches, exported names that nobody takes (FE-10)    6 files, 29 + 19 names, 1 package
// names    fields, buttons and links without a name (FE-21), small text (FE-16)    96 of 125, 12 of 99, 22 of 106, 53 of 110
// texts    visible texts that stand directly in the code (FE-14)                   1,245 in 96 files, about 5 percent are not real texts
// results  database and server calls whose failure nobody looks at (FE-03)         23 of 39 writes, 72 of 73 reads, 6 of 29 calls
// types    places where the type check is switched off (BE-21)                     any 32, double 4, as 137, never empty 14
//
// Example for the pipeline, after the texts of a folder have moved to the language files: node scripts/code-checks.js . texts app/app/rides
// Exit code 1 when something is found, so that the pipeline stops. Exit code 2 when the call is wrong.
const fs = require('fs'), path = require('path');
const [root = '.', count = '', only = ''] = process.argv.slice(2);
const SRC = path.join(path.resolve(root), 'src'), KINDS = ['links', 'unused', 'names', 'texts', 'results', 'types'];
if (!KINDS.includes(count) || !fs.existsSync(SRC)) { console.log(`Use: node ${path.basename(__filename)} <project folder> <${KINDS.join('|')}> [folder or file below src/]`); process.exit(2); }
const ts = require(require.resolve('typescript', { paths: [path.resolve(root)] }));
const K = ts.SyntaxKind;

// ---------- shared helpers ----------
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const rel = (file) => path.relative(SRC, file).split(path.sep).join('/');
const isTest = (file) => /\.test\.tsx?$/.test(file);
const all = walk(SRC).filter((f) => /\.tsx?$/.test(f)).sort();
const live = all.filter((f) => !isTest(f));
const wanted = (file) => rel(file).startsWith(only);
const trees = new Map();
const tree = (file) => {
  if (!trees.has(file)) trees.set(file, ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
  return trees.get(file);
};
const each = (node, visit) => { visit(node); ts.forEachChild(node, (child) => each(child, visit)); };
const at = (file, node) => `${rel(file)}:${tree(file).getLineAndCharacterOfPosition(node.getStart()).line + 1}`;
const isText = (n) => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) || ts.isTemplateExpression(n);
const textOf = (n, gap) => (ts.isTemplateExpression(n) ? n.head.text + n.templateSpans.map((s) => gap + s.literal.text).join('') : n.text);
const attributes = (el) => Object.fromEntries(el.attributes.properties.filter(ts.isJsxAttribute).map((a) => [a.name.getText(),
  !a.initializer ? 'true' : ts.isStringLiteral(a.initializer) ? a.initializer.text : a.initializer.getText()]));
const opening = (n) => (ts.isJsxElement(n) ? n.openingElement : ts.isJsxSelfClosingElement(n) ? n : null);
let found = 0;
// stops = false: only for information, does not stop the pipeline
const report = (title, places, stops = true) => { if (stops) found += places.length; console.log(`\n${title}: ${places.length}`); places.forEach((p) => console.log('  ' + p)); };

// ---------- 1. links ----------
function links() {
  const address = (file) => '/' + path.dirname(rel(file)).split('/').slice(1).filter((part) => !/^\(.*\)$/.test(part)).join('/');
  const pages = live.filter((f) => /^app\/(.*\/)?page\.tsx$/.test(rel(f)));
  const targets = [...pages, ...live.filter((f) => /^app\/.*route\.ts$/.test(rel(f)))].map(address);
  const pattern = (a) => new RegExp('^' + a.replace(/\[[^\]]+\]/g, '[^/]+') + '$');
  const used = [];
  for (const file of live.filter((f) => !/^(middleware|app\/(robots|sitemap))\.ts$/.test(rel(f)))) {
    each(tree(file), (n) => {
      if (!isText(n) || ts.isImportDeclaration(n.parent)) return;
      const hit = textOf(n, '[x]').match(/^(?:\[x\](?=\/(?:app|admin|auth|api|concierge|pricing)\b))?(\/[\w\-/[\]]*)(?:[?#].*)?$/);
      if (!hit) return;
      const to = hit[1].replace(/(.)\/$/, '$1');
      // An address in a shared list, such as ROUTES.rides, counts in the files that use this entry.
      let list = n.parent;
      while (list && !ts.isVariableDeclaration(list) && !ts.isFunctionLike(list)) list = list.parent;
      if (ts.isPropertyAssignment(n.parent) && list?.name && /^[A-Z_]+$/.test(list.name.getText())) {
        const entry = `${list.name.getText()}.${n.parent.name.getText()}`;
        live.filter((f) => new RegExp(`\\b${entry}\\b`).test(tree(f).text)).forEach((f) => used.push({ to, from: `${rel(f)} (${entry})`, file: f }));
      } else used.push({ to, from: at(file, n), file });
    });
  }
  report('Addresses in the code that do not exist (FE-19)', used.filter((u) => wanted(u.file) && !targets.some((t) => pattern(t).test(u.to))).map((u) => `${u.from} -> ${u.to}`));
  report('Pages that no other file links to', pages.filter((p) => wanted(p) && address(p) !== '/' && !used.some((u) => u.file !== p && pattern(address(p)).test(u.to))).map(address));
}

// ---------- 2. unused ----------
function unused() {
  const start = /^(middleware\.ts|app\/(.*\/)?(page|layout|route|loading|error|not-found|global-error|template|default|robots|sitemap|manifest|icon|opengraph-image)\.tsx?)$/;
  const resolve = (from, name) => {
    const base = name.startsWith('@/') ? path.join(SRC, name.slice(2)) : name.startsWith('.') ? path.resolve(path.dirname(from), name) : null;
    return base && ['', '.ts', '.tsx', '/index.ts', '/index.tsx'].map((end) => base + end).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
  };
  const needs = new Map(all.map((f) => [f, new Set()]));
  const taken = new Map(all.map((f) => [f, []])); // file -> [{ name, by }]
  const packages = new Set();
  for (const file of all) each(tree(file), (n) => {
    const dynamic = ts.isCallExpression(n) && n.expression.kind === K.ImportKeyword;
    const source = dynamic ? n.arguments[0] : (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) && n.moduleSpecifier;
    if (!source || !ts.isStringLiteral(source)) return;
    const target = resolve(file, source.text);
    if (target && !needs.has(target)) return; // a style file
    if (!target) { packages.add(source.text.split('/').slice(0, source.text.startsWith('@') ? 2 : 1).join('/')); return; }
    needs.get(file).add(target);
    const bindings = dynamic ? null : ts.isImportDeclaration(n) ? n.importClause?.namedBindings : n.exportClause;
    if (n.importClause?.name) taken.get(target).push({ name: 'default', by: file });
    if (bindings?.elements) bindings.elements.forEach((e) => taken.get(target).push({ name: (e.propertyName || e.name).text, by: file }));
    else if (dynamic || bindings || ts.isExportDeclaration(n)) taken.get(target).push({ name: '*', by: file });
  });
  const reached = new Set();
  const reach = (file) => { if (!reached.has(file)) { reached.add(file); needs.get(file).forEach(reach); } };
  live.filter((f) => start.test(rel(f))).forEach(reach);
  report('Files that no page and no server address reaches (FE-10)', live.filter((f) => !reached.has(f) && wanted(f)).map((f) => `${rel(f)} (${fs.readFileSync(f, 'utf8').split('\n').length - 1} lines)`));

  const names = { 'in files that nothing reaches': [], 'used nowhere': [], 'used only by tests': [], 'used only in their own file': [] };
  for (const file of live.filter((f) => !start.test(rel(f)) && wanted(f))) {
    const add = (name, node) => {
      const by = taken.get(file).filter((t) => t.name === name || t.name === '*').map((t) => t.by);
      if (by.some((f) => !isTest(f) && reached.has(f))) return;
      let inOwnFile = -1; // the declaration itself does not count
      each(tree(file), (n) => { if (ts.isIdentifier(n) && n.text === name) inOwnFile++; });
      names[!reached.has(file) ? 'in files that nothing reaches' : by.some(isTest) ? 'used only by tests' : inOwnFile > 0 ? 'used only in their own file' : 'used nowhere'].push(`${at(file, node)} ${name}`);
    };
    ts.forEachChild(tree(file), (n) => {
      const words = (n.modifiers || []).map((m) => m.kind);
      if (!words.includes(K.ExportKeyword)) return;
      if (words.includes(K.DefaultKeyword)) add('default', n);
      else if (n.declarationList) n.declarationList.declarations.forEach((d) => add(d.name.getText(), d));
      else if (n.name) add(n.name.text, n);
    });
  }
  for (const [kind, list] of Object.entries(names)) report(`Exported names ${kind}`, list, !/only/.test(kind));
  const { dependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  if (!only) report('Packages that no file imports (react-dom is needed by the framework)', Object.keys(dependencies).filter((p) => !packages.has(p) && p !== 'react-dom'));
}

// ---------- 3. names ----------
function names() {
  const list = { fields: [], small: [], buttons: [], tooltips: [], links: [] };
  const total = { fields: 0, typing: 0, buttons: 0, links: 0 };
  // Does the element contain a readable text, or a value that becomes one?
  const hasText = (element) => {
    let yes = false;
    const jsx = (n) => {
      if (ts.isJsxText(n) && n.text.trim()) yes = true;
      else if (ts.isJsxExpression(n) && n.expression && !ts.isJsxAttribute(n.parent)) value(n.expression);
      else ts.forEachChild(n, jsx);
    };
    const value = (n) => {
      if (ts.isJsxElement(n) || ts.isJsxSelfClosingElement(n) || ts.isJsxFragment(n)) return ts.forEachChild(n, jsx);
      const p = n.parent;
      const onlyAsked = (ts.isConditionalExpression(p) && p.condition === n) || ts.isPrefixUnaryExpression(p)
        || (ts.isBinaryExpression(p) && p.left === n && p.operatorToken.kind === K.AmpersandAmpersandToken);
      if (onlyAsked || ts.isJsxAttribute(p)) return;
      if ((isText(n) && textOf(n, 'x').trim()) || ts.isIdentifier(n) || ts.isPropertyAccessExpression(n)) yes = true;
      else ts.forEachChild(n, value);
    };
    (element.children || []).forEach(jsx);
    return yes;
  };
  for (const file of live.filter((f) => f.endsWith('.tsx') && wanted(f))) {
    const labelled = new Set([...fs.readFileSync(file, 'utf8').matchAll(/htmlFor=(?:"([^"]+)"|\{([^}]+)\})/g)].map((m) => m[1] || m[2]));
    each(tree(file), (n) => {
      const el = opening(n);
      if (!el) return;
      const tag = el.tagName.getText(), a = attributes(el), place = at(file, n);
      if (['input', 'select', 'textarea'].includes(tag) && a.type !== 'hidden') {
        total.fields++;
        let inLabel = false;
        for (let p = n.parent; p; p = p.parent) if (ts.isJsxElement(p) && /^(label|Field)$/.test(p.openingElement.tagName.getText())) inLabel = true;
        if (!inLabel && !a['aria-label'] && !a['aria-labelledby'] && !labelled.has((a.id || '').replace(/[{}]/g, ''))) list.fields.push(place);
        if (!/checkbox|radio|file|range/.test(a.type || '')) {
          total.typing++;
          if (/text-(sm|xs)\b/.test((a.className || '').replace(/file:text-(sm|xs)/g, ''))) list.small.push(place);
        }
      }
      if (['button', 'a', 'Link'].includes(tag)) {
        const kind = tag === 'button' ? 'buttons' : 'links';
        total[kind]++;
        if (!a['aria-label'] && !hasText(n)) list[a.title ? 'tooltips' : kind].push(place);
      }
    });
  }
  report(`Fields without a tied label, of ${total.fields} (FE-21)`, list.fields);
  report(`Buttons without any name, of ${total.buttons}`, list.buttons);
  report('Buttons and links that have only a tooltip', list.tooltips);
  report(`Links without any name, of ${total.links}`, list.links);
  report(`Fields with text under 16 px, of ${total.typing} for typing or choosing (FE-16)`, list.small);
}

// ---------- 4. texts ----------
function texts() {
  const VISIBLE = new Set('placeholder title aria-label alt label description helper hint subtitle text heading emptyText'.split(' '));
  const FIELDS = new Set('label title description desc text message heading subtitle cta question answer q a hint placeholder badge detail note body helper blurb tagline period name features siteName alt rationale shortLabel'.split(' '));
  const SAYS = /^(set[A-Z]\w*(Error|Message|Notice|Success|Status|Info)\w*|setError|(window\.)?(alert|confirm)|addToast|toast|showToast|prompt)$/;
  const letters = /[A-Za-zΑ-Ωα-ωά-ώΆ-Ώ]/, greek = /[Α-Ωα-ωά-ώΆ-Ώ]/;
  const technical = (s) => /^[a-z0-9]+([_\-:./][a-z0-9*]+)+$/.test(s) || /^(https?:|\/|#|\.|@|--)/.test(s) || (/^[a-z]+$/.test(s) && s.length < 16);
  const rows = new Map();
  for (const file of live.filter((f) => rel(f) !== 'lib/i18n.ts' && wanted(f))) {
    const name = rel(file), server = name.startsWith('app/api/');
    const add = (node, raw) => {
      const s = raw.replace(/&[a-z]+;|&#\d+;/g, ' ').replace(/\s+/g, ' ').trim();
      if (s.length > 1 && letters.test(s)) rows.set(`${at(file, node)}:${s}`, { file: name, place: at(file, node), s });
    };
    const values = (n) => {
      if (isText(n)) { const s = textOf(n, ' … '); if (!technical(s) || /\s/.test(s)) add(n, s); }
      else if (ts.isConditionalExpression(n)) { values(n.whenTrue); values(n.whenFalse); }
      else if (ts.isBinaryExpression(n) && ['||', '??', '&&', '+'].includes(n.operatorToken.getText())) { if (n.operatorToken.getText() !== '&&') values(n.left); values(n.right); }
      else if (ts.isParenthesizedExpression(n)) values(n.expression);
      else if (ts.isArrayLiteralExpression(n)) n.elements.forEach(values);
    };
    each(tree(file), (n) => {
      if (ts.isJsxText(n)) add(n, n.text);
      else if (ts.isJsxExpression(n) && n.expression && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))) values(n.expression);
      else if (ts.isJsxAttribute(n) && VISIBLE.has(n.name.getText()) && n.initializer) {
        if (ts.isStringLiteral(n.initializer)) add(n, n.initializer.text);
        else if (n.initializer.expression) values(n.initializer.expression);
      }
      else if (ts.isPropertyAssignment(n) && FIELDS.has(n.name.getText().replace(/['"]/g, ''))) values(n.initializer);
      else if (ts.isPropertyAssignment(n) && n.name.getText() === 'error' && server && isText(n.initializer) && /\s/.test(textOf(n.initializer, ' … '))) add(n, textOf(n.initializer, ' … '));
      else if (ts.isCallExpression(n) && SAYS.test(n.expression.getText())) n.arguments.forEach(values);
      else if (ts.isNewExpression(n) && /Error$/.test(n.expression.getText())) (n.arguments || []).filter((a) => isText(a) && /\s/.test(textOf(a, ' … '))).forEach((a) => add(a, textOf(a, ' … ')));
    });
    // Files that hold nothing but texts and lists of names: every string with a blank or a capital letter counts.
    if (/(whatsapp\/replies|types\/messaging|constants|constants\/locations)\.ts$/.test(name)) each(tree(file), (n) => {
      if (!isText(n) || ts.isImportDeclaration(n.parent) || ts.isLiteralTypeNode(n.parent)) return;
      const s = textOf(n, ' … '), clean = s.replace(/\s+/g, ' ').trim();
      if (letters.test(s) && /[\sA-ZΑ-Ω]/.test(s) && ![...rows.values()].some((r) => r.file === name && r.s === clean)) add(n, s);
    });
  }
  const list = [...rows.values()];
  console.log(`Different texts: ${new Set(list.map((r) => r.s)).size}, words: ${list.reduce((sum, r) => sum + r.s.split(/\s+/).length, 0)}, files: ${new Set(list.map((r) => r.file)).size}, with Greek letters: ${list.filter((r) => greek.test(r.s)).length}`);
  report('Texts that stand directly in the code (FE-14)', list.map((r) => `${r.place} ${r.s.slice(0, 90)}`));
}

// ---------- 5. results ----------
function results() {
  const out = { writes: [], reads: [], server: [] }, total = { writes: 0, reads: 0, server: 0 };
  const screens = live.filter((f) => !/^(app\/.*route\.ts|lib\/(?!hooks\/).*|types\/.*)$/.test(rel(f)) || rel(f) === 'app/auth/callback/route.ts');
  // supabase.from('x').insert(..).select() -> ['supabase', 'from', 'insert', 'select']
  const chain = (n) => {
    const words = [];
    for (let c = n; c; c = c.expression) {
      if (ts.isPropertyAccessExpression(c)) words.unshift(c.name.text);
      else if (ts.isIdentifier(c)) words.unshift(c.text);
      else if (!ts.isCallExpression(c) && !ts.isParenthesizedExpression(c) && !ts.isAwaitExpression(c) && !ts.isAsExpression(c) && !ts.isNonNullExpression(c)) break;
    }
    return words;
  };
  for (const file of screens.filter(wanted)) each(tree(file), (n) => {
    if (!ts.isCallExpression(n)) return;
    if (n.expression.getText() === 'fetch') {
      total.server++;
      let caught = false;
      for (let p = n.parent; p; p = p.parent) if (ts.isTryStatement(p) && p.catchClause) caught = true;
      if (!caught) out.server.push(at(file, n));
      return;
    }
    if (ts.isPropertyAccessExpression(n.parent) && n.parent.expression === n) return; // only the end of a chain
    const words = chain(n);
    const action = words.find((w) => ['insert', 'update', 'upsert', 'delete'].includes(w));
    if (words.includes('storage') || !(words.includes('rpc') || (words.includes('from') && (action || words.includes('select'))))) return;
    let p = n.parent;
    while (ts.isAwaitExpression(p) || ts.isParenthesizedExpression(p) || ts.isAsExpression(p)) p = p.parent;
    const looksAtError = ts.isVariableDeclaration(p) && (ts.isObjectBindingPattern(p.name)
      ? p.name.elements.some((e) => (e.propertyName || e.name).getText() === 'error')
      : new RegExp(`\\b${p.name.getText()}\\??\\.error|\\{[^}]*\\berror\\b[^}]*\\} = await ${p.name.getText()}\\b`).test(tree(file).text));
    const kind = action ? 'writes' : 'reads';
    total[kind]++;
    if (!looksAtError) out[kind].push(`${at(file, n)} ${action || ''}`);
  });
  report(`Database writes of the screens whose failure nobody looks at, of ${total.writes} (FE-03)`, out.writes);
  report(`Database reads of the screens whose failure nobody looks at, of ${total.reads}`, out.reads);
  report(`Calls to the own server without protection against a lost connection, of ${total.server}`, out.server);
}

// ---------- 6. types ----------
function types() {
  const list = { any: [], double: [], cast: [], never: [] };
  for (const file of live.filter(wanted)) each(tree(file), (n) => {
    if (n.kind === K.AnyKeyword) list.any.push(at(file, n));
    if (ts.isNonNullExpression(n)) list.never.push(at(file, n));
    if (!ts.isAsExpression(n) || ['const', 'unknown'].includes(n.type.getText())) return;
    if (ts.isAsExpression(n.expression) && n.expression.type.getText() === 'unknown') list.double.push(at(file, n));
    else if (!/^Record</.test(n.type.getText())) list.cast.push(at(file, n));
  });
  report('any (BE-21)', list.any);
  report('Double assertions (as unknown as ...)', list.double);
  report('Assertions (as ...)', list.cast, false);
  report('Declared never empty (!)', list.never, false);
}

({ links, unused, names, texts, results, types })[count]();
process.exit(found ? 1 : 0);
