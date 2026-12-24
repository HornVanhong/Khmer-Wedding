import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { mockGuests } from '@/data/mock/guests'
import type { Guest } from '@/types/guest'
export const useGuestStore = defineStore('guests', () => {
 const guests = ref<Guest[]>([...mockGuests])
 const attending = computed(() => guests.value.filter(guest => guest.rsvpStatus === 'attending'))
 function forWedding(weddingId: string): Guest[] { return guests.value.filter(guest => guest.weddingId === weddingId) }
 function add(guest: Guest): void { guests.value.push(guest) }
 function update(id: string, patch: Partial<Guest>): void { const index = guests.value.findIndex(guest => guest.id === id); if (index >= 0) guests.value[index] = { ...guests.value[index]!, ...patch } }
 return { guests, attending, forWedding, add, update }
})
