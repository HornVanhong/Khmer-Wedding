import type { Wedding, WeddingActivity } from '@/types/wedding'
import cambodianCoupleImg from '@/assets/cambodian-couple.jpg'
import weddingCeremonyImg from '@/assets/wedding-ceremony.jpg'

export const mockWeddings: readonly Wedding[] = [
 { id: 'wed-001', slug: 'sophea-vicheka', templateKey: 'luxury-champagne', status: 'published', locale: 'en', coupleNames: ['Sophea', 'Vicheka'], coupleNamesKm: ['សុភា', 'វិច្ឆិកា'], eventDate: '2027-04-18T09:00:00+07:00', venue: 'Sofitel Phnom Penh Phokeethra', venueKm: 'សូហ្វីតែល ភ្នំពេញ ភូគីត្រា', guestCount: 180, rsvpCount: 126, coverImage: cambodianCoupleImg },
 { id: 'wed-002', slug: 'dara-sreypov', templateKey: 'khmer-classic', status: 'draft', locale: 'km', coupleNames: ['Dara', 'Sreypov'], coupleNamesKm: ['ដារ៉ា', 'ស្រីពៅ'], eventDate: '2027-11-06T08:00:00+07:00', venue: 'Raffles Hotel Le Royal', venueKm: 'សណ្ឋាគារ រ៉ាហ្វល ឡឺ រ៉ូយ៉ាល់', guestCount: 240, rsvpCount: 0, coverImage: weddingCeremonyImg },
]
export const mockActivities: readonly WeddingActivity[] = [
 { id: 'act-1', weddingId: 'wed-001', label: 'Invitation published', labelKm: 'បានបោះពុម្ពធៀបការ', occurredAt: '2026-12-20T10:30:00+07:00', kind: 'published' },
 { id: 'act-2', weddingId: 'wed-001', label: '12 guests responded', labelKm: 'ភ្ញៀវ ១២ នាក់បានឆ្លើយតប', occurredAt: '2026-12-22T14:15:00+07:00', kind: 'rsvp' },
]
