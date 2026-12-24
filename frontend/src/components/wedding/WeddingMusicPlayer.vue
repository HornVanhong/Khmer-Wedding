<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { ExternalLink, Minimize2, Music, VolumeX } from 'lucide-vue-next'
import { extractYouTubeId } from '@/utils/youtube'
import { useWeddingMusic } from '@/composables/useWeddingMusic'
import type { Locale } from '@/types/locale'

interface YTPlayerInstance {
  playVideo: () => void
  pauseVideo: () => void
  unMute: () => void
  setVolume: (vol: number) => void
  loadVideoById: (videoId: string) => void
  destroy: () => void
}

interface YTNamespace {
  Player: new (
    el: HTMLElement | string,
    opts: {
      videoId: string
      playerVars?: Record<string, string | number>
      events?: {
        onReady?: () => void
        onStateChange?: (e: { data: number }) => void
        onError?: () => void
      }
    },
  ) => YTPlayerInstance
}

declare global {
  interface Window {
    YT?: YTNamespace
    onYouTubeIframeAPIReady?: () => void
  }
}

const props = defineProps<{
  musicUrl?: string
  locale: Locale
  visible: boolean
}>()

const emit = defineEmits<{
  'update:playing': [value: boolean]
}>()

const isKhmer = computed(() => props.locale === 'km')
const videoId = computed(() => extractYouTubeId(props.musicUrl))
const ytSlotRef = ref<HTMLDivElement | null>(null)

const isPlaying = ref(false)
const ytReady = ref(false)
const ytFailed = ref(false)
const minimized = ref(true)
const wantPlay = ref(false)

const fallbackMusic = useWeddingMusic()

let ytPlayer: YTPlayerInstance | null = null

function updatePlayingState(next: boolean): void {
  isPlaying.value = next
  emit('update:playing', next)
}

function loadYouTubeApi(): Promise<YTNamespace | null> {
  if (typeof window === 'undefined') return Promise.resolve(null)
  if (window.YT?.Player) return Promise.resolve(window.YT)

  return new Promise((resolve) => {
    const prevReady = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.()
      resolve(window.YT ?? null)
    }

    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]')
    if (!existing) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      script.onerror = () => resolve(null)
      document.head.appendChild(script)
    }

    setTimeout(() => {
      resolve(window.YT ?? null)
    }, 6000)
  })
}

async function initPlayer(): Promise<void> {
  if (!videoId.value || !ytSlotRef.value) return
  const YT = await loadYouTubeApi()
  if (!YT || !ytSlotRef.value) {
    ytFailed.value = true
    return
  }

  ytPlayer?.destroy()
  ytSlotRef.value.innerHTML = ''
  const target = document.createElement('div')
  ytSlotRef.value.appendChild(target)

  ytPlayer = new YT.Player(target, {
    videoId: videoId.value,
    playerVars: {
      autoplay: 0,
      controls: 1,
      loop: 1,
      playlist: videoId.value,
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
    },
    events: {
      onReady: () => {
        ytReady.value = true
        ytFailed.value = false
        if (wantPlay.value) {
          ytPlayer?.unMute()
          ytPlayer?.setVolume(80)
          ytPlayer?.playVideo()
          updatePlayingState(true)
        }
      },
      onStateChange: (event) => {
        // 1 = playing, 2 = paused, 0 = ended
        if (event.data === 1) {
          fallbackMusic.stop()
          updatePlayingState(true)
        } else if (event.data === 2) {
          updatePlayingState(false)
        } else if (event.data === 0 && wantPlay.value) {
          ytPlayer?.playVideo()
        }
      },
      onError: () => {
        ytFailed.value = true
        ytReady.value = false
        if (wantPlay.value) {
          fallbackMusic.start()
          updatePlayingState(true)
        }
      },
    },
  })
}

function start(): void {
  wantPlay.value = true
  if (videoId.value && !ytFailed.value && ytPlayer && ytReady.value) {
    ytPlayer.unMute()
    ytPlayer.setVolume(80)
    ytPlayer.playVideo()
    updatePlayingState(true)
    return
  }
  if (!videoId.value || ytFailed.value) {
    fallbackMusic.start()
    updatePlayingState(true)
  } else {
    // Player still initializing — show mini player & wait for onReady, while keeping optimistic state
    updatePlayingState(true)
  }
}

function stop(): void {
  wantPlay.value = false
  ytPlayer?.pauseVideo()
  fallbackMusic.stop()
  updatePlayingState(false)
}

function toggle(): void {
  if (isPlaying.value) {
    stop()
  } else {
    start()
  }
}

function toggleMinimized(): void {
  minimized.value = !minimized.value
}

watch(videoId, (nextId) => {
  ytFailed.value = false
  ytReady.value = false
  if (nextId && ytPlayer) {
    ytPlayer.loadVideoById(nextId)
    if (!wantPlay.value) {
      ytPlayer.pauseVideo()
    }
  } else if (nextId) {
    void initPlayer()
  }
})

onMounted(() => {
  if (videoId.value) {
    void initPlayer()
  }
})

onUnmounted(() => {
  fallbackMusic.stop()
  ytPlayer?.destroy()
  ytPlayer = null
})

defineExpose({
  start,
  stop,
  toggle,
  toggleMinimized,
  isPlaying,
})
</script>

<template>
  <!-- Keep IFrame mounted so YT.Player stays ready across open/minimize -->
  <div
    v-if="videoId"
    class="fixed"
    :class="
      props.visible && !minimized
        ? 'right-3 bottom-3 z-40 w-[260px] rounded-2xl border border-[#E8DCCE] bg-white/95 p-3 shadow-2xl backdrop-blur-md sm:right-5 sm:bottom-5'
        : 'pointer-events-none -top-[9999px] -left-[9999px] -z-10 size-[200px] overflow-hidden opacity-0 [clip-path:inset(50%)]'
    "
  >
    <div v-if="props.visible && !minimized" class="mb-2 flex items-center justify-between gap-2">
      <div class="flex items-center gap-1.5 text-xs font-medium text-[#29201C]">
        <Music :size="13" class="text-[#B18B5E]" />
        <span>{{ isKhmer ? 'ចម្រៀងអាពាហ៍ពិពាហ៍' : 'Wedding Song' }}</span>
      </div>
      <div class="flex items-center gap-1.5">
        <a
          v-if="props.musicUrl"
          :href="props.musicUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded p-1 text-[#6B5F59] hover:bg-[#F8F4EC]"
          aria-label="Open on YouTube"
        >
          <ExternalLink :size="13" />
        </a>
        <button
          type="button"
          class="rounded p-1 text-[#6B5F59] hover:bg-[#F8F4EC]"
          aria-label="Minimize music player"
          @click="minimized = true"
        >
          <Minimize2 :size="13" />
        </button>
      </div>
    </div>

    <div
      ref="ytSlotRef"
      class="aspect-video w-full overflow-hidden rounded-lg"
      :class="props.visible && !minimized ? 'bg-[#29201C]' : 'bg-transparent'"
    />

    <p v-if="ytFailed && props.visible && !minimized" class="mt-2 text-[10px] text-[#802D32]">
      {{
        isKhmer
          ? 'YouTube មិនអនុញ្ញាតបង្កប់វីដេអូនេះទេ — កំពុងចាក់ភ្លេងជំនួស។'
          : 'Embed blocked by video owner — playing built-in wedding melody.'
      }}
    </p>
  </div>

  <!-- Compact Floating Expand Pill when invitation is open & player is minimized -->
  <div
    v-if="props.visible && minimized"
    class="fixed right-2.5 bottom-2.5 z-40 flex items-center gap-1 sm:right-5 sm:bottom-5 sm:gap-1.5"
  >
    <button
      type="button"
      class="inline-flex items-center gap-1.5 rounded-full border border-[#E8DCCE] bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#29201C] shadow-lg backdrop-blur-md transition hover:border-[#B18B5E] sm:px-3.5 sm:py-2 sm:text-xs"
      @click="toggle"
    >
      <Music v-if="isPlaying" :size="13" class="animate-pulse text-[#B18B5E]" />
      <VolumeX v-else :size="13" class="text-[#9B7771]" />
      <span>
        {{
          isPlaying
            ? isKhmer
              ? 'កំពុងចាក់'
              : 'Playing'
            : isKhmer
              ? 'ចាក់ភ្លេង'
              : 'Play'
        }}
      </span>
    </button>
    <button
      v-if="videoId"
      type="button"
      class="grid size-7 place-items-center rounded-full border border-[#E8DCCE] bg-white/95 text-[10px] font-medium text-[#6B5F59] shadow-lg backdrop-blur-md hover:border-[#B18B5E] sm:size-8"
      :aria-label="isKhmer ? 'បង្ហាញកម្មវិធីចាក់ចម្រៀង' : 'Show YouTube player'"
      @click="minimized = false"
    >
      YT
    </button>
  </div>
</template>
