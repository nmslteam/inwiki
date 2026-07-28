import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '淋文化 Wiki',
  titleTemplate: ':title · INWIKI',
  description: '淋文化、淋语、淋系人物与相关资料的中文互联网亚文化资料库',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: 'https://wiki.nmsl.in' },

  head: [
    ['meta', { name: 'theme-color', content: '#6f3cc3' }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
  ],

  themeConfig: {
    logo: '/images/lin-glyph.svg',
    nav: [
      { text: '首页', link: '/' },
      { text: '淋文化', link: '/culture/overview' },
      { text: '淋语', link: '/language/origin' },
      { text: '淋系人物', link: '/artists/standards' },
      { text: '淋系资料', link: '/archive/papers' },
    ],

    sidebar: {
      '/culture/': [{
        text: '淋文化',
        items: [
          { text: '概述', link: '/culture/overview' },
          { text: '淋梗', link: '/culture/memes' },
          { text: '历史', link: '/culture/history' },
          { text: '现状', link: '/culture/status' },
        ],
      }],
      '/language/': [{
        text: '淋语',
        items: [
          { text: '来源', link: '/language/origin' },
          { text: '词汇', link: '/language/vocabulary' },
          { text: '语法', link: '/language/grammar' },
          { text: '语录', link: '/language/quotes' },
        ],
      }],
      '/artists/': [{
        text: '淋系人物',
        items: [
          { text: '分类与出道标准', link: '/artists/standards' },
          { text: '淋乐圈', link: '/artists/music-circle' },
          {
            text: '淋系艺人',
            collapsed: false,
            items: [
              { text: '人物总览', link: '/artists/performers/' },
              { text: '蔡依林', link: '/artists/performers/jolin-tsai' },
              { text: '周阴婷（周英庭）', link: '/artists/performers/zhou-yinting' },
              { text: '罗玉凤', link: '/artists/performers/luo-yufeng' },
              { text: '郑辉', link: '/artists/performers/zheng-hui' },
              { text: '杨蕊伊（拉拉）', link: '/artists/performers/yang-ruiyi' },
              { text: '庄则明（庄泽明）', link: '/artists/performers/zhuang-zeming' },
              { text: '蒋玉芬', link: '/artists/performers/jiang-yufen' },
              { text: '旧人物档案', link: '/artists/performers/archive' },
            ],
          },
          { text: '其他淋系人物', link: '/artists/others' },
        ],
      }],
      '/archive/': [{
        text: '淋系资料',
        items: [
          { text: '相关论文', link: '/archive/papers' },
          { text: '相关新闻', link: '/archive/news' },
          { text: '相关评论', link: '/archive/comments' },
        ],
      }],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/nmslteam/inwiki' }],
    editLink: {
      pattern: 'https://github.com/nmslteam/inwiki/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页',
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: { dateStyle: 'short', timeStyle: 'medium' },
    },
    docFooter: { prev: '上一页', next: '下一页' },
    outline: { label: '页面导航', level: [2, 3] },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色主题',
    darkModeSwitchTitle: '切换到深色主题',
  },
})
