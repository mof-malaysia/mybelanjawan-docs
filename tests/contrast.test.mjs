// WCAG 2.2 AA contrast for every text/background pair the Borang design uses.
// Tokens are read from the :root block of src/styles/myds.css so the test follows the CSS.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles/myds.css', 'utf8');
const root = css.slice(css.indexOf(':root {'), css.indexOf('}', css.indexOf(':root {')));
const token = (name) => {
	const match = root.match(new RegExp(`--myb-${name}:\\s*(#[0-9a-fA-F]{6})`));
	assert.ok(match, `token --myb-${name} not found in :root`);
	return match[1];
};

const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (hex) => 0.2126 * lin(channel(hex, 0)) + 0.7152 * lin(channel(hex, 1)) + 0.0722 * lin(channel(hex, 2));
const ratio = (fg, bg) => {
	const [a, b] = [luminance(fg), luminance(bg)].sort((x, y) => y - x);
	return (a + 0.05) / (b + 0.05);
};

const WHITE = '#ffffff';
const pairs = [
	// [text, ground, where]
	...['ink', 'ink-body', 'ink-muted'].flatMap((ink) =>
		['desk', 'sheet', 'field'].map((ground) => [token(ink), token(ground), `${ink} on ${ground}`]),
	),
	[token('ink-muted'), token('primary-wash'), 'ink-muted on primary-wash'],
	[token('primary-deep'), token('sheet'), 'primary-deep on sheet'],
	[token('primary-deep'), token('primary-wash'), 'primary-deep on primary-wash'],
	[token('primary-deep'), token('desk'), 'primary-deep on desk'],
	[WHITE, token('primary'), 'white on primary'],
	[WHITE, token('primary-deep'), 'white on primary-deep'],
	[token('ink'), token('primary-tint'), 'ink on primary-tint'],
	[token('ink'), token('field-hover'), 'ink on field-hover'],
	[token('ink-muted'), token('field-hover'), 'ink-muted on field-hover'],
	...['success', 'caution', 'note', 'danger'].map((kind) => [token(`${kind}-ink`), token(`${kind}-wash`), `${kind}-ink on ${kind}-wash`]),
	...['success', 'caution', 'note', 'danger'].map((kind) => [token('ink-body'), token(`${kind}-wash`), `ink-body on ${kind}-wash`]),
];

for (const [fg, bg, where] of pairs) {
	test(`contrast: ${where}`, () => {
		const value = ratio(fg, bg);
		assert.ok(value >= 4.5, `${where}: ${fg} on ${bg} is ${value.toFixed(2)}:1, needs 4.5:1`);
	});
}
