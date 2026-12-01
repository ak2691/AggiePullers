import { getCollection } from 'astro:content';

/** Drafts show in `npm run dev` but never in the production build. */
const visible = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;

export async function getNews() {
  const items = await getCollection('news', visible);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getProjects() {
  const items = await getCollection('projects', visible);
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getSeasons() {
  const items = await getCollection('seasons', visible);
  return items.sort((a, b) => b.data.year - a.data.year);
}
