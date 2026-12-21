import type { ComparisonPreset } from './types'

export const COMPARISON_PRESETS: ComparisonPreset[] = [
  {
    id: 'api-race',
    title: 'سباق بروتوكولات الـ API: REST ضد gRPC ضد JSON-RPC',
    subtitle: 'قارن الحجم الفعلي للبايتات، زمن الاستجابة، وطريقة التغليف لنفس الطلب في وقت واحد',
    archIds: ['rest', 'grpc', 'json-rpc'],
    focusMetric: 'حجم الحزمة (24B في gRPC مقابل 112B في JSON-RPC مقابل 245B في REST)',
    takeaway:
      'يتفوق gRPC بفارق شاسع في السرعة وحجم البايتات للخدمات الداخلية، بينما يبقى REST الأفضل للواجهات العامة والـ Caching، ويمتاز JSON-RPC ببساطة غلافه واستقلاله عن وسيلة النقل.',
  },
  {
    id: 'ui-evolution',
    title: 'تطور معماريات الواجهات: MVC ضد MVP ضد MVVM',
    subtitle: 'شاهد في الـ 3D كيف ينفصل الـ View عن الـ Model خطوة بعد خطوة عبر الأجيال',
    archIds: ['mvc', 'mvp', 'mvvm'],
    focusMetric: 'درجة الاقتران وقابلية الاختبار وتلقائية التحديث',
    takeaway:
      'في MVC ما زالت العلاقة متشابكة بين Controller و View؛ في MVP يصبح العزل تاماً عبر Contract قابل للاختبار؛ وفي MVVM يختفي العقد المتكرر ليحل محله الربط التفاعلي التلقائي.',
  },
  {
    id: 'system-scale',
    title: 'تصميم الأنظمة الكبرى: Monolith ضد Microservices ضد Event-Driven',
    subtitle: 'قارن استدعاءات الذاكرة الفورية مقابل الشبكة الموزعة وبث الأحداث غير المتزامن',
    archIds: ['monolith', 'microservices', 'event-driven'],
    focusMetric: 'السرعة الداخلية مقابل عزل الأعطال واستقلالية الفرق',
    takeaway:
      'ابدأ بـ Modular Monolith لبساطته وسرعة الذاكرة ومعاملات ACID؛ أضف Event-Driven للعمليات غير المتزامنة؛ ولا تنتقل لـ Microservices إلا عندما يفرض حجم الفريق والتوسع المستقل ذلك.',
  },
  {
    id: 'modern-client-api',
    title: 'الواجهات الحديثة والوقت الحقيقي: REST ضد GraphQL ضد WebSockets',
    subtitle: 'كيف تختلف جولات الشبكة (Round-Trips) وتدفق البيانات للواجهات الغنية واللحظية',
    archIds: ['rest', 'graphql', 'websockets'],
    focusMetric: 'عدد الجولات الشبكية (RTT) والاتصال الدائم',
    takeaway:
      'REST ممتاز للموارد القابلة للتخزين المؤقت، GraphQL يوحّد البيانات المتشابكة في جولة واحدة، وWebSockets يفتح قناة دائمة للدفع اللحظي بالاتجاهين.',
  },
]
