import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'greek-dev-kit',
  description: 'The missing standard library for Greek applications.',
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      themeConfig: {
        nav: [
          { text: 'API', link: '/api' },
          { text: 'Sources', link: '/sources' },
          { text: 'Ελληνικά', link: '/el/' }
        ],
        sidebar: [
          { text: 'Getting started', link: '/' },
          { text: 'API reference', link: '/api' },
          { text: 'Sources and limitations', link: '/sources' }
        ],
        langMenuLabel: 'Languages',
        returnToTopLabel: 'Return to top',
        sidebarMenuLabel: 'Menu'
      }
    },
    el: {
      label: 'Ελληνικά',
      lang: 'el',
      description: 'Η βιβλιοθήκη που έλειπε από τις ελληνικές εφαρμογές.',
      themeConfig: {
        nav: [
          { text: 'API', link: '/el/api' },
          { text: 'Πηγές', link: '/el/sources' },
          { text: 'English', link: '/' }
        ],
        sidebar: [
          { text: 'Πρώτα βήματα', link: '/el/' },
          { text: 'Οδηγός API', link: '/el/api' },
          { text: 'Πηγές και περιορισμοί', link: '/el/sources' }
        ],
        outline: { label: 'Σε αυτή τη σελίδα' },
        docFooter: { prev: 'Προηγούμενη σελίδα', next: 'Επόμενη σελίδα' },
        langMenuLabel: 'Γλώσσες',
        returnToTopLabel: 'Επιστροφή στην κορυφή',
        sidebarMenuLabel: 'Μενού',
        darkModeSwitchLabel: 'Εμφάνιση',
        lightModeSwitchTitle: 'Φωτεινή εμφάνιση',
        darkModeSwitchTitle: 'Σκοτεινή εμφάνιση'
      }
    }
  }
});
