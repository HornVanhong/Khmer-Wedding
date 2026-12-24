<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Heart, Menu, Sparkles, CalendarDays, MapPin, QrCode, Languages } from 'lucide-vue-next'

const locale = ref<'en' | 'km'>('en')
const mobileMenuOpen = ref(false)
const copy = {
  en: {
    eyebrow: 'A new way to celebrate together',
    title: 'Your love story,',
    titleAccent: 'beautifully invited.',
    description: 'Create a wedding invitation that feels like you. Share every special detail with the people who matter most.',
    explore: 'Explore templates',
    how: 'How it works',
    label: 'Made for your forever',
    preview: 'THE WEDDING OF',
    date: 'Saturday, 18 April 2027',
    venue: 'Sofitel Phnom Penh Phokeethra',
    discover: 'Everything your guests need, in one lovely place.',
    features: ['A design that feels like you', 'Every moment, thoughtfully shared', 'A simple way to say “I’ll be there”'],
    footer: 'Celebrate beautifully. Share effortlessly.'
  },
  km: {
    eyebrow: 'វិធីថ្មីក្នុងការចែករំលែកថ្ងៃពិសេស',
    title: 'រឿងរ៉ាវស្នេហារបស់អ្នក',
    titleAccent: 'ក្នុងធៀបការដ៏ស្រស់ស្អាត។',
    description: 'បង្កើតធៀបការឌីជីថលដែលបង្ហាញពីអត្តសញ្ញាណរបស់អ្នក ហើយចែករំលែកព័ត៌មានថ្ងៃពិសេសទៅកាន់មនុស្សជាទីស្រឡាញ់។',
    explore: 'មើលម៉ូដធៀបការ',
    how: 'របៀបប្រើប្រាស់',
    label: 'សម្រាប់ថ្ងៃដ៏មានន័យ',
    preview: 'ពិធីមង្គលការរបស់',
    date: 'ថ្ងៃសៅរ៍ ទី១៨ ខែមេសា ឆ្នាំ២០២៧',
    venue: 'សណ្ឋាគារ Sofitel Phnom Penh Phokeethra',
    discover: 'ព័ត៌មានសំខាន់ៗសម្រាប់ភ្ញៀវនៅក្នុងកន្លែងតែមួយ។',
    features: ['ម៉ូដធៀបការតាមចំណង់ចំណូលចិត្ត', 'កម្មវិធីពិធីយ៉ាងលម្អិត', 'ងាយស្រួលបញ្ជាក់ការចូលរួម'],
    footer: 'ធៀបការស្រស់ស្អាត ចែករំលែកបានយ៉ាងងាយស្រួល។'
  }
}
const t = () => copy[locale.value]
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <a class="brand" href="#"><span class="brand-mark"><Heart :size="17" /></span><span>ធៀបការ<span class="brand-en"> DIGITAL</span></span></a>
      <nav class="desktop-nav"><a href="#templates">{{ locale === 'en' ? 'Templates' : 'ម៉ូដធៀបការ' }}</a><a href="#features">{{ locale === 'en' ? 'Why us' : 'អត្ថប្រយោជន៍' }}</a><a href="#how">{{ locale === 'en' ? 'How it works' : 'របៀបប្រើ' }}</a></nav>
      <div class="nav-actions">
        <button class="language" @click="locale = locale === 'en' ? 'km' : 'en'"><Languages :size="16" /> {{ locale === 'en' ? 'ខ្មែរ' : 'EN' }}</button>
        <a class="nav-cta" href="#templates">{{ locale === 'en' ? 'Create invitation' : 'បង្កើតធៀបការ' }} <ArrowRight :size="15" /></a>
        <button class="menu-btn" @click="mobileMenuOpen = !mobileMenuOpen"><Menu /></button>
      </div>
    </header>
    <div v-if="mobileMenuOpen" class="mobile-nav"><a href="#templates">Templates</a><a href="#features">Why us</a><a href="#how">How it works</a></div>

    <main>
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow"><span></span>{{ t().eyebrow }}</div>
          <h1>{{ t().title }}<br><em>{{ t().titleAccent }}</em></h1>
          <p class="hero-description">{{ t().description }}</p>
          <div class="hero-actions"><a href="#templates" class="primary-btn">{{ t().explore }} <ArrowRight :size="17" /></a><a href="#how" class="text-btn">{{ t().how }}</a></div>
          <div class="hero-note"><Sparkles :size="15" /> {{ t().label }}</div>
        </div>
        <div class="hero-art">
          <div class="art-glow"></div>
          <div class="flower flower-one">✿</div><div class="flower flower-two">✿</div>
          <div class="invitation-card">
            <div class="invite-topline">WITH LOVE & BLESSINGS</div>
            <div class="invite-flourish">❧</div>
            <div class="invite-small">{{ t().preview }}</div>
            <div class="couple-names">Sophea <span>&</span><br>Vicheka</div>
            <div class="invite-divider"><i></i><Heart :size="13" /><i></i></div>
            <div class="invite-date">{{ t().date }}</div>
            <div class="invite-venue"><MapPin :size="13" />{{ t().venue }}</div>
            <div class="invite-bottom">JOYFULLY INVITE YOU TO CELEBRATE</div>
          </div>
          <div class="floating-stamp"><Heart :size="16" fill="currentColor" /><span>Made<br>with love</span></div>
        </div>
      </section>

      <section class="trust-strip"><span>DESIGNED FOR YOUR MOST MEANINGFUL DAY</span><span class="strip-line"></span><span>KHMER · ENGLISH · YOUR STORY</span></section>

      <section id="features" class="features-section">
        <div class="section-kicker">THE LITTLE DETAILS MATTER</div>
        <h2>{{ t().discover }}</h2>
        <div class="feature-grid">
          <article class="feature"><div class="feature-icon"><Heart /></div><h3>{{ t().features[0] }}</h3><p>Choose a look that tells your story, from modern minimal to timeless Khmer elegance.</p></article>
          <article class="feature"><div class="feature-icon"><CalendarDays /></div><h3>{{ t().features[1] }}</h3><p>Share your schedule, venue, map, photos, and all the details in one link.</p></article>
          <article class="feature"><div class="feature-icon"><QrCode /></div><h3>{{ t().features[2] }}</h3><p>Let guests respond online. Share your invitation through a link or QR code.</p></article>
        </div>
      </section>

      <section id="templates" class="template-section">
        <div><div class="section-kicker">A FIRST LOOK</div><h2>Find the style<br><em>that feels like you.</em></h2></div>
        <div class="template-preview-row">
          <div class="template-sample sample-one"><span>01 / CLASSIC</span><strong>សិរីមង្គល</strong><small>TIMELESS KHMER</small></div>
          <div class="template-sample sample-two"><span>02 / MODERN</span><strong>With Love</strong><small>MODERN ROMANCE</small></div>
          <div class="template-sample sample-three"><span>03 / MINIMAL</span><strong>Our Day</strong><small>QUIET ELEGANCE</small></div>
        </div>
        <p class="demo-note">Template previews are concept samples. Connect the editor and real template data in the next development phase.</p>
      </section>

      <section id="how" class="closing-section"><div class="closing-heart"><Heart /></div><div class="section-kicker">YOUR DAY, YOUR WAY</div><h2>{{ t().footer }}</h2><p>One thoughtful invitation. A lifetime of memories.</p><a href="#templates" class="primary-btn">Start creating <ArrowRight :size="17" /></a></section>
    </main>
    <footer><a class="brand" href="#"><span class="brand-mark"><Heart :size="15" /></span>ធៀបការ<span class="brand-en"> DIGITAL</span></a><span>© 2026 Khmer Wedding. Made with care in Cambodia.</span></footer>
  </div>
</template>
