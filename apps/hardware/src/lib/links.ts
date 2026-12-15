/** Sister sites. Production uses same-domain paths; dev overrides come from .env.development. */
export const GATEWAY_URL: string = import.meta.env.VITE_GATEWAY_URL || '/'
export const SOFTWARE_URL: string = import.meta.env.VITE_SERVICES_URL || '/software/'
