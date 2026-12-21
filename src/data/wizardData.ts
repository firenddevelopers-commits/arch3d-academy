export interface WizardOption {
  id: string
  label: string
  hint: string
  scores: Record<string, number>
}

export interface WizardQuestion {
  id: string
  title: string
  subtitle: string
  options: WizardOption[]
}

export const WIZARD_QUESTIONS: WizardQuestion[] = [
  {
    id: 'team-size',
    title: 'ما هو حجم الفريق الهندسي للمشروع؟',
    subtitle: 'حجم الفريق هو العامل الأول في اختيار معمارية النظام الكلي (قانون كونواي).',
    options: [
      {
        id: 'solo',
        label: 'مطور واحد إلى 5 مطورين (Startup / MVP)',
        hint: 'الأولوية القصوى لسرعة الإنجاز وبساطة التشغيل',
        scores: { monolith: 5, serverless: 4, mvc: 3, mvvm: 3, rest: 3 },
      },
      {
        id: 'medium',
        label: 'فريق متوسط (6 إلى 25 مطوراً)',
        hint: 'نحتاج تنظيماً قوياً بدون تعقيد DevOps مفرط',
        scores: { monolith: 4, 'event-driven': 3, clean: 4, mvvm: 4, graphql: 2, rest: 3 },
      },
      {
        id: 'enterprise',
        label: 'مؤسسة كبيرة (+30 مطوراً / عدة فرق مستقلة)',
        hint: 'كل فريق يحتاج نشر خدماته وتوسيعها باستقلالية',
        scores: { microservices: 6, 'event-driven': 5, grpc: 4, clean: 5, mvi: 3 },
      },
    ],
  },
  {
    id: 'traffic-pattern',
    title: 'ما طبيعة الزيارات والأحمال المتوقعة؟',
    subtitle: 'هل الحمل ثابت 24/7 أم متقطع بطفرات مفاجئة أم أحداث خلفية ضخمة؟',
    options: [
      {
        id: 'bursty',
        label: 'زيارات متقطعة أو طفرات مفاجئة ومهام Webhooks',
        hint: 'نريد الدفع مقابل الاستخدام الفعلي والعودة لصفر عند السكون',
        scores: { serverless: 6, 'event-driven': 3, rest: 2 },
      },
      {
        id: 'steady',
        label: 'حمل مستقر ومتوقع على مدار اليوم',
        hint: 'تطبيق أعمال أو متجر أو منصة تعليمية تقليدية',
        scores: { monolith: 4, rest: 3, mvvm: 2 },
      },
      {
        id: 'massive-async',
        label: 'ملايين الأحداث والعمليات الخلفية (طلبات، إشعارات، تحليلات)',
        hint: 'نحتاج امتصاص طفرات الضغط وفصل الخدمات زمنياً',
        scores: { 'event-driven': 6, microservices: 4, grpc: 3 },
      },
    ],
  },
  {
    id: 'api-consumers',
    title: 'من سيستهلك واجهة البرمجة (API) في نظامك؟',
    subtitle: 'نوع المستهلك يحدد البروتوكول الأنسب بدقة.',
    options: [
      {
        id: 'public-web',
        label: 'عملاء خارجيون أو متصفحات تحتاج CDN Caching',
        hint: 'توافق عالمي وتوثيق OpenAPI سهل',
        scores: { rest: 6, monolith: 2 },
      },
      {
        id: 'multi-client-graph',
        label: 'تطبيقات متعددة (ويب + iOS + Android) ببيانات متشابكة جداً',
        hint: 'كل شاشة تحتاج حقولاً مختلفة بدون تعدد الطلبات',
        scores: { graphql: 6, mvvm: 2, mvi: 2 },
      },
      {
        id: 'internal-speed',
        label: 'تواصل داخلي فائق السرعة بين خدمات مكتوبة بلغات مختلفة',
        hint: 'أولوية قصوى لأقل حجم بايتات وأعلى سرعة',
        scores: { grpc: 7, rpc: 4, microservices: 3 },
      },
      {
        id: 'realtime-2way',
        label: 'دردشة فورية، ألعاب، تداول، أو تحرير تعاوني لحظي',
        hint: 'تدفق لحظي مفتوح في الاتجاهين بين العميل والخادم',
        scores: { websockets: 7, 'event-driven': 3, mvi: 3 },
      },
      {
        id: 'tooling-web3',
        label: 'عقد بلوكشين (Web3) أو أدوات مطورين (LSP / MCP)',
        hint: 'رسائل أوامر خفيفة مستقلة عن وسيلة النقل',
        scores: { 'json-rpc': 7, rpc: 4 },
      },
    ],
  },
  {
    id: 'ui-complexity',
    title: 'ما مستوى تعقيد الواجهة وحالة الشاشة (UI State)؟',
    subtitle: 'اختيار معمارية الواجهة المناسبة يمنع فوضى الكود لاحقاً.',
    options: [
      {
        id: 'ssr-simple',
        label: 'صفحات ويب تقليدية أو لوحة إدارة بسيطة',
        hint: 'قوالب Server-Side Rendering وتدفقات خطية',
        scores: { mvc: 6, rest: 2 },
      },
      {
        id: 'strict-unit-legacy',
        label: 'واجهة بدون Data Binding تفاعلي وتحتاج اختبارات وحدة صارمة',
        hint: 'فصل صريح عبر Interfaces و Passive View',
        scores: { mvp: 6, clean: 2 },
      },
      {
        id: 'modern-reactive',
        label: 'تطبيق موبايل أو ويب حديث (Android/iOS/Flutter/React/Vue)',
        hint: 'تحديثات تفاعلية سلسة وفصل نظيف عن الشاشة',
        scores: { mvvm: 6, clean: 2 },
      },
      {
        id: 'complex-state',
        label: 'شاشات شديدة التعقيد (دفع، تداول، بث حي) لا تحتمل تضارب الحالة',
        hint: 'تدفق أحادي الاتجاه وحالة واحدة ثابتة Immutable',
        scores: { mvi: 6, clean: 3, websockets: 2 },
      },
    ],
  },
  {
    id: 'domain-longevity',
    title: 'ما مدى تعقيد قواعد العمل وعمر المشروع المتوقع؟',
    subtitle: 'هل ستعيش قواعد العمل 5+ سنوات مع احتمالية تغيير قواعد البيانات والأطر؟',
    options: [
      {
        id: 'critical-domain',
        label: 'نظام مالي / طبي / تجاري معقد طويل الأمد (5+ سنوات)',
        hint: 'منطق العمل هو أثمن أصل ويجب عزله تماماً عن التفاصيل الخارجية',
        scores: { clean: 7, mvi: 2, grpc: 2 },
      },
      {
        id: 'fast-iterate',
        label: 'منتج سريع التغير نريد إطلاق ميزاته بأقل طبقات ممكنة',
        hint: 'تجنب التعقيد المعماري المبكر (Over-engineering)',
        scores: { monolith: 3, mvvm: 2, mvc: 2, rest: 2 },
      },
    ],
  },
]

export interface WizardRecommendation {
  uiArchId: string
  apiArchId: string
  systemArchId: string
  scores: Record<string, number>
  rationale: string
}

const UI_IDS = ['mvc', 'mvp', 'mvvm', 'mvi', 'clean']
const API_IDS = ['rpc', 'json-rpc', 'grpc', 'rest', 'graphql', 'websockets']
const SYSTEM_IDS = ['monolith', 'microservices', 'event-driven', 'serverless']

export function computeWizardRecommendation(answers: Record<string, string>): WizardRecommendation {
  const scores: Record<string, number> = {}
  for (const id of [...UI_IDS, ...API_IDS, ...SYSTEM_IDS]) {
    scores[id] = 0
  }

  for (const q of WIZARD_QUESTIONS) {
    const selectedOptionId = answers[q.id]
    const option = q.options.find((o) => o.id === selectedOptionId)
    if (option) {
      for (const [archId, pts] of Object.entries(option.scores)) {
        scores[archId] = (scores[archId] ?? 0) + pts
      }
    }
  }

  const pickBest = (ids: string[], fallback: string) => {
    let bestId = fallback
    let bestScore = -1
    for (const id of ids) {
      if ((scores[id] ?? 0) > bestScore) {
        bestScore = scores[id] ?? 0
        bestId = id
      }
    }
    return bestId
  }

  const uiArchId = pickBest(UI_IDS, 'mvvm')
  const apiArchId = pickBest(API_IDS, 'rest')
  const systemArchId = pickBest(SYSTEM_IDS, 'monolith')

  const rationale = `بناءً على إجاباتك، تم اختيار هذه التركيبة المتكاملة عبر الطبقات الثلاث لتحقيق أفضل توازن بين سرعة التطوير، الأداء الشبكي، وقابلية التوسع والصيانة طويلة الأمد دون الوقوع في فخ التعقيد غير المبرر.`

  return { uiArchId, apiArchId, systemArchId, scores, rationale }
}
