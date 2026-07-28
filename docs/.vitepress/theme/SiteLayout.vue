<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { BookOpenIcon } from 'tdesign-icons-vue-next'

const DefaultLayout = DefaultTheme.Layout
</script>

<template>
  <DefaultLayout>
    <template #layout-bottom>
      <footer class="site-footer">
        <div class="site-footer__inner">
          <span class="site-footer__brand">
            <BookOpenIcon aria-hidden="true" />
            淋基百科
          </span>
          <span>© 阴中广播电视台 版权所有</span>
        </div>
      </footer>
    </template>
  </DefaultLayout>
</template>
