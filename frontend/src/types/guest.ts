export type RsvpStatus = 'pending' | 'attending' | 'not-attending' | 'maybe'
export interface Guest { readonly id: string; readonly weddingId: string; readonly name: string; readonly phone?: string; readonly rsvpStatus: RsvpStatus; readonly partySize?: number }
