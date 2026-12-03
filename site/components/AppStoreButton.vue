<script setup lang="ts">
import { APP_STORE } from '~/composables/site'

const { t } = useI18n()
</script>

<!-- "View on the Mac App Store", an outlined button like "View on GitHub".
     Renders nothing while release.json's appStore is empty, so no page names
     the store before the app is live there. The bag is a drawing of this
     site's own, not Apple's mark or badge. -->
<template>
  <a v-if="APP_STORE" class="btn btn-secondary app-store" :href="APP_STORE" rel="noopener">
    <svg class="btn-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M4.5 7h11l-.9 9.1a1.5 1.5 0 01-1.5 1.4H6.9a1.5 1.5 0 01-1.5-1.4L4.5 7zM7.5 7V5.5a2.5 2.5 0 015 0V7" />
    </svg>
    <span>{{ t('hero.appStore') }}</span>
  </a>
</template>
