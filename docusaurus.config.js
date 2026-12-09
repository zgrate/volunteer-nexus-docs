// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Volunteer Nexus — dokumentacja',
  favicon: 'img/favicon.ico',
  future: {v4: true},
  url: 'http://localhost',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  i18n: {defaultLocale: 'pl', locales: ['pl']},
  // format 'detect': pliki .md to zwykły Markdown (działają <https://…> i znaki < >), JSX tylko w .mdx
  markdown: {format: 'detect', mermaid: true, hooks: {onBrokenMarkdownLinks: 'throw'}},
  clientModules: ["./src/mermaid-fix.js"],
  customFields: {
    // Wątek komentarzy = ten adres + ścieżka strony, więc podgląd na żywo (inny port) pokazuje te same wątki co produkcja
    commentsPageBase: process.env.DOCS_PUBLIC_URL || 'http://localhost:3200',
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      // shortcut: brak polskiego stemmera (szuka po całych słowach i prefiksach), wymienić gdy wyniki przestaną wystarczać
      {hashed: true, language: ['en'], docsRouteBasePath: '/', indexBlog: false},
    ],
  ],
  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {routeBasePath: '/', sidebarPath: './sidebars.js'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],
  plugins: [
    // npm start: przekazuje /comments/ do Remark42 (na produkcji robi to nginx; `build` pomija devServer)
    () => ({
      name: 'comments-dev-proxy',
      configureWebpack: () => ({
        devServer: {
          proxy: [
            {
              context: ['/comments'],
              target: process.env.REMARK42_PROXY || 'http://localhost:8080',
              pathRewrite: {'^/comments': ''},
            },
          ],
        },
      }),
    }),
  ],
  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {respectPrefersColorScheme: true},
      navbar: {title: 'Volunteer Nexus — dokumentacja'},
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'python', 'json', 'docker'],
      },
    }),
};

export default config;
