import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: adapter({ pages: 'build', assets: 'build', fallback: 'index.html' }),
		alias: {
			$ui: 'src/lib/components/ui',
			$lib: 'src/lib',
			$registry: 'src/lib/registry'
		}
	}
};

export default config;