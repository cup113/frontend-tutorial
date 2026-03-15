import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import { transformerMetaHighlight } from '@shikijs/transformers';

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  title: 'Frontend Tutorial | 前端教程',
  icon: '/rspress-icon.png',
  logo: {
    light: '/rspress-light-logo.png',
    dark: '/rspress-dark-logo.png',
  },
  themeConfig: {
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/cup113/frontend-tutorial',
      },
    ],
  },
  markdown: {
    shiki: {
      langs: [
        "css",
      ],
      transformers: [transformerMetaHighlight()],
    }
  }
});
