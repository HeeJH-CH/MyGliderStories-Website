/* Public files live next to index.html. On GitHub Pages the site is served from
   a subpath, so build the URL from Vite's base instead of a root-absolute path. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
