/** The app is served from `/software/` in production and from the root in dev. */
export const BASE: string = import.meta.env.PROD ? '/software' : '';

/** Sister sites. Production uses same-domain paths; dev overrides come from .env.development. */
export const GATEWAY_URL: string = import.meta.env.VITE_GATEWAY_URL || '/';
export const HARDWARE_URL: string = import.meta.env.VITE_HARDWARE_URL || '/hardware/';
