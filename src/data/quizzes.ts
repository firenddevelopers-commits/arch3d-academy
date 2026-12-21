import { ALL_ARCHITECTURES } from './index'
import type { QuizQuestion } from './types'

export const SCENARIO_QUIZZES: QuizQuestion[] = [
  {
    id: 'mix-1',
    archId: 'grpc',
    question:
      'سيناريو: لديك 12 خدمة مصغّرة داخلية مكتوبة بـ Go و Python و Rust تتبادل 80,000 رسالة/ثانية وتحتاج بثاً ثنائي الاتجاه وأقل استهلاك للشبكة. أي بروتوكول تختار؟',
    options: ['gRPC (Protobuf + HTTP/2)', 'REST عبر HTTP/1.1', 'MVC', 'JSON-RPC عبر Polling'],
    correctIndex: 0,
    explanation: 'gRPC هو الخيار الذهبي للتواصل الداخلي متعدد اللغات بفضل Protobuf الثنائي و HTTP/2 Multiplexing و Streaming.',
  },
  {
    id: 'mix-2',
    archId: 'graphql',
    question:
      'سيناريو: شاشة التطبيق الرئيسي على الموبايل ترسل حالياً 6 طلبات REST متتالية لجلب المستخدم والمنشورات والتعليقات مع 70% حقول غير مستخدمة. ما الحل الأنسب؟',
    options: ['GraphQL مع DataLoader', 'استبدال REST بـ Monolith', 'التحويل إلى MVC', 'استخدام UDP مباشرة'],
    correctIndex: 0,
    explanation: 'GraphQL يتيح لتطبيق الموبايل جلب الشجرة المطلوبة بالضبط في جولة شبكية واحدة، بينما يمنع DataLoader مشكلة N+1 بالخادم.',
  },
  {
    id: 'mix-3',
    archId: 'event-driven',
    question:
      'سيناريو: عند إتمام طلب شراء، نحتاج إرسال بريد، تحديث نقاط الولاء، إنشاء بوليصة شحن، وتحديث لوحة التحليلات، ولا نريد أن يتأخر المستخدم أو يتعطل الدفع لو توقفت خدمة البريد. ما المعمارية الأنسب؟',
    options: [
      'Event-Driven Architecture عبر Broker مثل Kafka/RabbitMQ',
      'نداءات REST متزامنة متتالية للخدمات الأربع قبل الرد على المستخدم',
      'MVP في المتصفح',
      'تنفيذ كل شيء داخل دالة Reducer بالواجهة',
    ],
    correctIndex: 0,
    explanation: 'نشر حدث OrderPaid يفصل خدمة الطلبات زمنياً عن بقية المستهلكين، فتستمر العملية حتى لو تعطلت خدمة البريد مؤقتاً.',
  },
  {
    id: 'mix-4',
    archId: 'json-rpc',
    question:
      'سيناريو: تبني بروتوكولاً خفيفاً لتخاطب محرر أكواد مع خادم لغوي عبر stdin/stdout أو WebSocket مع دعم إرسال عدة أوامر دفعة واحدة (Batch) وإشعارات بلا رد. ماذا تختار؟',
    options: ['JSON-RPC 2.0 (jRPC)', 'REST بـ ETag', 'Serverless Lambda', 'Monolithic SQL'],
    correctIndex: 0,
    explanation: 'JSON-RPC 2.0 مستقل تماماً عن وسيلة النقل ويدعم Batch و Notifications أصلياً — ولذلك بُني عليه LSP و MCP.',
  },
  {
    id: 'mix-5',
    archId: 'monolith',
    question:
      'سيناريو: فريق ناشئ من 3 مطورين يبني أول نسخة من متجر إلكتروني ويحتاج سرعة قصوى ومعاملات دفع موثوقة بأقل تكلفة تشغيل. ما القرار الهندسي الأكثر نضجاً؟',
    options: [
      'البدء بـ Modular Monolith نظيف مع إمكانية فصل خدمات لاحقاً عند الحاجة',
      'بناء 20 خدمة Microservices على Kubernetes منذ اليوم الأول',
      'فصل كل جدول SQL في خادم مختلف',
      'كتابة بروتوكول TCP مخصص من الصفر',
    ],
    correctIndex: 0,
    explanation: 'قاعدة Monolith First توفر شهوراً من تعقيد الشبكة والـ DevOps للفرق الصغيرة وتضمن معاملات ACID موثوقة.',
  },
]

export const ALL_QUIZZES: QuizQuestion[] = [
  ...SCENARIO_QUIZZES,
  ...ALL_ARCHITECTURES.flatMap((arch) => arch.quizzes),
]
