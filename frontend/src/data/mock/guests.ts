import type { Guest } from '@/types/guest'
export const mockGuests: readonly Guest[] = [
 { id: 'guest-01', weddingId: 'wed-001', name: 'Chantha Sok', phone: '+855 12 345 678', rsvpStatus: 'attending', partySize: 2 },
 { id: 'guest-02', weddingId: 'wed-001', name: 'Malis Chhay', phone: '+855 16 234 567', rsvpStatus: 'pending' },
 { id: 'guest-03', weddingId: 'wed-001', name: 'Vannak Lim', rsvpStatus: 'maybe', partySize: 1 },
]
