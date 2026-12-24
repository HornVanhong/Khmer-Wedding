import type { Locale } from './locale'
import type { TemplateKey } from './template'
export type WeddingStatus = 'draft' | 'published' | 'archived'
export interface Wedding { readonly id: string; readonly slug: string; readonly templateKey: TemplateKey; readonly status: WeddingStatus; readonly locale: Locale; readonly coupleNames: readonly [string, string]; readonly coupleNamesKm: readonly [string, string]; readonly eventDate: string; readonly venue: string; readonly venueKm: string; readonly guestCount: number; readonly rsvpCount: number; readonly coverImage: string }
export interface WeddingActivity { readonly id: string; readonly weddingId: string; readonly label: string; readonly labelKm: string; readonly occurredAt: string; readonly kind: 'created' | 'published' | 'rsvp' | 'edited' }
