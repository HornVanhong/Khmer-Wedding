import { defineStore } from 'pinia'
import { ref } from 'vue'
import { mockTemplates } from '@/data/mock/templates'
import type { TemplateCategory, TemplateKey, WeddingTemplate } from '@/types/template'
export const useTemplateStore = defineStore('templates', () => {
 const templates = ref<WeddingTemplate[]>([...mockTemplates])
 function find(key: TemplateKey): WeddingTemplate | undefined { return templates.value.find(item => item.key === key) }
 function filter(category?: TemplateCategory, query = ''): WeddingTemplate[] { const term = query.trim().toLowerCase(); return templates.value.filter(item => (!category || item.category === category) && (!term || `${item.name} ${item.nameKm} ${item.description}`.toLowerCase().includes(term))) }
 return { templates, find, filter }
})
