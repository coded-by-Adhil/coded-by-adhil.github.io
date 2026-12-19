const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the site's base (`/portfolio`). */
export const url = (path = '') => `${base}/${path.replace(/^\//, '')}`;

export const projectUrl = (slug: string) => url(`projects/${slug}/`);
