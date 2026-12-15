/** Prefixes a /public path with the app's base path (e.g. /hardware/ in production). */
export const asset = (path: string): string =>
  path.startsWith('/') && !path.startsWith('//') ? import.meta.env.BASE_URL + path.slice(1) : path
