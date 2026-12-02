// Checks on the built site. Run `npm run build` first; these read dist/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, relative } from 'node:path';

const DIST = 'dist';
const DOCS = 'src/content/docs/docs';

if (!existsSync(DIST)) throw new Error('dist/ not found: run `npm run build` before `npm test`.');

const html = (route) => readFileSync(join(DIST, route, 'index.html'), 'utf8');
const walk = (dir, ext) =>
	readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? walk(path, ext) : path.endsWith(ext) ? [path] : [];
	});
const count = (text, re) => (text.match(re) ?? []).length;
const breadcrumb = (page) => page.match(/<p class="breadcrumb"[^>]*>([^<]*)<\/p>/)?.[1].replace(/&#38;/g, '&').replace(/&amp;/g, '&');

test('breadcrumb shows the sidebar section and group before the title', () => {
	const oe = html('docs/oe/dipohon');
	assert.equal(breadcrumb(oe), 'Perancangan Belanjawan · Perbelanjaan Mengurus (OE)');
	assert.ok(oe.indexOf('class="breadcrumb"') < oe.indexOf('<h1'));
	assert.equal(breadcrumb(html('docs/rumusan')), 'Panduan Permulaan');
	assert.equal(breadcrumb(html('docs/permulaan/penetapan-2fa')), 'Panduan Permulaan · Log Masuk & 2FA');
});

test('Pagefind keeps the innermost section as "bahagian"', () => {
	assert.match(html('docs/oe/dipohon'), /data-pagefind-meta="bahagian\[content\]" content="Perbelanjaan Mengurus \(OE\)"/);
});

test('markdown unchanged', (t) => {
	try {
		execFileSync('git', ['rev-parse', '--verify', 'origin/v2'], { stdio: 'ignore' });
	} catch {
		return t.skip('origin/v2 not available');
	}
	execFileSync('git', ['diff', '--quiet', 'origin/v2', '--', DOCS]);
});

const pageFor = (mdx) => html(relative(join('src/content/docs'), mdx).replace(/\.mdx?$/, ''));

test('Peranan field and Langkah label on every procedure page', () => {
	let pages = 0;
	for (const mdx of walk(DOCS, '.mdx')) {
		const source = readFileSync(mdx, 'utf8');
		const roles = count(source, /^Peranan:/gm);
		const steps = count(source, /^Langkah:[ \t]*$/gm);
		if (!roles && !steps) continue;
		if (!existsSync(join(DIST, relative('src/content/docs', mdx).replace(/\.mdx?$/, ''), 'index.html'))) continue;
		const page = pageFor(mdx);
		assert.equal(count(page, /class="role-field"/g), roles, `${mdx}: role-field count`);
		assert.equal(count(page, /class="steps-label"/g), steps, `${mdx}: steps-label count`);
		assert.equal(count(page, /<p>Peranan:/g), 0, `${mdx}: raw Peranan paragraph left`);
		assert.equal(count(page, /<p>Langkah:/g), 0, `${mdx}: raw Langkah paragraph left`);
		pages++;
	}
	assert.ok(pages > 50, `expected many procedure pages, found ${pages}`);
	// A paragraph that merely mentions Peranan is left alone
	const sistem = html('docs/pengguna/sistem');
	assert.match(sistem, /<p>Peranan pengguna berjaya/);
	assert.doesNotMatch(sistem, /role-field__value">pengguna berjaya/);
});

test('UI-term chips mark the term to act on, not a bold opening phrase', () => {
	assert.match(html('docs/oe/dipohon'), /<strong class="ui-term">Kemaskini<\/strong>/);
	const rumusan = html('docs/rumusan');
	assert.equal(count(rumusan, /ui-term/g), 0);
	assert.match(rumusan, /<li>\s*(<p>)?\s*<strong>/);
});
