export function load({ params }) {
  const locale = ['en','fr'].includes(params.locale) ? params.locale : 'en';
  return { locale };
}
export const trailingSlash = 'always';
