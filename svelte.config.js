import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
export default {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter({ pages: 'build', assets: 'build', fallback: '404.html', precompress: false, strict: true }),
    prerender: { entries: ['*', '/en', '/fr', '/en/tours/chefchaouen', '/en/tours/sahara-desert', '/fr/tours/chefchaouen', '/fr/tours/sahara-desert'] }
  }
};
