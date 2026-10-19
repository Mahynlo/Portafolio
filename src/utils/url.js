const rawBase = import.meta.env.BASE_URL;
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** Antepone la base del sitio a rutas locales; deja intactas las URLs absolutas. */
export function withBase(path = '') {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  return `${base}${path.replace(/^\/+/, '')}`;
}
