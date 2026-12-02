import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
	// Login & 2FA pages, served only under /start/* (src/pages/start/)
	start: defineCollection({
		loader: glob({ pattern: '*.mdx', base: './src/content/start' }),
		schema: docsSchema(),
	}),
	// Starlight ships no Malay UI strings, so they live in src/content/i18n/ms.json
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
