<script setup lang="ts">
import { GITHUB, PRIVACY_UPDATED, SITE_URL, formatDate, pagePath } from '~/composables/site'

/** Each section's key under privacy. and how many paragraphs it has. */
const SECTIONS = [
  { key: 'photos', paragraphs: 2 },
  { key: 'update', paragraphs: 3 },
  { key: 'site', paragraphs: 4 },
  { key: 'download', paragraphs: 1 },
  { key: 'questions', paragraphs: 1 },
  { key: 'changes', paragraphs: 1 },
] as const

const { locale, t } = useI18n()
const updated = formatDate(PRIVACY_UPDATED, locale.value)
const updateFile = `${SITE_URL}/update.json`

useSiteHead({
  page: 'privacy',
  title: t('meta.privacyTitle'),
  description: t('privacy.lead'),
})
</script>

<template>
  <SiteHeader page="privacy" />
  <main id="main" class="wrap page privacy">
    <h1>{{ t('privacy.title') }}</h1>
    <p class="section-lead">{{ t('privacy.lead') }}</p>
    <p class="privacy-updated">
      <i18n-t keypath="privacy.updated" scope="global" tag="span">
        <template #date><time :datetime="PRIVACY_UPDATED">{{ updated }}</time></template>
      </i18n-t>
    </p>
    <section
      v-for="section in SECTIONS"
      :key="section.key"
      class="privacy-section"
      :aria-labelledby="`privacy-${section.key}`"
    >
      <h2 :id="`privacy-${section.key}`">{{ t(`privacy.${section.key}.title`) }}</h2>
      <p v-for="n in section.paragraphs" :key="n">
        <i18n-t :keypath="`privacy.${section.key}.p${n}`" scope="global" tag="span">
          <template #file><code>{{ updateFile }}</code></template>
          <template #question><a :href="GITHUB.discussions" rel="noopener">{{ t('privacy.questions.question') }}</a></template>
          <template #issue><a :href="GITHUB.choose" rel="noopener">{{ t('privacy.questions.issue') }}</a></template>
          <template #github><a :href="GITHUB.repo" rel="noopener">GitHub</a></template>
        </i18n-t>
      </p>
    </section>
    <p class="back"><a :href="pagePath(locale)">{{ t('release.back') }}</a></p>
  </main>
  <SiteFooter page="privacy" />
</template>
