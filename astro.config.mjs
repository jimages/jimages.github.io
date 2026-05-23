// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import { defineConfig } from 'astro/config';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { visit } from 'unist-util-visit';

/**
 * Remark plugin: turn ```mermaid blocks into raw HTML <pre class="mermaid">.
 * Keeps Expressive Code from trying to syntax-highlight them; the diagram
 * gets rendered client-side by a small loader in BaseHead.astro.
 */
function remarkMermaid() {
	return (tree) => {
		visit(tree, 'code', (node, index, parent) => {
			if (node.lang === 'mermaid' && parent && typeof index === 'number') {
				parent.children[index] = {
					type: 'html',
					value: `<pre class="mermaid">${node.value}</pre>`,
				};
			}
		});
	};
}

// https://astro.build/config
export default defineConfig({
	site: 'https://jimages.github.io',
	integrations: [
		expressiveCode({
			themes: ['github-light'],
			styleOverrides: {
				borderRadius: '2px',
				borderColor: '#e5e5e5',
				codeFontSize: '0.8125rem',
				codeFontFamily:
					"'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
				uiFontFamily: "'Inter', system-ui, sans-serif",
				frames: {
					shadowColor: 'transparent',
				},
			},
		}),
		mdx(),
		sitemap(),
	],
	markdown: {
		remarkPlugins: [remarkMermaid, remarkMath],
		rehypePlugins: [rehypeKatex],
	},
});
