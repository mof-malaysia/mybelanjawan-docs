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
