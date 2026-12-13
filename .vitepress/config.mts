import { defineConfig } from 'vitepress'

const sidebar = [
  {
    text: 'Introduction',
    items: [
      { text: 'Getting Started', link: '/getting-started' },
    ],
  },
  {
    text: 'Architecture',
    collapsed: false,
    items: [
      { text: 'Overview', link: '/architecture/architecture' },
      { text: 'Foundations', link: '/architecture/foundations' },
      { text: 'Principles', link: '/architecture/principles' },
      { text: 'Dependency Rules', link: '/architecture/dependency-rules' },
      { text: 'Structure', link: '/architecture/structure' },
      { text: 'Structure Example', link: '/architecture/structure-example' },
      { text: 'Sequence Pattern', link: '/architecture/sequence-pattern' },
      {
        text: 'Layers',
        collapsed: true,
        items: [
          { text: 'Handler', link: '/architecture/layers/handler-layer' },
          { text: 'Service', link: '/architecture/layers/service-layer' },
          { text: 'Repository', link: '/architecture/layers/repository-layer' },
          { text: 'Shared & Runtime', link: '/architecture/layers/shared-layer' },
        ],
      },
    ],
  },
  {
    text: 'Guides',
    collapsed: true,
    items: [
      { text: 'Development Workflow', link: '/guides/development-workflow' },
      { text: 'Testing Strategy', link: '/guides/testing-strategy' },
      { text: 'Authentication & Authorization', link: '/guides/authentication-authorization' },
      { text: 'Migrations & Seeds', link: '/guides/migrations-and-seeds' },
      { text: 'Anti-Patterns', link: '/guides/anti-patterns' },
    ],
  },
  {
    text: 'Conventions',
    collapsed: true,
    items: [
      { text: 'Naming', link: '/conventions/naming-conventions' },
      { text: 'Coding Standards', link: '/conventions/coding-standards' },
    ],
  },
]

export default defineConfig({
  base: '/bsda/',
  title: 'BSDA',
  description: 'Backend Sequence Driven Architecture for Dart services',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    socialLinks: [{ icon: 'github', link: 'https://github.com/flutterdelux/bsda' }],
    search: { provider: 'local' },
    nav: [
      { text: 'Getting Started', link: '/getting-started' },
      { text: 'Architecture', link: '/architecture/architecture' },
      { text: 'BSDA CLI', link: 'https://flutterdelux.github.io/bsda_cli/' },
    ],
    sidebar,
    outline: { level: [2, 3] },
    footer: {
      message: 'Backend Sequence Driven Architecture',
      copyright: 'Copyright © Flutter Delux',
    },
  },
})
