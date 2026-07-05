import * as universal from '../entries/pages/_locale_/_layout.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_locale_/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/[locale]/+layout.js";
export const imports = ["_app/immutable/nodes/2.CREZIhbh.js","_app/immutable/chunks/scheduler.BNuPm1ge.js","_app/immutable/chunks/index.DVM2k_uD.js"];
export const stylesheets = [];
export const fonts = [];
