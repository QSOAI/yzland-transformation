import { c as create_ssr_component, v as validate_component } from "../../../chunks/ssr.js";
const GlobalLayout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { locale = "en" } = $$props;
  if ($$props.locale === void 0 && $$bindings.locale && locale !== void 0)
    $$bindings.locale(locale);
  return `${$$result.head += `<!-- HEAD_svelte-1q6hrfs_START --><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;400&amp;family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet"><style data-svelte-h="svelte-pr7j5c">:root {
      --pc-bg-primary: #0A0A0B; --pc-bg-secondary: #141416; --pc-bg-tertiary: #1C1C20;
      --pc-text-primary: #F5F5F7; --pc-text-secondary: #A1A1AA; --pc-text-body: #D4D4D8; --pc-text-ghost: #71717A;
      --pc-accent-blue: #2563EB; --pc-accent-blue-muted: #1E40AF; --pc-border: #27272A; --pc-border-subtle: #18181B;
      --pc-font-display: 'Fraunces', Georgia, serif; --pc-font-body: 'Inter', system-ui, sans-serif;
      --pc-space-xs: 4px; --pc-space-sm: 8px; --pc-space-md: 16px; --pc-space-lg: 24px; --pc-space-xl: 32px; --pc-space-2xl: 48px; --pc-space-3xl: 64px; --pc-space-4xl: 96px;
      --pc-duration-micro: 150ms; --pc-duration-standard: 300ms; --pc-duration-deliberate: 560ms; --pc-ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
      --pc-shadow-blue: 0 0 0 1px rgba(37,99,235,0.1), 0 4px 12px rgba(37,99,235,0.15);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { background: var(--pc-bg-primary); color: var(--pc-text-body); font-family: var(--pc-font-body); -webkit-font-smoothing: antialiased; }
    body { min-height: 100vh; }</style><!-- HEAD_svelte-1q6hrfs_END -->`, ""} ${slots.default ? slots.default({}) : ``}`;
});
const Layout = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  return `${validate_component(GlobalLayout, "GlobalLayout").$$render($$result, { locale: data.locale }, {}, {
    default: () => {
      return `${slots.default ? slots.default({}) : ``}`;
    }
  })}`;
});
export {
  Layout as default
};
