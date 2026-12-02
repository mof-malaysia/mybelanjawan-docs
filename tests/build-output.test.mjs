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
const breadcrumb = (page) => {
	const inner = page.match(/<p class="breadcrumb"[^>]*>([\s\S]*?)<\/p>/)?.[1];
	if (inner === undefined) return undefined;
	return [...inner.matchAll(/<span>([^<]*)<\/span>/g)]
		.map((m) => m[1].replace(/&#38;/g, '&').replace(/&amp;/g, '&'))
		.join(' · ');
};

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
	// Diff from where this branch left v2, so later content PRs don't fail this test
	const base = execFileSync('git', ['merge-base', 'origin/v2', 'HEAD'], { encoding: 'utf8' }).trim();
	execFileSync('git', ['diff', '--quiet', base, '--', DOCS]);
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

const allCss = () =>
	walk(join(DIST, '_astro'), '.css')
		.map((file) => readFileSync(file, 'utf8'))
		.join('\n');

test('h2 letters are not in the markup', () => {
	const page = html('docs/oe/dipohon');
	const headings = [...page.matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map((m) => m[1]);
	assert.ok(headings.length >= 3);
	for (const text of headings) assert.doesNotMatch(text, /^[A-Z]\s/, `letter in h2: ${text}`);
	// The contents list and the search index see the same text
	const toc = [...page.matchAll(/<li><a href="#[^"]+"[^>]*><span>([^<]*)<\/span>/g)].map((m) => m[1]);
	for (const text of toc) assert.doesNotMatch(text, /^[A-Z]\s/, `letter in contents: ${text}`);
	// The letter is generated content in CSS
	assert.match(allCss(), /counter\(section,\s*upper-alpha\)/);
});

test('Pra-syarat list keeps plain decimals', () => {
	const page = html('docs/kp/semakan-aktiviti');
	assert.match(page, /<aside[^>]*starlight-aside--caution[^>]*>[\s\S]*?<ol>[\s\S]*?<\/aside>/);
	const css = allCss();
	// Step tiles are drawn only for lists outside callouts
	assert.match(css, /ol:not\(:where\(\.starlight-aside \*\)\)\s*>\s*li::?before/);
});

test('sidebar sections', () => {
	const page = html('docs/oe/dipohon');
	const titles = [...page.matchAll(/class="myb-section__title">([^<]*)</g)].map((m) => m[1]);
	assert.deepEqual(titles, [
		'Panduan Permulaan',
		'Urusan Admin',
		'Perancangan Belanjawan',
		'Penjanaan Dokumen',
		'Pelaporan dan Pemantauan',
	]);
	assert.equal(count(page, /class="myb-section__icon"[^>]*><svg/g), 5);
	// Sections are plain blocks, never <details>
	assert.doesNotMatch(page, /<details[^>]*>\s*<summary>\s*<span>(Panduan Permulaan|Urusan Admin)/);
	assert.match(page, /aria-current="page"/);
});

test('/start uses the shell', () => {
	const page = html('start/penetapan-2fa');
	const titles = [...page.matchAll(/class="myb-section__title">([^<]*)</g)].map((m) => m[1]);
	assert.deepEqual(titles, ['Panduan Permulaan']);
	assert.equal(breadcrumb(page), 'Panduan Permulaan');
	assert.match(page, /class="steps-label"/);
	// Same markup plugin as /docs: a /start page that has a Peranan line gets the field
	const withRole = ['logmasuk-emel', 'logmasuk-mygovuc', 'logmasuk-kalipertama', 'permohonan-tetapan-semula-2fa'].filter(
		(slug) => /^Peranan:/m.test(readFileSync(join(DOCS, 'permulaan', `${slug}.mdx`), 'utf8')),
	);
	for (const slug of withRole) assert.match(html(`start/${slug}`), /class="role-field"/, slug);
});

test('404 has the sidebar', () => {
	const page = readFileSync(join(DIST, '404.html'), 'utf8');
	assert.match(page, /id="starlight__sidebar"/);
	assert.match(page, /<h1 id="_top">404<\/h1>/);
	assert.match(page, /Halaman tidak dijumpai\. Semak URL atau cuba gunakan bar carian\./);
	assert.doesNotMatch(page, /starlight__on-this-page/);
	assert.doesNotMatch(page, /class="breadcrumb"/);
});

test('Poppins only in the wordmark', () => {
	const css = allCss().replace(/@font-face\s*\{[^}]*\}/g, '');
	const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, , body]) => /Poppins/i.test(body));
	assert.ok(rules.length > 0, 'wordmark rule not found');
	for (const [, selector] of rules) assert.match(selector, /name__title/, `Poppins used by: ${selector.trim()}`);
});

test('breadcrumb is ignored by search', () => {
	assert.match(html('docs/oe/dipohon'), /<p class="breadcrumb" data-pagefind-ignore>/);
});

test('step numbers follow <ol start>', () => {
	// kp/mp-latarbelakang resumes numbering at 5 after a bullet list
	assert.match(html('docs/kp/mp-latarbelakang'), /<ol start="5">/);
	// list-item honours `start`; a private counter would restart at 1
	assert.match(allCss(), /content:counter\(list-item\)/);
	assert.doesNotMatch(allCss(), /counter-increment:step/);
});

test('top-level screenshots keep their radius and ring', () => {
	assert.match(html('docs/panduan-navigasi'), /<p><img /);
	assert.match(allCss(), /\.sl-markdown-content>p>img/);
});

test('UI-term chips only in ordered steps, not bullets', () => {
	let checked = 0;
	for (const file of walk(join(DIST, 'docs'), '.html')) {
		const page = readFileSync(file, 'utf8');
		for (const [, list] of page.matchAll(/<ul>((?:(?!<\/?ul>)[\s\S])*?)<\/ul>/g)) {
			assert.doesNotMatch(list, /ui-term/, `${file}: chip inside a bullet list`);
			checked++;
		}
	}
	assert.ok(checked > 0);
});
