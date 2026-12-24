export type TemplateCategory = 'luxury' | 'khmer-traditional' | 'modern-minimalist'
export type TemplateKey = 'luxury-champagne' | 'khmer-classic' | 'modern-minimal'
export interface WeddingTemplate { readonly key: TemplateKey; readonly name: string; readonly nameKm: string; readonly category: TemplateCategory; readonly description: string; readonly descriptionKm: string; readonly accent: string }
