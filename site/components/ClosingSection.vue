<script setup lang="ts">
import { APP_STORE } from '~/composables/site'

const { t } = useI18n()
</script>

<template>
  <section class="closing wrap" aria-labelledby="closing-title">
    <h2 id="closing-title">{{ t('closing.title') }}</h2>
    <!-- The store button only once release.json has its address; until then
         the download button stands alone, as before. -->
    <div v-if="APP_STORE" class="closing-buttons">
      <DownloadButton />
      <AppStoreButton />
    </div>
    <DownloadButton v-else />
    <VersionLine />
  </section>
</template>
