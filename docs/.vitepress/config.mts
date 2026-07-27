import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '淋文化 Wiki',
  titleTemplate: ':title · INWIKI',
  description: '淋文化、淋系人物与淋语的研究型资料库',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: 'https://wiki.nmsl.in',
  },

  head: [
    ['meta', { name: 'theme-color', content: '#6f3cc3' }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
  ],

  themeConfig: {
    logo: '/images/lin-glyph.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '文化', link: '/culture/overview' },
      { text: '人物', link: '/artists/' },
      { text: '淋语', link: '/language/' },
      { text: '研究', link: '/research/thesis' },
      { text: '来源', link: '/sources/' },
    ],

    sidebar: {
      '/culture/': [
        {
          text: '淋文化',
          items: [
            { text: '概述', link: '/culture/overview' },
            { text: '历史与嬗变', link: '/culture/history' },
          ],
        },
      ],
      '/artists/': [
        {
          text: '淋系人物',
          items: [
            { text: '分类与收录标准', link: '/artists/' },
            { text: '人物档案', link: '/artists/catalog' },
          ],
        },
      ],
      '/language/': [
        {
          text: '淋语',
          items: [
            { text: '语言结构', link: '/language/' },
            { text: '常用词汇表', link: '/language/lexicon' },
          ],
        },
      ],
      '/research/': [
        {
          text: '研究与观察',
          items: [
            { text: '传播学研究', link: '/research/thesis' },
            { text: '评论区观察', link: '/research/community-comments' },
          ],
        },
      ],
      '/sources/': [
        {
          text: '资料管理',
          items: [
            { text: '来源目录', link: '/sources/' },
            { text: '编辑与证据规范', link: '/sources/editorial' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/nmslteam/inwiki' },
    ],

    editLink: {
      pattern: 'https://github.com/nmslteam/inwiki/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium',
      },
    },

    docFooter: {
      prev: '上一页',
      next: '下一页',
    },

    outline: {
      label: '页面导航',
      level: [2, 3],
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色主题',
    darkModeSwitchTitle: '切换到深色主题',
  },
})
