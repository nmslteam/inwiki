<script setup lang="ts">
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChatBubbleHistoryIcon,
  FileSearchIcon,
  HistoryIcon,
  TranslateIcon,
  UsergroupIcon,
} from 'tdesign-icons-vue-next'

const sections = [
  {
    number: '01',
    title: '淋文化',
    description: '从早期恶搞、贴吧传播到衍生创作，整理这套文化怎样长成今天的样子。',
    link: '/culture/overview',
    icon: HistoryIcon,
  },
  {
    number: '02',
    title: '淋语',
    description: '拆开词汇、语法、语录与淋梗，保留它原本刻薄、夸张和荒唐的口气。',
    link: '/language/origin',
    icon: TranslateIcon,
  },
  {
    number: '03',
    title: '淋系人物',
    description: '按出道原因和资料完整度整理人物；有史料就落档，没说清的就挂着争议。',
    link: '/artists/standards',
    icon: UsergroupIcon,
  },
  {
    number: '04',
    title: '淋系资料',
    description: '论文、新闻和评论各自归位，正文写判断，出处统一留在角标和页底。',
    link: '/archive/papers',
    icon: FileSearchIcon,
  },
]

const books = [
  {
    title: '淋语①',
    subtitle: '必修',
    image: '/images/home/book-lin.webp',
    tone: 'blue',
  },
  {
    title: '阴语②',
    subtitle: '必修',
    image: '/images/home/book-yin.webp',
    tone: 'green',
  },
  {
    title: '凤语③',
    subtitle: '必修',
    image: '/images/home/book-feng.webp',
    tone: 'red',
  },
]

const people = [
  { image: '/images/home/people/portrait-01.webp', alt: '淋系人物资料图 01' },
  { image: '/images/home/people/portrait-02.webp', alt: '淋系人物资料图 02' },
  { image: '/images/home/people/si-gua-01.webp', alt: '丝瓜资料图 01' },
  { image: '/images/home/people/zhuang-yanniang.webp', alt: '庄艳娘资料图' },
  { image: '/images/home/people/si-gua-02.webp', alt: '丝瓜资料图 02' },
  { image: '/images/home/people/qin-xinglong.webp', alt: '秦兴隆资料图' },
  { image: '/images/home/people/portrait-07.webp', alt: '淋系人物资料图 07' },
  { image: '/images/home/people/luo-yufeng.webp', alt: '罗玉凤资料图' },
  { image: '/images/home/people/lin-smile.webp', alt: '淋笑资料图' },
  { image: '/images/home/people/zhou-yinting.webp', alt: '周阴婷经典资料图' },
]
</script>

<template>
  <div class="home-shell">
    <section class="home-hero">
      <div class="home-hero__grid" aria-hidden="true" />
      <div class="home-orb home-orb--one" aria-hidden="true" />
      <div class="home-orb home-orb--two" aria-hidden="true" />

      <div class="home-hero__copy">
        <div class="home-eyebrow">
          <span class="home-eyebrow__pulse" />
          WIKI · 持续补档
        </div>
        <h1>
          淋基百科
          <span>中文互联网淋文化档案馆</span>
        </h1>
        <p class="home-hero__lead">
          这里专做本质工作：把散落的淋言淋语、古早人物、名场面和衍生作品逐条捞回。想查谁的前世今生，或是哪句淋语从哪儿发作，直接翻档细品。
        </p>
        <div class="home-actions">
          <a class="home-button home-button--primary" href="/culture/overview">
            <BookOpenIcon aria-hidden="true" />
            开始翻档
            <ArrowRightIcon aria-hidden="true" />
          </a>
          <a class="home-button home-button--secondary" href="/language/origin">
            <TranslateIcon aria-hidden="true" />
            学习淋语
          </a>
        </div>
        <div class="home-signal">
          <span><strong>31</strong> 个档案页面</span>
          <i />
          <span><strong>7</strong> 类衍生创作</span>
          <i />
          <span><strong>∞</strong> 待补的旧账</span>
        </div>
      </div>

      <div class="home-hero__visual" aria-label="蓝色地才帽插画">
        <div class="home-hero__ring home-hero__ring--outer" />
        <div class="home-hero__ring home-hero__ring--inner" />
        <div class="home-hero__label home-hero__label--top">
          <ChatBubbleHistoryIcon aria-hidden="true" />
          旧帖仍在说话
        </div>
        <img src="/images/home/hat.webp" alt="地才帽 Q 版插画" width="720" height="577">
        <div class="home-hero__label home-hero__label--bottom">
          <span>ARCHIVE STATUS</span>
          <strong>ONLINE</strong>
        </div>
      </div>
    </section>

    <section class="home-section home-section--directory">
      <header class="home-section__header">
        <div>
          <h2>四扇淋门，推开哪扇都够本质</h2>
        </div>
      </header>

      <div class="home-directory">
        <a v-for="section in sections" :key="section.title" :href="section.link" class="home-directory__card">
          <div class="home-directory__icon">
            <component :is="section.icon" aria-hidden="true" />
          </div>
          <span class="home-directory__number">{{ section.number }}</span>
          <h3>{{ section.title }}</h3>
          <p>{{ section.description }}</p>
          <span class="home-directory__more">
            进入档案
            <ArrowRightIcon aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>

    <section class="home-section home-section--books">
      <header class="home-section__header">
        <div>
          <h2>普通淋语课程标准实验教科书</h2>
        </div>
        <a class="home-section__action" href="/language/origin">
          <TranslateIcon aria-hidden="true" />
          学习淋语
          <ArrowRightIcon aria-hidden="true" />
        </a>
      </header>

      <div class="home-books">
        <article v-for="(book, index) in books" :key="book.title" class="home-book" :class="`home-book--${book.tone}`">
          <div class="home-book__meta">
            <span>VOLUME 0{{ index + 1 }}</span>
            <span>{{ book.subtitle }}</span>
          </div>
          <div class="home-book__cover">
            <img :src="book.image" :alt="`${book.title}封面`" width="720" height="960">
          </div>
          <h3>{{ book.title }}</h3>
        </article>
      </div>
    </section>

    <section class="home-people">
      <div class="home-people__glow" aria-hidden="true" />
      <div class="home-people__wall" aria-label="淋系人物照片墙">
        <figure v-for="person in people" :key="person.image" class="home-person">
          <img :src="person.image" :alt="person.alt" width="720" height="720">
        </figure>
      </div>

      <div class="home-people__panel">
        <div class="home-people__icon">
          <UsergroupIcon aria-hidden="true" />
        </div>
        <h2>一人一档，逐个细品</h2>
        <a class="home-people__action" href="/artists/standards">
          查看淋系人物
          <ArrowRightIcon aria-hidden="true" />
        </a>
      </div>
    </section>
  </div>
</template>
