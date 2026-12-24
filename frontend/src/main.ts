import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './styles/main.css'
import { useLocaleStore } from '@/stores/localeStore'
import router from '@/router'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
useLocaleStore(pinia).initialize()
app.use(router).mount('#app')
