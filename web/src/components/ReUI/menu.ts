/** Only merge adjacent entries. Keep the permission-filtered order intact. */
export function menuSections<T extends { path: string }>(
  items: readonly T[],
  groups: Record<string, string> = {}
) {
  const sections: { title: string; items: T[] }[] = [];
  for (const item of items) {
    const title = groups[item.path]?.trim() || "";
    const last = sections.at(-1);
    if (last?.title === title) last.items.push(item);
    else sections.push({ title, items: [item] });
  }
  return sections;
}
