import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { mockActivities, mockWeddings } from '@/data/mock/weddings'
import { sampleInvitations } from '@/data/mock/invitations'
import type { Wedding, WeddingActivity } from '@/types/wedding'
import type { PublicWeddingInvitation } from '@/types/invitation'
import type { KhmerFrameVariant } from '@/components/wedding/KhmerFrame.vue'

const WEDDINGS_KEY = 'kw_demo_weddings_v5'
const INVITATIONS_KEY = 'kw_demo_invitations_v5'
const FRAMES_KEY = 'kw_demo_frames_v5'

function loadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function saveJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore quota errors in demo mode
  }
}

function cloneDefaultInvitations(): Record<string, PublicWeddingInvitation> {
  return JSON.parse(JSON.stringify(sampleInvitations)) as Record<string, PublicWeddingInvitation>
}

function hydrateInvitations(stored: Record<string, PublicWeddingInvitation>): Record<string, PublicWeddingInvitation> {
  const defaults = cloneDefaultInvitations()
  const result: Record<string, PublicWeddingInvitation> = { ...stored }
  for (const [slug, def] of Object.entries(defaults)) {
    if (!result[slug]) {
      result[slug] = def
    } else {
      const current = result[slug]!
      const currentTitles = new Set(current.events.map((event) => event.titleKm))
      const missingDefaultEvents = def.events.filter((event) => !currentTitles.has(event.titleKm))
      result[slug] = {
        ...current,
        events: current.events.length < def.events.length
          ? [...current.events, ...missingDefaultEvents].sort((a, b) => a.time.localeCompare(b.time))
          : current.events,
        gallery: def.gallery,
        musicUrl: current.musicUrl || def.musicUrl,
      }
    }
  }
  return result
}

export const useWeddingStore = defineStore('weddings', () => {
  const weddings = ref<Wedding[]>(loadJson<Wedding[]>(WEDDINGS_KEY, [...mockWeddings]))
  const invitations = ref<Record<string, PublicWeddingInvitation>>(
    hydrateInvitations(
      loadJson<Record<string, PublicWeddingInvitation>>(INVITATIONS_KEY, cloneDefaultInvitations()),
    ),
  )
  const frames = ref<Record<string, KhmerFrameVariant>>(
    loadJson<Record<string, KhmerFrameVariant>>(FRAMES_KEY, {
      'sophea-vicheka': 'romduol-floral',
      'dara-sreypov': 'angkor-royal',
      'mina-jonathan': 'bayon-modern',
    }),
  )
  const activities = ref<WeddingActivity[]>([...mockActivities])

  const published = computed(() => weddings.value.filter((item) => item.status === 'published'))

  function persist(): void {
    saveJson(WEDDINGS_KEY, weddings.value)
    saveJson(INVITATIONS_KEY, invitations.value)
    saveJson(FRAMES_KEY, frames.value)
  }

  function findById(id: string): Wedding | undefined {
    return weddings.value.find((item) => item.id === id)
  }

  function findBySlug(slug: string): Wedding | undefined {
    return weddings.value.find((item) => item.slug === slug)
  }

  function getInvitationBySlug(slug: string): PublicWeddingInvitation | undefined {
    return invitations.value[slug]
  }

  function getFrameForSlug(slug: string): KhmerFrameVariant {
    const saved = frames.value[slug]
    if (saved) return saved
    const inv = invitations.value[slug]
    if (inv?.templateKey === 'khmer-classic') return 'angkor-royal'
    if (inv?.templateKey === 'modern-minimal') return 'bayon-modern'
    return 'romduol-floral'
  }

  function setFrameForSlug(slug: string, variant: KhmerFrameVariant): void {
    frames.value[slug] = variant
    persist()
  }

  function add(wedding: Wedding, initialInvitation?: PublicWeddingInvitation): void {
    weddings.value.unshift(wedding)
    if (initialInvitation) {
      invitations.value[wedding.slug] = initialInvitation
    } else {
      const base = cloneDefaultInvitations()['sophea-vicheka']!
      invitations.value[wedding.slug] = {
        ...base,
        slug: wedding.slug,
        templateKey: wedding.templateKey,
        couple: wedding.coupleNames,
        coupleKm: wedding.coupleNamesKm,
        date: wedding.eventDate,
        venue: wedding.venue,
        venueKm: wedding.venueKm,
      }
    }
    activities.value.unshift({
      id: `act-${Date.now()}`,
      weddingId: wedding.id,
      label: `Created ${wedding.coupleNames.join(' & ')}`,
      labelKm: `បានបង្កើតធៀប ${wedding.coupleNamesKm.join(' & ')}`,
      occurredAt: new Date().toISOString(),
      kind: 'created',
    })
    persist()
  }

  function update(id: string, patch: Partial<Wedding>): void {
    const index = weddings.value.findIndex((item) => item.id === id)
    if (index >= 0) {
      weddings.value[index] = { ...weddings.value[index]!, ...patch }
      persist()
    }
  }

  function updateInvitation(slug: string, patch: Partial<PublicWeddingInvitation>): void {
    const current = invitations.value[slug]
    if (!current) return
    const updated: PublicWeddingInvitation = { ...current, ...patch }
    invitations.value[slug] = updated

    const wedding = weddings.value.find((item) => item.slug === slug)
    if (wedding) {
      update(wedding.id, {
        templateKey: updated.templateKey,
        coupleNames: updated.couple,
        coupleNamesKm: updated.coupleKm,
        eventDate: updated.date,
        venue: updated.venue,
        venueKm: updated.venueKm,
      })
    } else {
      persist()
    }
  }

  function logActivity(weddingId: string, label: string, labelKm: string, kind: WeddingActivity['kind']): void {
    activities.value.unshift({
      id: `act-${Date.now()}`,
      weddingId,
      label,
      labelKm,
      occurredAt: new Date().toISOString(),
      kind,
    })
  }

  function resetDemoData(): void {
    weddings.value = [...mockWeddings]
    invitations.value = cloneDefaultInvitations()
    frames.value = {
      'sophea-vicheka': 'romduol-floral',
      'dara-sreypov': 'angkor-royal',
      'mina-jonathan': 'bayon-modern',
    }
    activities.value = [...mockActivities]
    persist()
  }

  return {
    weddings,
    invitations,
    frames,
    activities,
    published,
    findById,
    findBySlug,
    getInvitationBySlug,
    getFrameForSlug,
    setFrameForSlug,
    add,
    update,
    updateInvitation,
    logActivity,
    resetDemoData,
  }
})
