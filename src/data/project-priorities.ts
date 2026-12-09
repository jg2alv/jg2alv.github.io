import type { CollectionEntry } from 'astro:content';

// Lower numbers come first; keep the requested order within each group.
export const projectPriorityGroups = [
  ['morlock', 'oracle', 'rockyou', 'mbsh', 'alfachat', 'autowallpaper'],
  ['basket-case', 'center-stage', 'cluster-jam', 'cookie-jar', 'darwins-math', 'deforestation-patrol', 'four-sight', 'power-players', 'sound-judgment', 'trie-hard'],
  ['amazon-price-tracker', 'scrapegram', 'streakpy'],
  ['board-game-manager', 'hospital-event-simulator', 'indexed-flight-search', 'house-rules', 'starfleet-protocol'],
  ['bytely', 'timefy', 'speedify', 'bernoully'],
  ['exercises', 'games', 'pythreader'],
] as const;

const priorities = new Map<string, { priority: number; position: number }>(
  projectPriorityGroups.flatMap((ids, group) => ids.map((id, position) => [id, { priority: group + 1, position }] as const)),
);
type Project = CollectionEntry<'projects'>;

export function projectPriority(project: Project) {
  return priorities.get(project.id)?.priority ?? 7;
}

export function compareProjects(a: Project, b: Project) {
  const first = priorities.get(a.id) ?? { priority: 7, position: 0 };
  const second = priorities.get(b.id) ?? { priority: 7, position: 0 };
  return first.priority - second.priority
    || first.position - second.position
    || b.data.order - a.data.order
    || a.data.title.localeCompare(b.data.title, 'en');
}
