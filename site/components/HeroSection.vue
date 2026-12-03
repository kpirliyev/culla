<script setup lang="ts">
import { GITHUB, SITE_URL } from '~/composables/site'

const { locale, t } = useI18n()
</script>

<template>
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-text">
      <h1 id="hero-title">{{ t('hero.title') }}</h1>
      <p class="hero-lead">{{ t('hero.lead') }}</p>
      <div class="hero-buttons">
        <DownloadButton />
        <a class="btn btn-secondary hero-github" :href="GITHUB.repo" rel="noopener">
          <svg class="btn-icon btn-icon-solid" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <span>{{ t('hero.github') }}</span>
        </a>
        <!-- Only once release.json has the store's address; hidden on phones
             and tablets with "View on GitHub", the closing section keeps it. -->
        <AppStoreButton class="hero-store" />
        <!-- On a phone: without JavaScript this is a link to this page, to copy
             or share by hand; culla.js turns it into a copy button. -->
        <a
          class="btn btn-secondary hero-copy"
          :href="`/${locale}/`"
          :data-copy="SITE_URL"
          :data-copied="t('hero.copied')"
          :data-copied-say="t('hero.copiedSay')"
          :data-failed="t('hero.copyFailed')"
        >
          <svg class="btn-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M8.5 11.5a3 3 0 004.2 0l2.6-2.6a3 3 0 00-4.2-4.2l-1 1M11.5 8.5a3 3 0 00-4.2 0l-2.6 2.6a3 3 0 004.2 4.2l1-1" />
          </svg>
          <span class="hero-copy-text">{{ t('hero.copy') }}</span>
        </a>
      </div>
      <VersionLine />
    </div>
    <div class="hero-shot">
      <ShotSlot name="hero-stack-review" :width="640" :height="400" eager />
    </div>
  </section>
</template>
