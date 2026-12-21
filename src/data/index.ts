import { apiArchitectures } from './apiArchitectures'
import { systemArchitectures } from './systemArchitectures'
import type { ArchitectureDef, ArchitectureLayer } from './types'
import { uiArchitectures } from './uiArchitectures'

export const ALL_ARCHITECTURES: ArchitectureDef[] = [
  ...uiArchitectures,
  ...apiArchitectures,
  ...systemArchitectures,
]

export const ARCHITECTURES_BY_ID: Record<string, ArchitectureDef> = Object.fromEntries(
  ALL_ARCHITECTURES.map((a) => [a.id, a])
)

export const LAYER_META: Record<
  ArchitectureLayer,
  { id: ArchitectureLayer; title: string; titleEn: string; color: string; description: string }
> = {
  ui: {
    id: 'ui',
    title: 'تنظيم الكود والواجهات',
    titleEn: 'UI & Code Architecture',
    color: '#38bdf8',
    description: 'كيف ترتّب الكود وتفصل الشاشة عن البيانات ومنطق العمل داخل تطبيقك.',
  },
  api: {
    id: 'api',
    title: 'التواصل والـ APIs',
    titleEn: 'Communication Protocols',
    color: '#f59e0b',
    description: 'كيف تتبادل الأنظمة والخدمات الرسائل والبيانات عبر الشبكة.',
  },
  system: {
    id: 'system',
    title: 'معمارية النظام الكلي',
    titleEn: 'System Architecture',
    color: '#10b981',
    description: 'كيف تقسّم المشروع الكبير وتنشره وتضمن تحمله للضغط والأعطال.',
  },
}

export * from './types'
