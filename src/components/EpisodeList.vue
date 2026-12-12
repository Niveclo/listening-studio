<script setup lang="ts">
import { AudioLines, Captions } from '@lucide/vue';
import { message, type MessageKey } from '../i18n';
import type { Episode, Locale } from '../types';

interface Entry {
  episode: Episode;
  progress: number;
  hasSubtitles: boolean;
}

const props = defineProps<{
  entries: Entry[];
  activeId: string;
  progress: number;
  paused: boolean;
  locale: Locale;
}>();
const emit = defineEmits<{ select: [episode: Episode] }>();
const t = (key: MessageKey) => message(props.locale, key);

function status(entry: Entry) {
  if (!entry.episode.videoAvailable) return t('videoMissing');
  if (entry.hasSubtitles) return t('subtitleReady');
  return t(entry.episode.subtitleStatus === 'processing' ? 'processing' : 'subtitleMissing');
}
</script>

<template>
  <nav class="episode-list" :aria-label="t('chooseEpisode')">
    <button
      v-for="(entry, index) in entries"
      :key="entry.episode.id"
      class="episode-button"
      :aria-current="entry.episode.id === activeId ? 'true' : undefined"
      :title="entry.episode.title[locale] + ' · ' + status(entry)"
      @click="emit('select', entry.episode)"
    >
      <span class="episode-number">
        <AudioLines v-if="entry.episode.id === activeId && !paused" :size="18" />
        <template v-else>{{ String(index + 1).padStart(2, '0') }}</template>
      </span>
      <span class="episode-info">
        <strong>{{ entry.episode.title[locale] }}</strong>
        <small v-if="!entry.episode.videoAvailable || !entry.hasSubtitles">
          {{ status(entry) }}
        </small>
        <progress
          v-if="entry.episode.videoAvailable"
          :aria-label="t('seek')"
          max="100"
          :value="entry.episode.id === activeId ? progress : entry.progress"
        ></progress>
      </span>
      <span
        v-if="entry.hasSubtitles && entry.episode.videoAvailable"
        class="caption-status"
        :title="status(entry)"
      >
        <Captions :size="17" />
        <span class="visually-hidden">{{ status(entry) }}</span>
      </span>
    </button>
  </nav>
</template>
