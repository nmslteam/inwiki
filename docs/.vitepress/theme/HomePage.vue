<script setup lang="ts">
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChatBubbleHistoryIcon,
  FileSearchIcon,
  HistoryIcon,
  MusicIcon,
  SearchIcon,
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
          LINJI WIKI · 持续补档
        </div>
        <h1>
          淋基百科
          <span>中文互联网淋文化档案馆</span>
        </h1>
        <p class="home-hero__lead">
          一个偏科、记仇、持续补档的资料站。只收我们关心的旧梗、人物和作品；能对上的写清楚，对不上的把争议原样留着。
        </p>
        <div class="home-actions">
          <a class="home-button home-button--primary" href="/culture/overview">
            <BookOpenIcon aria-hidden="true" />
            开始翻档
            <ArrowRightIcon aria-hidden="true" />
          </a>
          <a class="home-button home-button--secondary" href="/language/vocabulary">
            <SearchIcon aria-hidden="true" />
            查淋语词汇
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
          <span class="home-section__kicker">ARCHIVE DIRECTORY</span>
          <h2>四条路，随便从哪里掉进去</h2>
        </div>
        <p>这不是一份体面的文化史。它更像一只翻不完的旧硬盘：正文、截图、评论和后来的改编挤在一起。</p>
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
          <span class="home-section__kicker">TEXTBOOK CABINET</span>
          <h2>普通淋语课程标准实验教科书</h2>
        </div>
        <p>三册封面作为淋语衍生图像归档。荒唐得足够完整时，它自己就有了一套教材。</p>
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

    <section class="home-dispatch">
      <div class="home-dispatch__icon">
        <MusicIcon aria-hidden="true" />
      </div>
      <div>
        <span>从衍生物继续</span>
        <h2>音乐、视频、表情包、淋剧、游戏、小说与实体</h2>
      </div>
      <a href="/culture/derivatives/music">
        浏览全部衍生物
        <ArrowRightIcon aria-hidden="true" />
      </a>
    </section>
  </div>
</template>
