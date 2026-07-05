

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_locale_/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/3.DR26cu_Y.js","_app/immutable/chunks/scheduler.BNuPm1ge.js","_app/immutable/chunks/index.DVM2k_uD.js"];
export const stylesheets = [];
export const fonts = [];
