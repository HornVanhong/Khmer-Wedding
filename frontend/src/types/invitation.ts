import type { Locale } from './locale'
import type { TemplateKey } from './template'

export type RsvpMode = 'open' | 'invited-only'

export interface InvitationEvent {
  readonly time: string
  readonly title: string
  readonly titleKm: string
  readonly description: string
  readonly descriptionKm: string
}

export interface PublicWeddingInvitation {
  readonly slug: string
  readonly templateKey: TemplateKey
  readonly couple: readonly [string, string]
  readonly coupleKm: readonly [string, string]
  readonly date: string
  readonly venue: string
  readonly venueKm: string
  readonly address: string
  readonly rsvpMode: RsvpMode
  readonly events: readonly InvitationEvent[]
  readonly gallery: readonly string[]
  readonly story: string
  readonly storyKm: string
  readonly musicUrl?: string
}

export interface RsvpDraft {
  name: string
  attendance: 'attending' | 'not-attending'
  partySize: number
  message: string
  locale: Locale
}
