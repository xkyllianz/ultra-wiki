// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://ultra-wiki.pages.dev',
	integrations: [
		starlight({
			title: 'Ultra Wiki',
			favicon: '/favicon.png',
			tableOfContents: false,
			customCss: ['./src/styles/custom.css'],
			sidebar: [
				{ slug: 'crystals' },
				{ slug: 'worlds' },
				{ slug: 'fame-ranks' },
			],
		}),
	],
});
