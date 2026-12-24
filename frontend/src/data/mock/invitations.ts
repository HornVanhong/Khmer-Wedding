import type { PublicWeddingInvitation } from '@/types/invitation'
import cambodianCoupleImg from '@/assets/cambodian-couple.jpg'
import weddingBackdropImg from '@/assets/wedding-backdrop.jpg'
import weddingCeremonyImg from '@/assets/wedding-ceremony.jpg'

export const sampleInvitations: Readonly<Record<string, PublicWeddingInvitation>> = {
  'sophea-vicheka': {
    slug: 'sophea-vicheka',
    templateKey: 'luxury-champagne',
    couple: ['Vanhong', 'Teang'],
    coupleKm: ['វ៉ាន់ហុង', 'ទៀង'],
    date: '2027-04-18T09:00:00+07:00',
    venue: 'Sofitel Phnom Penh Phokeethra',
    venueKm: 'សូហ្វីតែល ភ្នំពេញ ភូគីត្រា',
    address: '26 Old August Site, Phnom Penh, Cambodia',
    rsvpMode: 'open',
    events: [
      {
        time: '08:00',
        title: 'Morning ceremony',
        titleKm: 'ពិធីពេលព្រឹក',
        description: 'Family blessings and traditional ceremony',
        descriptionKm: 'ពិធីសែនព្រេន និងពរជ័យពីគ្រួសារ',
      },
      {
        time: '18:00',
        title: 'Dinner reception',
        titleKm: 'ពិធីជប់លៀងពេលល្ងាច',
        description: 'An evening of dinner, music and celebration',
        descriptionKm: 'ពេលល្ងាចជាមួយអាហារ តន្ត្រី និងការអបអរ',
      },
    ],
    gallery: [weddingBackdropImg, cambodianCoupleImg, weddingCeremonyImg],
    story:
      'From a chance meeting to a shared home, every small moment brought us here. We cannot wait to begin our next chapter surrounded by the people we love.',
    storyKm:
      'ពីការជួបគ្នាដោយចៃដន្យ រហូតដល់ការកសាងគ្រួសាររួមគ្នា រាល់ពេលវេលាបាននាំយើងមកដល់ថ្ងៃនេះ។ យើងទន្ទឹងរង់ចាំចែករំលែកថ្ងៃពិសេសជាមួយមនុស្សជាទីស្រឡាញ់។',
    musicUrl: 'https://youtu.be/Mn_qLC7_ueA?si=DVzUTHTqqUYFkHwI',
  },
  'dara-sreypov': {
    slug: 'dara-sreypov',
    templateKey: 'khmer-classic',
    couple: ['Vanhong', 'Teang'],
    coupleKm: ['វ៉ាន់ហុង', 'ទៀង'],
    date: '2027-11-06T08:00:00+07:00',
    venue: 'Raffles Hotel Le Royal',
    venueKm: 'សណ្ឋាគារ រ៉ាហ្វល ឡឺ រ៉ូយ៉ាល់',
    address: '92 Rukhak Vithei, Phnom Penh, Cambodia',
    rsvpMode: 'invited-only',
    events: [
      {
        time: '07:30',
        title: 'Traditional blessing',
        titleKm: 'ពិធីសូត្រមន្ត',
        description: 'A morning ceremony with family and elders',
        descriptionKm: 'ពិធីពេលព្រឹកជាមួយក្រុមគ្រួសារ និងចាស់ទុំ',
      },
      {
        time: '17:30',
        title: 'Wedding reception',
        titleKm: 'ពិធីជប់លៀងមង្គលការ',
        description: 'Join us for dinner and dancing',
        descriptionKm: 'សូមចូលរួមពិសាអាហារ និងរាំកម្សាន្ត',
      },
    ],
    gallery: [weddingCeremonyImg, cambodianCoupleImg, weddingBackdropImg],
    story:
      'Our families and traditions have shaped the path we share. We are honored to celebrate this new beginning with you.',
    storyKm:
      'គ្រួសារ និងប្រពៃណីបានបង្កើតផ្លូវដែលយើងដើររួមគ្នា។ យើងមានកិត្តិយសដែលបានអបអរការចាប់ផ្តើមថ្មីនេះជាមួយអ្នក។',
    musicUrl: 'https://youtu.be/VLbyF261xqE?si=UwrcVIWIDdfmc2yB',
  },
  'mina-jonathan': {
    slug: 'mina-jonathan',
    templateKey: 'modern-minimal',
    couple: ['Vanhong', 'Teang'],
    coupleKm: ['វ៉ាន់ហុង', 'ទៀង'],
    date: '2027-09-25T16:00:00+07:00',
    venue: 'The Plantation Urban Resort',
    venueKm: 'ដឹ ផ្លេនថេសិន អឺប៊ែន រីសត',
    address: '28 Street 184, Phnom Penh, Cambodia',
    rsvpMode: 'open',
    events: [
      {
        time: '16:00',
        title: 'Ceremony',
        titleKm: 'ពិធីមង្គលការ',
        description: 'A garden ceremony with our favorite people',
        descriptionKm: 'ពិធីក្នុងសួនជាមួយមនុស្សដែលយើងស្រឡាញ់',
      },
      {
        time: '18:00',
        title: 'Dinner and dancing',
        titleKm: 'អាហារពេលល្ងាច និងការរាំ',
        description: 'Dinner, music and a little celebration',
        descriptionKm: 'អាហារ តន្ត្រី និងការអបអរដ៏រីករាយ',
      },
    ],
    gallery: [cambodianCoupleImg, weddingBackdropImg, weddingCeremonyImg],
    story:
      'We found a calm kind of joy in doing ordinary things together. This day is our favorite reason to gather everyone we love.',
    storyKm:
      'យើងបានរកឃើញសេចក្ដីរីករាយក្នុងការធ្វើរឿងធម្មតាជាមួយគ្នា។ ថ្ងៃនេះជាឱកាសដ៏ល្អក្នុងការជួបជុំមនុស្សដែលយើងស្រឡាញ់។',
    musicUrl: 'https://youtu.be/7IStQUEhSR0?si=pgvZjyRJ7hWqEpVP',
  },
}
