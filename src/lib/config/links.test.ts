// Every address in the code must exist, and one that is switched off may only be used behind its switch.
//
// The build checks links and the router by itself (`typedRoutes` in next.config.js). This test reads the code with
// the TypeScript parser and checks everything else too: forms, requests, redirects, constants, WhatsApp answers.
// After a fault: correct the address, put it behind its switch, or add an exception with the reason.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { FEATURES, isOn, isSwitchedOff, type FeatureKey } from './features';
import { AFTER_LOGIN, ROUTES, SITE_URL } from '../constants';

type Problem = 'does not exist' | 'is switched off';

// `*` stands for a part that the code learns only later. Without `problem` the exception counts for both.
const EXCEPTIONS: { file: string; address: RegExp; problem?: Problem; reason: string }[] = [
  { file: 'lib/config/features.ts', address: /./, reason: 'the switches: each names the beginning of its addresses' },
  { file: 'lib/constants.ts', address: /./, problem: 'is switched off', reason: 'only names, every use of ROUTES is checked' },
  { file: 'middleware.ts', address: /\/:path\*$/, problem: 'does not exist', reason: 'patterns: where the middleware runs' },
  { file: 'middleware.ts', address: /^\/_switched-off$/, problem: 'does not exist', reason: 'on purpose, so that the app shows not-found.tsx' },
  { file: 'app/robots.ts', address: /^\/api\/$/, problem: 'does not exist', reason: 'the beginning of all server addresses' },
  { file: 'app/auth/register/page.tsx', address: /^\*\/licence-/, problem: 'does not exist', reason: 'names of files in the storage' },
  { file: 'app/app/notifications/HandoffActions.tsx', address: /^\/api\/handoff\//, problem: 'is switched off', reason: "the page shows it only behind isOn('handoff')" },
  { file: 'lib/services/whatsapp/replies.ts', address: /^\/app\/ride\//, problem: 'is switched off', reason: 'the switch comes in as a parameter, replies.test.ts checks both ways' },
];

const SRC = path.join(__dirname, '../..');
const KEYS = Object.keys(FEATURES) as FeatureKey[];

const filesIn = (folder: string) =>
  readdirSync(path.join(SRC, folder), { recursive: true, encoding: 'utf8' }).map((file) => file.split(path.sep).join('/'));

// The address of a file in src/app, as its folders say. Folders in round brackets are no part of it.
const addressOf = (file: string) => '/' + file.split('/').slice(0, -1).filter((part) => !part.startsWith('(')).join('/');

const EXISTING = [
  ...filesIn('app').filter((file) => /(^|\/)(page|route)\.tsx?$/.test(file)).map(addressOf),
  ...filesIn('app').filter((file) => file === 'sitemap.ts').map(() => '/sitemap.xml'),
  ...filesIn('../public').map((file) => `/${file}`),
];

// A part in square brackets fits to any text, every other part must be the same.
function exists(address: string): boolean {
  const parts = address.split('/');
  return EXISTING.map((known) => known.split('/')).some(
    (known) => known.length === parts.length && known.every((part, i) => part === parts[i] || (part.startsWith('[') && parts[i] !== '')),
  );
}

const isOperation = (node: ts.Node, kind: ts.SyntaxKind): node is ts.BinaryExpression =>
  ts.isBinaryExpression(node) && node.operatorToken.kind === kind;
const isAnd = (node: ts.Node) => isOperation(node, ts.SyntaxKind.AmpersandAmpersandToken);
const isPlus = (node: ts.Node) => isOperation(node, ts.SyntaxKind.PlusToken);

// What the code says about a text, null for everything that is no text.
function textOf(node: ts.Node): string | null {
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isTemplateExpression(node)) {
    return node.templateSpans.reduce((text, { expression, literal }) => text + (textOf(expression) ?? '*') + literal.text, node.head.text);
  }
  if (isPlus(node)) {
    const [left, right] = [textOf(node.left), textOf(node.right)];
    return left === null && right === null ? null : (left ?? '*') + (right ?? '*');
  }
  if (ts.isPropertyAccessExpression(node) && node.expression.getText() === 'ROUTES') {
    return ROUTES[node.name.text as keyof typeof ROUTES] ?? `/ROUTES.${node.name.text}`; // an unknown name is a fault too
  }
  return ts.isIdentifier(node) && node.text === 'AFTER_LOGIN' ? AFTER_LOGIN : null;
}

const CALLS = /^(fetch|redirect|permanentRedirect|NextResponse\.(redirect|rewrite)|router\.(push|replace|prefetch)|(window\.)?location\.(assign|replace))$/;

// True where the code goes to the address or asks it. There it is one also without the slash.
function isTarget(node: ts.Node): boolean {
  const { parent } = node;
  if (ts.isParenthesizedExpression(parent) || ts.isJsxExpression(parent) || ts.isAsExpression(parent)) return isTarget(parent);
  if (ts.isConditionalExpression(parent)) return node !== parent.condition && isTarget(parent);
  if (ts.isNewExpression(parent)) return parent.expression.getText() === 'URL' && node === parent.arguments?.[0] && isTarget(parent);
  if (ts.isJsxAttribute(parent) || ts.isPropertyAssignment(parent)) return /^(href|action|formAction|location)$/.test(parent.name.getText());
  if (ts.isCallExpression(parent)) return node === parent.arguments[0] && CALLS.test(parent.expression.getText());
  if (!ts.isBinaryExpression(parent) || node !== parent.right) return false;
  return isOperation(parent, ts.SyntaxKind.EqualsToken) ? /(^|\.)location(\.href)?$/.test(parent.left.getText()) : isTarget(parent);
}

// pathname.startsWith('/app') and pathname === '/app' lead nowhere.
const isCompared = ({ parent }: ts.Node) =>
  (ts.isCallExpression(parent) && /\.startsWith$/.test(parent.expression.getText())) ||
  (ts.isBinaryExpression(parent) && /^[!=]==$/.test(parent.operatorToken.getText()));

// Every word that starts with a slash, also after an unknown beginning such as `${APP_URL}` or our own web address.
function addressesIn(written: string, target: boolean): string[] {
  const text = written.replaceAll(`${SITE_URL}/`, '*/');
  if (/^(https?|mailto|tel):/.test(text)) return [];
  if (text === '/' || (target && !/^\*[^/]/.test(text))) return [text];
  return text.split(/\s+/).filter((word) => /^\*?\/[a-z_]/i.test(word));
}

// True when a condition holds only while the switch is on: isOn('key'), alone or joined with others by &&.
function asksFor(key: FeatureKey, condition: ts.Node): boolean {
  if (ts.isParenthesizedExpression(condition)) return asksFor(key, condition.expression);
  if (isAnd(condition)) return asksFor(key, condition.left) || asksFor(key, condition.right);
  return condition.getText() === `isOn('${key}')`;
}

// True when this place is reached only while the switch is on.
function isBehind(key: FeatureKey, node: ts.Node): boolean {
  const { parent } = node;
  if (!parent) return false;
  if (isAnd(parent) && node === parent.right && asksFor(key, parent.left)) return true;
  if (ts.isConditionalExpression(parent) && node === parent.whenTrue && asksFor(key, parent.condition)) return true;
  if (ts.isIfStatement(parent) && node === parent.thenStatement && asksFor(key, parent.expression)) return true;
  return isBehind(key, parent);
}

// One line for each fault, with the file and the line in it.
function faultsIn(file: string, code: string): string[] {
  const faults: string[] = [];
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);
  const belongsToClosedPage = file.startsWith('app/') && isSwitchedOff(addressOf(file.slice('app/'.length)));

  function check(address: string, node: ts.Node) {
    const report = (problem: Problem, hint = '') => {
      if (EXCEPTIONS.some((e) => e.file === file && e.address.test(address) && (e.problem ?? problem) === problem)) return;
      faults.push(`src/${file}:${source.getLineAndCharacterOfPosition(node.getStart()).line + 1} ${address} ${problem}${hint}`);
    };
    const page = address.replace(/^\*/, '').split(/[?#]/)[0];
    if (page === '' && address.length > 1) return; // stays on the page: "?tab=leg", "#top"
    if (!exists(page)) return report('does not exist');
    const key = KEYS.find((k) => !isOn(k) && FEATURES[k].paths.some((p) => `${page}/`.startsWith(`${p}/`)));
    if (key && !belongsToClosedPage && !isBehind(key, node)) report('is switched off', `, it needs isOn('${key}')`);
  }

  (function read(node: ts.Node) {
    const isPart = node.parent && (ts.isTemplateSpan(node.parent) || isPlus(node.parent));
    const text = isPart ? null : textOf(node);
    if (text !== null && !isCompared(node)) addressesIn(text, isTarget(node)).forEach((address) => check(address, node));
    ts.forEachChild(node, read);
  })(source);
  return faults;
}

test('every address in the code exists, and one that is switched off is used only behind its switch', () => {
  const files = filesIn('').filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file));
  assert.deepEqual(files.flatMap((file) => faultsIn(file, readFileSync(path.join(SRC, file), 'utf8'))), []);
});

// The test above stays green when the reader sees nothing. So the reader gets small pieces of code here.
const faultsInPiece = (code: string) => faultsIn('app/app/rides/page.tsx', code);

test('the reader finds a wrong address in every place where one can stand', () => {
  for (const code of [
    `<Link href="/app/nothing" />`,
    `<Link href={ROUTES.nothing} />`,
    `<a href={ready ? '/app/rides' : '/app/nothing?tab=leg'} />`,
    `<a href="#" />`,
    `<form action="/app/nothing" method="post" />`,
    `<button formAction={('/app/nothing')} />`,
    `<img src="/nothing.png" />`,
    `const menu = [{ href: '/app/nothing', label: 'Menu' }]`,
    `const ADDRESSES = { menu: '/app/nothing' }`,
    `fetch('app/nothing')`,
    'router.push(`/app/rides/${id}`)',
    `router.replace('/app/nothing')`,
    `router.prefetch('/app/nothing#top')`,
    `redirect('/app/driver')`,
    `NextResponse.redirect(new URL('/app/nothing', request.url))`,
    `new NextResponse(null, { headers: { location: 'app/nothing' } })`,
    `window.location.href = '/app/nothing'`,
    `window.location.assign('/app/rides/' + id)`,
    'const text = `Your leg is online: ${appUrl}/app/nothing/${id}`',
    `const text = 'Your leg is online: ${SITE_URL}/app/nothing'`,
  ]) {
    assert.equal(faultsInPiece(`\n${code};`).length, 1, code);
    assert.match(faultsInPiece(`\n${code};`)[0], /^src\/app\/app\/rides\/page\.tsx:2 \S+ does not exist$/);
  }
});

test('the reader accepts what is right', () => {
  for (const code of [
    `<Link href="/" />`,
    '<Link href={`/app/driver/${id}?from=${from}`} />',
    '<Link href={`${ROUTES.post}?tab=leg#top`} />',
    `<a href="#top" />`,
    `<a href="mailto:office@example.test" />`,
    `<a href={photoAddress} />`,
    `<link href="/manifest.json" />`,
    `<p>49 euro /month</p>`,
    `if (pathname.startsWith('/app') || pathname === '/admin/') load()`,
    'NextResponse.redirect(`${origin}/auth/login?error=auth`)',
  ]) assert.deepEqual(faultsInPiece(code), [], code);
});

test('the reader accepts a switched-off address only behind its own switch', (t) => {
  const [off, other] = KEYS.filter((key) => !isOn(key) && FEATURES[key].paths.some(exists));
  if (!other) return t.skip('fewer than two functions are switched off');
  const page = FEATURES[off].paths.find(exists);
  const link = `<Link href="${page}" />`;

  for (const code of [
    `isOn('${off}') && ${link}`,
    `(ready && isOn('${off}')) && (many || ${link})`,
    `isOn('${off}') ? ${link} : null`,
    `if (ready && isOn('${off}')) router.push('${page}')`,
  ]) assert.deepEqual(faultsInPiece(code), [], code);

  for (const code of [
    link,
    `isOn('${other}') && ${link}`,
    `!isOn('${off}') && ${link}`,
    `isOn('${off}') || ${link}`,
    `isOn('${off}') ? null : ${link}`,
    `(ready || isOn('${off}')) && ${link}`,
    `if (isOn('${off}')) load(); else router.push('${page}')`,
  ]) assert.deepEqual(faultsInPiece(code), [`src/app/app/rides/page.tsx:1 ${page} is switched off, it needs isOn('${off}')`], code);

  // The pages of a function that is itself off may use every other one.
  assert.deepEqual(faultsIn(`app${FEATURES[other].paths.find(exists)}/page.tsx`, link), []);
});
