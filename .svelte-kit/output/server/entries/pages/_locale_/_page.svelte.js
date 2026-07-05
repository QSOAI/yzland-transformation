import { c as create_ssr_component } from "../../../chunks/ssr.js";
import { e as escape } from "../../../chunks/escape.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  return `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:24px;padding:48px;background:var(--pc-bg-primary);"><h1 style="font-family:var(--pc-font-display);font-size:clamp(2.5rem,6vw,4.5rem);font-weight:300;color:var(--pc-text-primary);text-align:center;max-width:900px;line-height:1.1;" data-svelte-h="svelte-14pl8ks">Morocco isn’t a destination.<br>It’s a return.</h1> <p style="font-size:1.125rem;color:var(--pc-text-secondary);max-width:600px;text-align:center;font-family:var(--pc-font-body);">PremiumCraft v4.0 — ${escape(data.locale.toUpperCase())}</p> <div style="display:flex;gap:16px;margin-top:32px;"><a href="${"/" + escape(data.locale, true) + "/tours/chefchaouen/"}" style="padding:14px 28px;background:var(--pc-accent-blue);color:white;text-decoration:none;font-weight:500;font-family:var(--pc-font-body);border-radius:2px;">View Tours</a></div></div>`;
});
export {
  Page as default
};
