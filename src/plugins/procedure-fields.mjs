// Sätteri hast plugin: markup the procedure pages need but CSS alone can't tell apart.
//   "Peranan: X"      -> <div class="role-field"> label + value
//   "Langkah:"        -> <p class="steps-label">Langkah</p>
//   <strong> in a step (ol item) -> class="ui-term", unless it opens the list item (Rumusan's bold leads)
// The markdown itself is unchanged.
const isWhitespace = (node) => node.type === 'text' && node.value.trim() === '';

const el = (tagName, className, children) => ({
	type: 'element',
	tagName,
	properties: { className: [className] },
	children,
});

const ROLE = /^Peranan:\s*/;

export default function procedureFields() {
	return {
		name: 'mybelanjawan-procedure-fields',
		element: [
			{
				filter: ['p'],
				visit(node, ctx) {
					const first = node.children?.[0];
					if (first?.type === 'text' && ROLE.test(first.value)) {
						const rest = [{ ...first, value: first.value.replace(ROLE, '') }, ...node.children.slice(1)];
						// Drop a trailing hard break or whitespace left at the end of the value
						while (rest.length) {
							const last = rest[rest.length - 1];
							if (last.type === 'element' && last.tagName === 'br') rest.pop();
							else if (isWhitespace(last) || (last.type === 'text' && last.value === '')) rest.pop();
							else break;
						}
						const tail = rest[rest.length - 1];
						if (tail?.type === 'text') rest[rest.length - 1] = { ...tail, value: tail.value.trimEnd() };
						ctx.replaceNode(node, [
							el('div', 'role-field', [
								el('span', 'role-field__label', [{ type: 'text', value: 'Peranan' }]),
								{ type: 'text', value: ' ' },
								el('span', 'role-field__value', rest.filter((child) => child.type !== 'text' || child.value !== '')),
							]),
						]);
						return;
					}
					if (ctx.textContent(node).trim() === 'Langkah:') {
						ctx.replaceNode(node, el('p', 'steps-label', [{ type: 'text', value: 'Langkah' }]));
					}
				},
			},
			{
				filter: ['strong'],
				visit(node, ctx) {
					// Walk up to the list item; `opens` stays true while every step is the first content.
					let current = node;
					let opens = true;
					let parent;
					for (;;) {
						parent = ctx.parent(current);
						if (!parent || parent.type !== 'element') return; // not inside a list item
						if (ctx.indexOf(current) !== parent.children.findIndex((c) => !isWhitespace(c))) opens = false;
						if (parent.tagName === 'li') break;
						current = parent;
					}
					// Only steps (ordered list items) get chips, not bullets
					const list = ctx.parent(parent);
					if (!opens && list?.type === 'element' && list.tagName === 'ol') {
						ctx.setProperty(node, 'className', ['ui-term']);
					}
				},
			},
		],
	};
}
