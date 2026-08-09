import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '淋基百科',
  titleTemplate: ':title · 淋基百科',
  description: '淋基百科专做本质工作：细品淋言淋语、古早人物、名场面与衍生作品。',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: 'https://wiki.nmsl.in' },

  head: [
    ['meta', { name: 'theme-color', content: '#0052d9' }],
    ['meta', { property: 'og:site_name', content: '淋基百科' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'referrer', content: 'strict-origin-when-cross-origin' }],
  ],

  themeConfig: {
    logo: '/images/home/ying-avatar.webp',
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
          { text: '历史', link: '/culture/history' },
          { text: '现状', link: '/culture/status' },
          {
            text: '衍生物',
            collapsed: false,
            items: [
              { text: '音乐', link: '/culture/derivatives/music' },
              { text: '视频', link: '/culture/derivatives/video' },
              { text: '表情包', link: '/culture/derivatives/emotes' },
              { text: '传统淋剧', link: '/culture/derivatives/lin-drama' },
              { text: '游戏', link: '/culture/derivatives/games' },
              { text: '小说', link: '/culture/derivatives/novels' },
              { text: '概念及实体', link: '/culture/derivatives/concepts' },
            ],
          },
          { text: '纠错', link: '/culture/corrections' },
        ],
      }],
      '/language/': [{
        text: '淋语',
        items: [
          { text: '来源', link: '/language/origin' },
          { text: '词汇', link: '/language/vocabulary' },
          { text: '语法', link: '/language/grammar' },
          { text: '语录', link: '/language/quotes' },
          { text: '淋梗', link: '/language/memes' },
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
              { text: '蔡依林', link: '/artists/performers/jolin-tsai' },
              { text: '周阴婷（周英庭）', link: '/artists/performers/zhou-yinting' },
              { text: '罗玉凤', link: '/artists/performers/luo-yufeng' },
              { text: '郑辉', link: '/artists/performers/zheng-hui' },
              { text: '杨蕊伊（拉拉）', link: '/artists/performers/yang-ruiyi' },
              { text: '庄则明（庄泽明）', link: '/artists/performers/zhuang-zeming' },
              { text: '蒋玉芬', link: '/artists/performers/jiang-yufen' },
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
