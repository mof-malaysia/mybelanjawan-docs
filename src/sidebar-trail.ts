export type SidebarEntryLike = {
	type: string;
	label: string;
	isCurrent?: boolean;
	entries?: SidebarEntryLike[];
};

/**
 * Labels of the sidebar groups that hold the current page, from the top-level section
 * down to the page's own group. Empty when the page isn't in the sidebar (404).
 */
export function sidebarTrail(entries: SidebarEntryLike[], parents: string[] = []): string[] {
	for (const entry of entries) {
		if (entry.type === 'link' && entry.isCurrent) return parents;
		if (entry.type === 'group' && entry.entries) {
			const found = sidebarTrail(entry.entries, [...parents, entry.label]);
			if (found.length) return found;
		}
	}
	return [];
}
