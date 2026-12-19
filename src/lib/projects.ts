import { getCollection } from 'astro:content';
import { withoutUnfilled } from './fill-in';

/** All case studies, sorted by `order`, with unfilled placeholders removed. */
export async function getProjects() {
  const entries = await getCollection('projects');
  return entries
    .map((entry) => ({ ...entry, data: withoutUnfilled(entry.data) }))
    .sort((a, b) => a.data.order - b.data.order);
}

export type Project = Awaited<ReturnType<typeof getProjects>>[number];
