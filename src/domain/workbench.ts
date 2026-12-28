export interface AssemblyItem { id: string; label: string; installed: boolean; }
export const assemblySequence = ['frame', 'motors', 'esc', 'fc', 'battery'];
export function nextAssemblyItem(items: AssemblyItem[]) { return items.find(i => !i.installed)?.id ?? null; }
export function explodedOffset(index: number, exploded: boolean) { return exploded ? (index - 2) * 0.045 : 0; }
