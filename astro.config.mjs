// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import { common } from "lowlight";
import remarkMath from "remark-math";

import highlightBash from "./src/plugins/highlight-bash.mjs";
import rehypeCopyButton from "./src/plugins/rehype-copy-button.mjs";

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare(),
  integrations: [react()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [rehypeHighlight, { languages: { ...common, bash: highlightBash } }], rehypeCopyButton],
    }),
    syntaxHighlight: false,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
