import type { PublicWeddingInvitation } from '@/types/invitation'
import cambodianCoupleImg from '@/assets/cambodian-couple.jpg'
import cambodianCoupleStoryImg from '@/assets/cambodian-couple-story.jpg'
import cambodianCoupleTuxedoImg from '@/assets/cambodian-couple-tuxedo.jpg'
import cambodianCoupleChampagneImg from '@/assets/cambodian-couple-champagne.jpg'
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
        time: '07:00',
        title: 'Morning program',
        titleKm: 'កម្មវិធីពេលព្រឹក',
        description: 'Morning ceremonies and family blessings',
        descriptionKm: 'កម្មវិធីពិធីពេលព្រឹក និងពរជ័យពីក្រុមគ្រួសារ',
      },
      {
        time: '07:30',
        title: 'Buddhist blessing ceremony',
        titleKm: 'ពិធីសូត្រមន្ត',
        description: 'Monks offer blessings to the couple and their families',
        descriptionKm: 'ព្រះសង្ឃសូត្រមន្ត និងប្រសិទ្ធពរជ័យដល់គូស្វាមីភរិយា និងក្រុមគ្រួសារ',
      },
      {
        time: '08:30',
        title: 'Wedding procession',
        titleKm: 'ពិធីហែជំនូន',
        description: 'The groom’s family presents the ceremonial gifts',
        descriptionKm: 'ក្រុមគ្រួសារខាងកូនកំលោះហែជំនូនតាមប្រពៃណី',
      },
      {
        time: '10:00',
        title: 'Hair-cutting ceremony',
        titleKm: 'ពិធីកាត់សក់',
        description: 'A symbolic ceremony sharing blessings for the couple',
        descriptionKm: 'ពិធីកាត់សក់ជានិមិត្តរូប និងជូនពរដល់គូស្វាមីភរិយា',
      },
      {
        time: '17:30',
        title: 'Evening program',
        titleKm: 'កម្មវិធីពេលល្ងាច',
        description: 'Guests gather for the evening celebration',
        descriptionKm: 'ទទួលភ្ញៀវ និងចាប់ផ្តើមកម្មវិធីអបអរពេលល្ងាច',
      },
      {
        time: '18:00',
        title: 'Wedding reception',
        titleKm: 'ពិធីជប់លៀង',
        description: 'Dinner, music and a joyful celebration together',
        descriptionKm: 'ពិសាអាហារពេលល្ងាច តន្ត្រី និងការអបអរជាមួយគ្នា',
      },
    ],
    gallery: [
      weddingBackdropImg,
      cambodianCoupleStoryImg,
      cambodianCoupleImg,
      cambodianCoupleTuxedoImg,
      cambodianCoupleChampagneImg,
      weddingCeremonyImg,
    ],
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
        time: '07:00',
        title: 'Morning program',
        titleKm: 'កម្មវិធីពេលព្រឹក',
        description: 'Morning gathering and preparations with both families',
        descriptionKm: 'កម្មវិធីជួបជុំពេលព្រឹក និងរៀបចំតាមប្រពៃណីជាមួយក្រុមគ្រួសារ',
      },
      {
        time: '07:30',
        title: 'Traditional blessing',
        titleKm: 'ពិធីសូត្រមន្ត',
        description: 'A morning blessing ceremony with monks, family, and elders',
        descriptionKm: 'ពិធីសូត្រមន្តពេលព្រឹកជាមួយក្រុមគ្រួសារ និងចាស់ទុំ',
      },
      {
        time: '08:30',
        title: 'Wedding procession',
        titleKm: 'ពិធីហែជំនូន',
        description: 'The groom’s family arrives in procession with traditional gifts',
        descriptionKm: 'ក្រុមគ្រួសារខាងកូនកំលោះហែជំនូនតាមប្រពៃណីខ្មែរ',
      },
      {
        time: '10:00',
        title: 'Hair-cutting ceremony',
        titleKm: 'ពិធីកាត់សក់',
        description: 'Elders share symbolic blessings for harmony and lifelong joy',
        descriptionKm: 'ពិធីកាត់សក់បង្កក់សិរី និងជូនពរជ័យពីចាស់ទុំទាំងសងខាង',
      },
      {
        time: '17:00',
        title: 'Evening reception welcome',
        titleKm: 'ពិធីទទួលភ្ញៀវ',
        description: 'Warm welcome, portraits, and blessings as guests arrive',
        descriptionKm: 'ពិធីទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស និងថតរូបអនុស្សាវរីយ៍',
      },
      {
        time: '17:30',
        title: 'Wedding reception',
        titleKm: 'ពិធីជប់លៀងមង្គលការ',
        description: 'Join us for dinner, music, and traditional Khmer dancing',
        descriptionKm: 'សូមចូលរួមពិសាអាហារ និងរាំកម្សាន្តអបអរសាទរ',
      },
    ],
    gallery: [
      weddingCeremonyImg,
      cambodianCoupleStoryImg,
      cambodianCoupleImg,
      cambodianCoupleTuxedoImg,
      cambodianCoupleChampagneImg,
      weddingBackdropImg,
    ],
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
        time: '07:30',
        title: 'Morning blessing',
        titleKm: 'ពិធីសូត្រមន្ត',
        description: 'Intimate morning blessing with family and elders',
        descriptionKm: 'ពិធីសូត្រមន្តពេលព្រឹកជាមួយក្រុមគ្រួសារ និងចាស់ទុំ',
      },
      {
        time: '09:00',
        title: 'Wedding procession',
        titleKm: 'ពិធីហែជំនូន',
        description: 'Traditional procession and gift presentation',
        descriptionKm: 'ពិធីហែជំនូនតាមប្រពៃណី និងជួបជុំសាច់ញាតិទាំងសងខាង',
      },
      {
        time: '10:30',
        title: 'Knot-tying blessing',
        titleKm: 'ពិធីចងដៃ',
        description: 'Parents and loved ones tie red threads of blessing',
        descriptionKm: 'មាតាបិតា និងភ្ញៀវកិត្តិយសចងដៃប្រសិទ្ធពរជ័យដល់គូស្វាមីភរិយា',
      },
      {
        time: '16:00',
        title: 'Ceremony',
        titleKm: 'ពិធីមង្គលការ',
        description: 'A garden ceremony with our favorite people',
        descriptionKm: 'ពិធីក្នុងសួនជាមួយមនុស្សដែលយើងស្រឡាញ់',
      },
      {
        time: '17:00',
        title: 'Garden welcome',
        titleKm: 'ពិធីទទួលភ្ញៀវ',
        description: 'Refreshments, portraits, and acoustic music in the courtyard',
        descriptionKm: 'ទទួលភ្ញៀវកិត្តិយស ជាមួយភេសជ្ជៈ និងតន្ត្រីស្រទន់ក្នុងសួន',
      },
      {
        time: '18:00',
        title: 'Dinner and dancing',
        titleKm: 'អាហារពេលល្ងាច និងការរាំ',
        description: 'Dinner, music and a little celebration',
        descriptionKm: 'អាហារ តន្ត្រី និងការអបអរដ៏រីករាយ',
      },
    ],
    gallery: [
      cambodianCoupleTuxedoImg,
      cambodianCoupleChampagneImg,
      cambodianCoupleStoryImg,
      cambodianCoupleImg,
      weddingBackdropImg,
      weddingCeremonyImg,
    ],
    story:
      'We found a calm kind of joy in doing ordinary things together. This day is our favorite reason to gather everyone we love.',
    storyKm:
      'យើងបានរកឃើញសេចក្ដីរីករាយក្នុងការធ្វើរឿងធម្មតាជាមួយគ្នា។ ថ្ងៃនេះជាឱកាសដ៏ល្អក្នុងការជួបជុំមនុស្សដែលយើងស្រឡាញ់។',
    musicUrl: 'https://youtu.be/7IStQUEhSR0?si=pgvZjyRJ7hWqEpVP',
  },
}
