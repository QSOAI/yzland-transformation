import { c as create_ssr_component, s as subscribe } from "../../../../../chunks/ssr.js";
import { p as page } from "../../../../../chunks/stores.js";
import { e as escape } from "../../../../../chunks/escape.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let tour;
  let $page, $$unsubscribe_page;
  $$unsubscribe_page = subscribe(page, (value) => $page = value);
  const tours = {
    chefchaouen: {
      name: "Chefchaouen Blue Pearl",
      price: 1800
    },
    "sahara-desert": { name: "Sahara Desert 3-Day", price: 2500 }
  };
  tour = tours[$page.params.tourId] || { name: "Custom Journey", price: 2e3 };
  $$unsubscribe_page();
  return `<div style="max-width:1200px;margin:0 auto;padding:96px 24px;display:grid;grid-template-columns:1.2fr 0.8fr;gap:48px;background:var(--pc-bg-primary);min-height:100vh;"><div><h1 style="font-family:var(--pc-font-display);font-size:3rem;color:var(--pc-text-primary);margin-bottom:16px;">${escape(tour.name)}</h1> <p style="color:var(--pc-text-secondary);font-family:var(--pc-font-body);">From ${escape(tour.price)} MAD per person</p></div> <div style="background:var(--pc-bg-secondary);border:1px solid var(--pc-border);padding:32px;position:sticky;top:32px;height:fit-content;"><h3 style="font-family:var(--pc-font-display);font-size:1.5rem;margin-bottom:24px;color:var(--pc-text-primary);" data-svelte-h="svelte-vclo5d">Reserve Your Journey</h3> <p style="color:var(--pc-text-body);font-family:var(--pc-font-body);margin-bottom:24px;" data-svelte-h="svelte-1x5sn6u">20% deposit to secure dates</p> <button style="width:100%;padding:16px;background:var(--pc-accent-blue);border:none;color:white;font-weight:500;cursor:pointer;font-family:var(--pc-font-body);border-radius:2px;">Pay ${escape(Math.round(tour.price * 0.2))} MAD Deposit</button></div></div>`;
});
export {
  Page as default
};
