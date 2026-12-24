import { createRouter, createWebHistory } from 'vue-router'
import MarketingLayout from '@/layouts/MarketingLayout.vue'
import LandingPage from '@/pages/marketing/LandingPage.vue'
import TemplateGalleryPage from '@/pages/templates/TemplateGalleryPage.vue'
import TemplatePreviewPage from '@/pages/templates/TemplatePreviewPage.vue'
import LoginPage from '@/pages/auth/LoginPage.vue'
import RegisterPage from '@/pages/auth/RegisterPage.vue'
import ForgotPasswordPage from '@/pages/auth/ForgotPasswordPage.vue'
import PublicInvitationPage from '@/pages/invitation/PublicInvitationPage.vue'
import DashboardHomePage from '@/pages/dashboard/DashboardHomePage.vue'
import MyWeddingsPage from '@/pages/dashboard/MyWeddingsPage.vue'
import WeddingEditorPage from '@/pages/dashboard/WeddingEditorPage.vue'
import GuestManagementPage from '@/pages/dashboard/GuestManagementPage.vue'
import SettingsPage from '@/pages/dashboard/SettingsPage.vue'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
  routes: [
    { path: '/', component: MarketingLayout, children: [{ path: '', component: LandingPage }] },
    {
      path: '/templates',
      component: MarketingLayout,
      children: [
        { path: '', component: TemplateGalleryPage },
        { path: ':slug', component: TemplatePreviewPage },
      ],
    },
    { path: '/login', component: MarketingLayout, children: [{ path: '', component: LoginPage }] },
    { path: '/register', component: MarketingLayout, children: [{ path: '', component: RegisterPage }] },
    {
      path: '/forgot-password',
      component: MarketingLayout,
      children: [{ path: '', component: ForgotPasswordPage }],
    },
    { path: '/dashboard', component: DashboardHomePage, meta: { requiresAuth: true } },
    { path: '/dashboard/weddings', component: MyWeddingsPage, meta: { requiresAuth: true } },
    { path: '/dashboard/weddings/:id/editor', component: WeddingEditorPage, meta: { requiresAuth: true } },
    { path: '/dashboard/guests', component: GuestManagementPage, meta: { requiresAuth: true } },
    { path: '/dashboard/weddings/:id/guests', component: GuestManagementPage, meta: { requiresAuth: true } },
    { path: '/dashboard/settings', component: SettingsPage, meta: { requiresAuth: true } },
    { path: '/w/:slug', component: PublicInvitationPage },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth) {
    const authStore = useAuthStore()
    if (!authStore.isAuthenticated) {
      return { path: '/login' }
    }
  }
  return true
})

export default router
