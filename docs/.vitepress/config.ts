import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'GrDK',
  description: 'The missing standard library for Greek applications.',
  themeConfig: {
    nav: [
      { text: 'API', link: '/api' },
      { text: 'Sources', link: '/sources' }
    ],
    sidebar: [
      { text: 'Getting started', link: '/' },
      { text: 'API reference', link: '/api' },
      { text: 'Sources and limitations', link: '/sources' }
    ]
  }
});
