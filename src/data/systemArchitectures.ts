import type { ArchitectureDef } from './types'

export const systemArchitectures: ArchitectureDef[] = [
  {
    id: 'monolith',
    name: 'Monolithic',
    fullName: 'Modular Monolith Architecture',
    nameAr: 'المعمارية الأحادية (المتكاملة / المعيارية)',
    layer: 'system',
    tagline: 'قاعدة كود واحدة، نشر واحد، استدعاءات ذاكرة فائقة السرعة، ومعاملات ACID مضمونة',
    overview:
      'المعمارية الأحادية تعني أن جميع وحدات التطبيق (المستخدمون، المنتجات، الطلبات، الدفع) تُبنى وتُنشر معاً كوحدة تشغيلية واحدة (Single Deployment Unit) وتشترك غالباً في قاعدة بيانات واحدة. النسخة الحديثة والناضجة منها تُسمى "Modular Monolith" حيث تُفصل الوحدات داخلياً بصرامة مع الاحتفاظ ببساطة النشر وسرعة الاتصال في الذاكرة.',
    howItWorks: [
      'يدخل الطلب إلى عملية التطبيق الواحدة (Single Process) التي تحوي جميع الوحدات البرمجية.',
      'تتواصل وحدة الطلبات مع وحدة المخزون والدفع عبر استدعاءات دوال مباشرة في الذاكرة (نانو/ميكروثانية — بلا شبكة!).',
      'تُنفّذ جميع التعديلات داخل معاملة قاعدة بيانات واحدة مضمونة (ACID Transaction)؛ إما أن تنجح كلها أو تتراجع معاً.',
      'عند الحاجة للتوسع، تُنسخ العملية بالكامل خلف Load Balancer أفقياً بكل بساطة.',
    ],
    anatomy: [
      {
        name: 'Single Deployable Unit',
        nameAr: 'وحدة نشر موحدة',
        description: 'خط CI/CD واحد، اختبار تكامل سهل، وتشخيص أخطاء مباشر في سجل Stack Trace واحد.',
      },
      {
        name: 'In-Process Modules',
        nameAr: 'وحدات معزولة داخل الذاكرة',
        description: 'في Modular Monolith، تتواصل الوحدات عبر واجهات برمجية واضحة دون زمن انتظار شبكي (Zero Network Latency).',
      },
      {
        name: 'Unified ACID Database',
        nameAr: 'قاعدة بيانات موحدة بمعاملات ACID',
        description: 'ضمان تناسق البيانات الفوري بـ BEGIN / COMMIT / ROLLBACK بدون تعقيد Saga.',
      },
    ],
    cameraPreset: [0, 5.2, 10.6],
    nodes: [
      {
        id: 'client',
        label: 'Clients',
        labelAr: 'المستخدمون',
        shape: 'client',
        position: [-4.8, 0.2, 0.4],
        color: '#38bdf8',
        role: 'طلبات الويب والموبايل',
        responsibilities: ['إرسال طلبات HTTP للنظام الموحد'],
      },
      {
        id: 'monolith_box',
        label: 'Modular Monolith',
        labelAr: 'التطبيق الموحّد',
        shape: 'ring',
        position: [0.3, 0.4, 0.0],
        color: '#10b981',
        ringRadius: 2.5,
        role: 'عملية تشغيلية واحدة تحوي كل الوحدات',
        responsibilities: ['Auth + Orders + Billing داخل نفس الذاكرة', 'تواصل في الميكروثانية بدون شبكة'],
      },
      {
        id: 'mod_orders',
        label: 'Orders Module',
        labelAr: 'وحدة الطلبات',
        shape: 'logic',
        position: [-0.6, 1.0, -0.6],
        color: '#38bdf8',
        scale: 0.72,
        role: 'وحدة معيارية داخلية',
        responsibilities: ['إنشاء الطلب واستدعاء Billing محلياً'],
      },
      {
        id: 'mod_billing',
        label: 'Billing Module',
        labelAr: 'وحدة الدفع',
        shape: 'service',
        position: [1.2, 0.8, 0.7],
        color: '#f59e0b',
        scale: 0.72,
        role: 'وحدة دفع داخلية',
        responsibilities: ['تنفيذ الدفع ضمن نفس معاملة الـ DB'],
      },
      {
        id: 'shared_db',
        label: 'Primary SQL DB',
        labelAr: 'قاعدة البيانات الموحدة',
        shape: 'database',
        position: [4.8, -0.2, -0.2],
        color: '#10b981',
        role: 'تخزين ACID متناسق بالكامل',
        responsibilities: ['حفظ كل الجداول بضمان ROLLBACK ذري'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'mod_orders', label: 'HTTP POST /checkout', bidirectional: true },
      { id: 'e2', from: 'mod_orders', to: 'mod_billing', label: 'In-Memory Call (0.02ms)', bidirectional: true },
      { id: 'e3', from: 'mod_billing', to: 'shared_db', label: 'Single ACID Tx', bidirectional: true },
      { id: 'e4', from: 'mod_orders', to: 'shared_db', label: 'Shared Tx', dashed: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'إتمام طلب بمعاملة ACID واحدة',
        kind: 'happy',
        summary: 'لاحظ السرعة والبساطة: استدعاء محلي في الذاكرة (0.02ms) ومعاملة قاعدة بيانات ذرية واحدة.',
        steps: [
          {
            id: 's1',
            from: 'client',
            to: 'mod_orders',
            title: '1. وصول طلب الشراء للعملية الواحدة',
            description: 'يدخل الطلب POST /checkout إلى وحدة الطلبات مباشرة دون API Gateway معقد.',
            packetLabel: 'POST /checkout',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'HTTP Request',
              protocol: 'Single Process Entry',
              sizeBytes: 140,
              latencyMs: 8,
              content: '{ "userId": 901, "sku": "BOOK_1", "amount": 49.0 }',
            },
          },
          {
            id: 's2',
            from: 'mod_orders',
            to: 'mod_billing',
            title: '2. استدعاء محلي في الذاكرة (Zero Network!)',
            description: 'تستدعي وحدة الطلبات billing.charge() مباشرة في RAM بدون JSON ولا الشبكة ولا gRPC.',
            packetLabel: 'In-Memory Call (0.02ms)',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'Function Call (RAM)',
              protocol: 'Zero Serialization',
              sizeBytes: 32,
              latencyMs: 0.02,
              content: '// Direct pointer pass in same process!\nawait billingModule.charge(tx, userId, 49.0);',
            },
          },
          {
            id: 's3',
            from: 'mod_billing',
            to: 'shared_db',
            title: '3. حفظ الطلب والدفعة في معاملة ACID واحدة',
            description: 'تُحفظ الفاتورة وتُخصم الكمية في COMMIT واحد يضمن التناسق التام 100%.',
            packetLabel: 'BEGIN -> COMMIT (ACID)',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'SQL Transaction',
              protocol: 'ACID Guarantee',
              sizeBytes: 186,
              latencyMs: 7,
              content: 'BEGIN;\nINSERT INTO orders (...) VALUES (...);\nUPDATE inventory SET qty = qty - 1;\nCOMMIT;',
            },
          },
          {
            id: 's4',
            from: 'shared_db',
            to: 'mod_orders',
            title: '4. تأكيد نجاح COMMIT لوحدة الطلبات',
            description: 'تؤكد قاعدة البيانات نجاح الحفظ الذري وتعيد رقم الطلب الجديد (#42).',
            packetLabel: 'COMMIT OK (#42)',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'DB Commit ACK',
              protocol: 'ACID Confirmed',
              sizeBytes: 72,
              latencyMs: 1.5,
              content: 'Transaction Committed: { orderId: 42, paymentStatus: "PAID" }',
            },
          },
          {
            id: 's5',
            from: 'mod_orders',
            to: 'client',
            title: '5. إعادة إيصال الشراء للمستخدم ✓',
            description: 'يرد التطبيق الموحّد بـ HTTP 201 Created مع تفاصيل الإيصال خلال 15ms إجمالاً!',
            packetLabel: '201 Created (Receipt)',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'HTTP 201 JSON',
              protocol: 'Monolith Response',
              sizeBytes: 148,
              latencyMs: 6,
              content: '{\n  "orderId": 42,\n  "status": "CONFIRMED",\n  "receipt": "PAID $49.00"\n}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'نقطة الفشل المشتركة (Blast Radius)',
        kind: 'error',
        summary: 'الجانب السلبي للـ Monolith: تسرب ذاكرة أو خطأ قاتل في وحدة التقارير قد يُسقط عملية الدفع والطلبات معها!',
        steps: [
          {
            id: 'e1',
            from: 'mod_billing',
            to: 'monolith_box',
            title: '1. خطأ Out-Of-Memory في وحدة ثانوية',
            description: 'استهلاك كامل الذاكرة في توليد تقرير PDF يسبب تعطل العملية الموحدة بأكملها.',
            packetLabel: 'FATAL: Heap OOM Crash',
            packetVisual: 'error',
            durationMs: 1000,
            isError: true,
            payload: {
              format: 'Process Crash',
              protocol: 'Shared Blast Radius',
              sizeBytes: 96,
              latencyMs: 0,
              content: 'FATAL ERROR: JavaScript heap out of memory -> Entire Monolith Process Exited (Code 137)!',
            },
          },
          {
            id: 'e2',
            from: 'monolith_box',
            to: 'client',
            title: '2. توقف مؤقت لكل الوحدات حتى إعادة التشغيل',
            description: 'لا تستطيع وحدة الطلبات العمل لأنها تشارك نفس الذاكرة مع الوحدة المعطلة (لذا نُشغّل عدة نسخ خلف Load Balancer).',
            packetLabel: '502 Bad Gateway',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Blast Radius Impact',
              protocol: 'Mitigation: Replicas',
              sizeBytes: 84,
              latencyMs: 12,
              content: 'All modules share lifecycle -> Run >= 3 replicas + isolate heavy jobs to workers.',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'التدرج الذكي: Modular Monolith أولاً',
        kind: 'advanced',
        summary: 'قاعدة Martin Fowler الذهبية (Monolith First): ابدأ بـ Modular Monolith نظيف، ثم افصل الخدمة التي تحتاج توسعاً مستقلاً فقط.',
        steps: [
          {
            id: 'a1',
            from: 'mod_orders',
            to: 'mod_billing',
            title: '1. حدود واضحة بين الوحدات داخل نفس المشروع',
            description: 'كل وحدة تملك جداولها ومجلدها وواجهتها العامة فقط؛ لا يُسمح لوحدة Orders بالاستعلام المباشر من جدول Billing.',
            packetLabel: 'Strict Module Boundary',
            packetVisual: 'state',
            durationMs: 950,
            payload: {
              format: 'Modular Monolith',
              protocol: 'Future-Ready Extraction',
              sizeBytes: 112,
              latencyMs: 0.1,
              content: 'src/modules/orders/  --> calls public API of -->  src/modules/billing/\n// Easy to extract into a Microservice later if scale truly demands it!',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'checkout_monolith.ts',
        summary: 'معاملة ACID ذرية تربط وحدتي الطلبات والدفع في Modular Monolith.',
        code: `export async function checkoutOrder(userId: number, sku: string, amount: number) {
  // معاملة قاعدة بيانات واحدة مضمونة (ACID)
  return db.transaction(async (tx) => {
    const reserved = await inventoryModule.reserve(tx, sku, 1);
    if (!reserved) throw new Error('نفد المخزون');

    const payment = await billingModule.charge(tx, userId, amount);
    const order = await ordersModule.create(tx, { userId, sku, paymentId: payment.id });
    return order; // أي خطأ في أي خطوة يُلغي الكل تلقائياً (ROLLBACK)!
  });
}`,
      },
      {
        lang: 'Python',
        filename: 'checkout_modular.py',
        summary: 'تنفيذ نفس المعاملة الذرية في Django/SQLAlchemy.',
        code: `from django.db import transaction

@transaction.atomic
def checkout_order(user_id: int, sku: str, amount: float):
    inventory_service.reserve(sku, qty=1)
    receipt = billing_service.charge(user_id, amount)
    return orders_service.create_order(user_id, sku, receipt.id)`,
      },
    ],
    pros: [
      'أسرع انطلاقة وتطوير وأقل تكلفة تشغيل وبنية تحتية للمشاريع الصغيرة والمتوسطة.',
      'أداء داخلي فائق (صفر زمن شبكة بين الوحدات) ومعاملات ACID بسيطة وموثوقة.',
      'سهولة بالغة في التصحيح (Debugging) والاختبار والنشر.',
    ],
    cons: [
      'لا يمكن توسيع وحدة واحدة بمعزل عن البقية (مثلاً وحدة معالجة الفيديو الثقيلة) بل يُنسخ التطبيق كله.',
      'عندما يكبر الفريق لأكثر من 40–50 مطوراً، تزداد تضاربات الدمج (Merge Conflicts) وبطء البناء.',
      'نطاق انفجار مشترك (Shared Blast Radius) والتزام بلغة وتقنية واحدة غالباً.',
    ],
    antiPatterns: [
      {
        title: 'Big Ball of Mud (كرة الطين المتشابكة)',
        detail: 'السماح لكل ملف باستيراد كل الجداول والدوال عشوائياً يجعل الـ Monolith مستحيل الصيانة أو التقسيم لاحقاً.',
      },
      {
        title: 'القفز المبكر لـ Microservices قبل الحاجة',
        detail: 'بناء 15 خدمة مصغّرة لفريق من 3 مطورين يقتل سرعة المنتج بتعقيد شبكي غير مبرر.',
      },
    ],
    whenToUse: [
      'الشركات الناشئة، المنتجات الجديدة، والفرق التي يقل عددها عن 25–30 مطوراً.',
      'معظم الأنظمة التجارية التي لا تحتاج توسعاً مستقلاً متطرفاً لكل ميزة.',
    ],
    whenToAvoid: [
      'المؤسسات الضخمة بمئات المطورين وفرق مستقلة تحتاج نشر عشرات التحديثات يومياً بلغات مختلفة.',
    ],
    realWorldCompanies: [
      { name: 'Shopify', usage: 'تُعد أشهر نموذج عالمي لنجاح Modular Monolith ضخم يخدم ملايين التجار.' },
      { name: 'Stack Overflow', usage: 'تخدم مئات الملايين من الزيارات شهرياً بـ Monolith عالي الكفاءة.' },
      { name: 'Amazon Prime Video', usage: 'حققت وفراً بـ 90% في التكلفة عندما دمجت جزءاً من خط مراقبة الفيديو من Serverless/Microservices إلى Monolith!' },
    ],
    benchmark: {
      avgLatencyMs: 15,
      payloadBytes: 140,
      roundTrips: 1,
      couplingLabel: 'داخلي — يعتمد على انضباط الوحدات',
      scalabilityLabel: 'توسع أفقي موحّد للكل',
      learningCurve: 'سهل جداً',
      bestFor: '90% من المشاريع الجديدة والفرق الصغيرة والمتوسطة',
    },
    quizzes: [
      {
        id: 'mono-q1',
        archId: 'monolith',
        question: 'ما أبرز ميزة هندسية يتفوق فيها Modular Monolith على Microservices عند البدء بمشروع جديد؟',
        options: [
          'تواصل في الذاكرة بلا زمن شبكة، معاملات ACID بسيطة، وبساطة النشر والتشخيص',
          'إمكانية كتابة كل وحدة بلغة برمجة مختلفة تماماً',
          'عزل كامل للذاكرة بحيث لا يؤثر عطل وحدة على بقية العملية',
          'عدم الحاجة لقاعدة بيانات نهائياً',
        ],
        correctIndex: 0,
        explanation: 'المعمارية الأحادية المعيارية تزيل تعقيد الشبكة والمعاملات الموزعة وتمنح الفريق أقصى سرعة تطوير.',
      },
    ],
  },
  {
    id: 'microservices',
    name: 'Microservices',
    fullName: 'Microservices Architecture',
    nameAr: 'معمارية الخدمات المصغّرة',
    layer: 'system',
    tagline: 'خدمات مستقلة النشر والبيانات تتواصل عبر API Gateway و gRPC/Events مع عزل الأعطال',
    overview:
      'تقسّم النظام الضخم إلى مجموعة خدمات صغيرة مستقلة ومتمحورة حول مجالات العمل (Bounded Contexts): خدمة للمستخدمين، خدمة للطلبات، خدمة للدفع، وخدمة للشحن. كل خدمة تمتلك قاعدة بياناتها الخاصة (Database-per-Service)، ويمكن لفريقها تطويرها ونشرها وتوسيعها باستقلال تام.',
    howItWorks: [
      'تستقبل بوابة API Gateway كل الطلبات الخارجية، وتنفذ المصادقة وتحديد المعدل (Rate Limiting) ثم توجه الطلب للخدمة المعنية.',
      'تتواصل الخدمات داخلياً عبر gRPC فائق السرعة أو رسائل غير متزامنة، وكل خدمة لا تصل إلا لقاعدة بياناتها الخاصة فقط.',
      'عند تعطل خدمة (مثلاً خدمة التوصيات)، يغلق قاطع الدائرة (Circuit Breaker) الاتصال بها فوراً فتستمر بقية المنصة بالعمل.',
      'للعمليات الممتدة عبر عدة خدمات، يُستخدم نمط Saga (أحداث تعويضية) بدلاً من معاملات ACID التقليدية.',
    ],
    anatomy: [
      {
        name: 'API Gateway',
        nameAr: 'بوابة الخدمات',
        description: 'نقطة الدخول الموحدة؛ تدير التوجيه و JWT و Rate Limiting وتخفي الطوبولوجيا الداخلية.',
      },
      {
        name: 'Database per Service',
        nameAr: 'قاعدة بيانات مستقلة لكل خدمة',
        description: 'قاعدة أساسية لمنع الاقتران الخفي: لا تشارك الجداول بين خدمتين أبداً.',
      },
      {
        name: 'Circuit Breaker & Tracing',
        nameAr: 'قاطع الدائرة والتتبع الموزّع',
        description: 'يمنع انهيار السلسلة (Cascading Failure)، ويجمع OpenTelemetry أثر الطلب عبر كل الخدمات.',
      },
    ],
    cameraPreset: [0, 5.8, 11.4],
    nodes: [
      {
        id: 'gateway',
        label: 'API Gateway',
        labelAr: 'بوابة الـ API',
        shape: 'gateway',
        position: [-4.6, 0.5, 0.0],
        color: '#f59e0b',
        role: 'نقطة الدخول الموحدة والأمان',
        responsibilities: ['المصادقة JWT و Rate Limit', 'توجيه الطلبات وحقن Trace-ID'],
      },
      {
        id: 'orders_svc',
        label: 'Orders Service',
        labelAr: 'خدمة الطلبات',
        shape: 'service',
        position: [-0.8, 1.4, -1.6],
        color: '#38bdf8',
        role: 'خدمة مستقلة (Go)',
        responsibilities: ['إدارة دورة حياة الطلب', 'التواصل بـ gRPC مع الدفع والمخزون'],
      },
      {
        id: 'payment_svc',
        label: 'Payment Service',
        labelAr: 'خدمة الدفع',
        shape: 'service',
        position: [2.8, 1.2, 0.4],
        color: '#10b981',
        role: 'خدمة مستقلة (Java/Rust)',
        responsibilities: ['خصم البطاقة مع Idempotency', 'عزل كامل لبيانات الدفع PCI'],
      },
      {
        id: 'inventory_svc',
        label: 'Inventory Service',
        labelAr: 'خدمة المخزون',
        shape: 'service',
        position: [-0.4, -0.9, 1.9],
        color: '#0ea5e9',
        role: 'خدمة مستقلة (Python/Go)',
        responsibilities: ['حجز الكميات وتوسيع مستقل في مواسم التخفيضات'],
      },
      {
        id: 'orders_db',
        label: 'Orders DB',
        labelAr: 'قاعدة الطلبات',
        shape: 'database',
        position: [1.6, 2.0, -3.2],
        color: '#64748b',
        scale: 0.72,
        role: 'قاعدة خاصة بخدمة الطلبات فقط',
        responsibilities: ['PostgreSQL معزولة'],
      },
      {
        id: 'pay_db',
        label: 'Ledger DB',
        labelAr: 'قاعدة الدفع',
        shape: 'database',
        position: [5.4, 0.7, 0.6],
        color: '#10b981',
        scale: 0.72,
        role: 'دفتر قيود خاص بالدفع فقط',
        responsibilities: ['تخزين العمليات المالية المعزولة'],
      },
    ],
    edges: [
      { id: 'e1', from: 'gateway', to: 'orders_svc', label: 'HTTP/2 + Trace-ID', bidirectional: true },
      { id: 'e2', from: 'orders_svc', to: 'inventory_svc', label: 'gRPC Reserve', bidirectional: true },
      { id: 'e3', from: 'orders_svc', to: 'payment_svc', label: 'gRPC Charge', bidirectional: true },
      { id: 'e4', from: 'orders_svc', to: 'orders_db', label: 'Private DB', dashed: true },
      { id: 'e5', from: 'payment_svc', to: 'pay_db', label: 'Private Ledger', dashed: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'تدفق موزع عبر Gateway و gRPC',
        kind: 'happy',
        summary: 'تتبّع الطلب برقم trace-id موحد عبر بوابة API وخدمة الطلبات والمخزون والدفع.',
        steps: [
          {
            id: 's1',
            from: 'gateway',
            to: 'orders_svc',
            title: '1. التحقق بالبوابة وحقن X-Trace-ID',
            description: 'تتحقق API Gateway من توكن JWT وتضيف معرف تتبع موحد (OpenTelemetry) لتتبع الرحلة عبر كل الخدمات.',
            packetLabel: 'POST /orders [trace:9f2a]',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Gateway Routed Req',
              protocol: 'HTTPS -> Internal Mesh',
              sizeBytes: 210,
              latencyMs: 6,
              headers: { 'X-Trace-Id': '9f2a88c1', 'X-User-Id': 'u_901' },
              content: '{ "sku": "LAPTOP_X", "qty": 1, "amount": 1299 }',
            },
          },
          {
            id: 's2',
            from: 'orders_svc',
            to: 'inventory_svc',
            title: '2. حجز المخزون عبر gRPC',
            description: 'تتصل خدمة الطلبات بخدمة المخزون عبر gRPC ثنائي لحجز قطعة واحدة مؤقتاً.',
            packetLabel: 'gRPC: ReserveStock(1)',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'Internal gRPC',
              protocol: 'Service Mesh mTLS',
              sizeBytes: 28,
              latencyMs: 4,
              content: 'Inventory.Reserve({ sku: "LAPTOP_X", qty: 1, ttlSec: 120 })',
            },
          },
          {
            id: 's2b',
            from: 'inventory_svc',
            to: 'orders_svc',
            title: '3. تأكيد حجز القطعة لخدمة الطلبات',
            description: 'تؤكد خدمة المخزون الحجز المؤقت وتعيد رقم الحجز.',
            packetLabel: 'RESERVED (OK)',
            packetVisual: 'binary',
            durationMs: 700,
            payload: {
              format: 'gRPC Response',
              protocol: 'mTLS',
              sizeBytes: 22,
              latencyMs: 2,
              content: '{ reservationId: "res_991", status: "RESERVED" }',
            },
          },
          {
            id: 's3',
            from: 'orders_svc',
            to: 'payment_svc',
            title: '4. تنفيذ الدفع في خدمة معزولة',
            description: 'تتصل خدمة الطلبات بخدمة الدفع مع مفتاح Idempotency لحماية العملية من التكرار.',
            packetLabel: 'gRPC: Charge($1299)',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'Internal gRPC',
              protocol: 'mTLS + Idempotency',
              sizeBytes: 36,
              latencyMs: 14,
              content: 'Payment.Charge({ orderId: 42, amount: 1299, key: "ord_42" })',
            },
          },
          {
            id: 's4',
            from: 'payment_svc',
            to: 'pay_db',
            title: '5. تسجيل القيد في قاعدة الدفع الخاصة',
            description: 'تكتب كل خدمة في قاعدتها المستقلة فقط دون أي مشاركة جداول.',
            packetLabel: 'INSERT ledger (Private)',
            packetVisual: 'state',
            durationMs: 750,
            payload: {
              format: 'Private DB Write',
              protocol: 'Database-per-Service',
              sizeBytes: 118,
              latencyMs: 5,
              content: 'INSERT INTO payment_ledger (order_id, amount, status) VALUES (42, 1299, \'SETTLED\');',
            },
          },
          {
            id: 's5',
            from: 'pay_db',
            to: 'payment_svc',
            title: '6. تأكيد حفظ القيد المالي',
            description: 'تؤكد قاعدة الدفع حفظ القيد وتعيد رقم العملية المالية.',
            packetLabel: 'Ledger Committed',
            packetVisual: 'state',
            durationMs: 700,
            payload: {
              format: 'DB ACK',
              protocol: 'Private Ledger',
              sizeBytes: 64,
              latencyMs: 2,
              content: '{ txId: "pay_8812", status: "SETTLED" }',
            },
          },
          {
            id: 's6',
            from: 'payment_svc',
            to: 'orders_svc',
            title: '7. إخطار خدمة الطلبات بنجاح الدفع',
            description: 'تعيد خدمة الدفع تأكيد السداد عبر gRPC لتعتمد خدمة الطلبات الطلب رسمياً.',
            packetLabel: 'gRPC: PAID ✓',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'gRPC Return',
              protocol: 'Internal Mesh',
              sizeBytes: 28,
              latencyMs: 3,
              content: '{ orderId: 42, paymentStatus: "PAID", txId: "pay_8812" }',
            },
          },
          {
            id: 's7',
            from: 'orders_svc',
            to: 'gateway',
            title: '8. عودة التأكيد النهائي عبر API Gateway ✓',
            description: 'تجمع البوابة الرد النهائي وتعيد 201 Created للمستخدم مع نفس رقم التتبع trace-id!',
            packetLabel: '201 Created [trace:9f2a] ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'HTTP 201 Response',
              protocol: 'Gateway Egress',
              sizeBytes: 162,
              latencyMs: 4,
              headers: { 'X-Trace-Id': '9f2a88c1', Status: '201 Created' },
              content: '{ "orderId": 42, "status": "CONFIRMED", "amount": 1299 }',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'عزل العطل (Circuit Breaker + Saga)',
        kind: 'error',
        summary: 'لو فشلت خدمة الدفع، يفتح قاطع الدائرة وتطلق Orders إجراءً تعويضياً (Saga Compensating Action) لإلغاء حجز المخزون!',
        steps: [
          {
            id: 'e1',
            from: 'orders_svc',
            to: 'payment_svc',
            title: '1. تعطل خدمة الدفع وفتح Circuit Breaker',
            description: 'بعد 5 أخطاء متتالية، يفتح Circuit Breaker الدائرة ويرد بفشل سريع (Fail Fast) لحماية النظام من الانهيار المتسلسل.',
            packetLabel: 'Circuit OPEN (Fail Fast)',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Circuit Breaker Tripped',
              protocol: 'Resilience Pattern',
              sizeBytes: 92,
              latencyMs: 1,
              content: 'CircuitBreaker[payment-svc]: OPEN -> Skipping network call to prevent thread exhaustion',
            },
          },
          {
            id: 'e2',
            from: 'orders_svc',
            to: 'inventory_svc',
            title: '2. حركة Saga تعويضية (Release Stock)',
            description: 'بما أنه لا يوجد SQL ROLLBACK موحد عبر قاعدتين، ترسل Orders أمر تعويض لتحرير المخزون المحجوز.',
            packetLabel: 'Saga: ReleaseStock(1)',
            packetVisual: 'event',
            durationMs: 950,
            payload: {
              format: 'Saga Compensation',
              protocol: 'Eventual Consistency',
              sizeBytes: 84,
              latencyMs: 5,
              content: 'Inventory.ReleaseReservation({ orderId: 42, reason: "PAYMENT_FAILED" })',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'التوسع المستقل (Independent Scaling)',
        kind: 'advanced',
        summary: 'في الجمعة البيضاء، تتضاعف خدمة المخزون إلى 20 نسخة تلقائياً بينما تبقى خدمة الفواتير بنسختين فقط لتوفير التكلفة.',
        steps: [
          {
            id: 'a1',
            from: 'gateway',
            to: 'inventory_svc',
            title: '1. توسع مستقل لخدمة المخزون فقط',
            description: 'يزيد Kubernetes عدد حاويات Inventory وحدها من 2 إلى 20 دون المساس بخدمات الدفع أو المستخدمين.',
            packetLabel: 'Scale Inventory: 2 -> 20 Pods',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'Horizontal Pod Autoscaler',
              protocol: 'Independent Elasticity',
              sizeBytes: 124,
              latencyMs: 3,
              content: 'inventory-svc: 20 replicas (CPU 78%)\npayment-svc: 3 replicas (CPU 22%)\norders-svc: 6 replicas (CPU 41%)',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'circuit_breaker_saga.ts',
        summary: 'تطبيق عملي لنمط Saga التعويضي مع حماية Circuit Breaker بين الخدمات.',
        code: `export async function createOrderSaga(orderId: string, sku: string, amount: number) {
  // الخطوة 1: حجز المخزون في خدمة Inventory
  await inventoryGrpc.reserve({ orderId, sku, qty: 1 });

  try {
    // الخطوة 2: استدعاء خدمة Payment محمياً بقاطع الدائرة
    await paymentCircuitBreaker.exec(() =>
      paymentGrpc.charge({ orderId, amount, idempotencyKey: orderId })
    );
    return { orderId, status: 'CONFIRMED' };
  } catch (err) {
    // خطوة تعويضية (Compensating Transaction) بدلاً من SQL ROLLBACK
    await inventoryGrpc.release({ orderId, sku, qty: 1 });
    return { orderId, status: 'CANCELLED_PAYMENT_FAILED' };
  }
}`,
      },
      {
        lang: 'Go',
        filename: 'otel_middleware.go',
        summary: 'نشر Trace-ID عبر خدمات Go المصغّرة للتتبع الموزع.',
        code: `func TraceInterceptor(ctx context.Context, req any, info *grpc.UnaryServerInfo, handler grpc.UnaryHandler) (any, error) {
    ctx, span := tracer.Start(ctx, info.FullMethod)
    defer span.End()
    return handler(ctx, req)
}`,
      },
    ],
    pros: [
      'استقلالية كاملة للفرق في التطوير والنشر واختيار التقنية الأنسب لكل خدمة.',
      'توسيع دقيق ومستقل للخدمات ذات الضغط العالي فقط، وعزل أعطال الخدمة عن بقية النظام.',
      'تناسب المنظمات الكبيرة التي تدير مئات المطورين وعشرات عمليات النشر اليومية.',
    ],
    cons: [
      'تعقيد تشغيلي هائل: تتبع موزع (Tracing)، شبكة خدمات (Service Mesh)، معاملات Saga، وتأخير شبكي.',
      'اختبار التكامل الشامل والتشخيص أصعب بكثير من Monolith.',
      'التكلفة المالية والهندسية مرتفعة جداً للفرق الصغيرة.',
    ],
    antiPatterns: [
      {
        title: 'Distributed Monolith (مونوليث موزع)',
        detail: 'خدمات منفصلة لكنها تشترك في نفس قاعدة البيانات ولا يمكن نشر إحداها إلا بنشر البقية معاً — تجمع أسوأ ما في العالمين!',
      },
      {
        title: 'سلاسل نداءات متزامنة عميقة (Sync Call Chains)',
        detail: 'A تستدعي B التي تستدعي C التي تستدعي D؛ تعطل D يوقف السلسلة كلها ويضاعف زمن الانتظار.',
      },
    ],
    whenToUse: [
      'مؤسسات كبيرة بعدة فرق مستقلة، ومتطلبات توسع أو عزل أمني مختلفة جذرياً بين أجزاء النظام.',
    ],
    whenToAvoid: [
      'الفرق الصغيرة والمتوسطة (أقل من 20 مطوراً) أو المنتجات التي لم تستقر حدود مجالاتها بعد.',
    ],
    realWorldCompanies: [
      { name: 'Netflix', usage: 'تُشغّل أكثر من 1,000 خدمة مصغّرة مستقلة لبث الفيديو لمئات الملايين.' },
      { name: 'Uber', usage: 'تدير آلاف الخدمات المصغّرة للخرائط والتسعير والمطابقة اللحظية.' },
      { name: 'Amazon', usage: 'قاعدة "Two-Pizza Teams" الشهيرة حيث يمتلك كل فريق صغير خدمته كاملة.' },
    ],
    benchmark: {
      avgLatencyMs: 39,
      payloadBytes: 210,
      roundTrips: 3,
      couplingLabel: 'منخفض تشغيلياً (مع تعقيد شبكي)',
      scalabilityLabel: 'الأعلى للمنظمات والأنظمة العملاقة',
      learningCurve: 'متقدم جداً',
      bestFor: 'الأنظمة الضخمة والفرق الكبيرة المستقلة',
    },
    quizzes: [
      {
        id: 'ms-q1',
        archId: 'microservices',
        question: 'لماذا يُعد "مشاركة نفس قاعدة البيانات بين عدة Microservices" خطأً معمارياً شهيراً (Anti-pattern)؟',
        options: [
          'لأنه يخلق اقتراناً خفياً (Distributed Monolith) يمنع نشر وتطوير الخدمات باستقلالية',
          'لأن قواعد البيانات لا تدعم أكثر من اتصال واحد',
          'لأن gRPC لا يعمل مع SQL',
          'لأنه يقلل سرعة الشبكة فقط',
        ],
        correctIndex: 0,
        explanation: 'أي تعديل في جدول مشترك سيكسر الخدمات الأخرى فوراً، وهو ما يهدم مبدأ الاستقلالية الجوهري في Microservices.',
      },
    ],
  },
  {
    id: 'event-driven',
    name: 'Event-Driven',
    fullName: 'Event-Driven Architecture (EDA)',
    nameAr: 'المعمارية المعتمدة على الأحداث',
    layer: 'system',
    tagline: 'فصل زمني ومكاني كامل عبر Event Broker (Kafka/RabbitMQ) وتدفق غير متزامن عالي التحمل',
    overview:
      'في المعمارية المعتمدة على الأحداث (EDA)، لا تنتظر الخدمة رداً مباشراً من الخدمات الأخرى. بل عندما يحدث أمر مهم (مثل OrderPlaced)، تنشر "حدثاً" ثابتاً إلى وسيط رسائل (Event Broker مثل Apache Kafka أو RabbitMQ). تلتقط كل خدمة مهتمة (الفواتير، الشحن، الإيميلات، التحليلات) الحدث وتعالجه بسرعتها الخاصة.',
    howItWorks: [
      'يُكمل المُنتج (Producer) عمليته وينشر حدثاً بصيغة الماضي (OrderPaid) إلى Topic في Kafka أو Exchange في RabbitMQ.',
      'يُخزّن الوسيط (Broker) الحدث بأمان على القرص ويعيد إشعار استلام فوري للمُنتج دون انتظار المستهلكين.',
      'تقرأ عدة خدمات مستهلكة (Consumer Groups) نفس الحدث بالتوازي (Fan-out) لتحديث المخزون وإرسال البريد وتحديث لوحة التحليلات.',
      'لو تعطلت خدمة البريد لساعتين، تبقى الأحداث محفوظة في الـ Broker وتُعالج تلقائياً فور عودة الخدمة دون ضياع رسالة واحدة!',
    ],
    anatomy: [
      {
        name: 'Producer',
        nameAr: 'منتج الأحداث',
        description: 'يُعلن عما حدث للتو (OrderCreated) دون أن يعرف من سيهتم به أو كم خدمة ستستمع له.',
      },
      {
        name: 'Event Broker / Log',
        nameAr: 'وسيط الأحداث (Kafka/RabbitMQ)',
        description: 'ممتص الصدمات (Buffer) الذي يفصل سرعة المنتج عن سرعة المستهلكين ويحفظ الأحداث لإعادة القراءة (Replay).',
      },
      {
        name: 'Consumers & DLQ',
        nameAr: 'المستهلكون وطابور الرسائل الميتة',
        description: 'يعالجون الأحداث بشكل Idempotent، وتُحوّل الرسائل الفاشلة بعد عدة محاولات إلى Dead Letter Queue (DLQ) للفحص.',
      },
    ],
    cameraPreset: [0, 5.4, 11.2],
    nodes: [
      {
        id: 'producer',
        label: 'Order Producer',
        labelAr: 'منتج الأحداث',
        shape: 'service',
        position: [-4.8, 0.4, 0.0],
        color: '#38bdf8',
        role: 'ناشر الأحداث (OrderPaid)',
        responsibilities: ['حفظ الطلب + Outbox Pattern', 'نشر الحدث وعدم انتظار المستهلكين'],
      },
      {
        id: 'broker',
        label: 'Kafka Event Bus',
        labelAr: 'ناقل الأحداث (Broker)',
        shape: 'broker',
        position: [-0.4, 0.6, 0.0],
        color: '#f59e0b',
        role: 'سجل أحداث دائم ومقسّم (Partitions)',
        responsibilities: ['تخزين الأحداث بترتيب زمني', 'توزيع Fan-out لعدة Consumer Groups'],
      },
      {
        id: 'c_email',
        label: 'Email Consumer',
        labelAr: 'خدمة الإشعارات',
        shape: 'logic',
        position: [4.2, 2.0, -1.6],
        color: '#10b981',
        role: 'مستهلك مستقل #1',
        responsibilities: ['إرسال إيصال الشراء بالإيميل'],
      },
      {
        id: 'c_shipping',
        label: 'Shipping Consumer',
        labelAr: 'خدمة الشحن',
        shape: 'logic',
        position: [4.5, 0.2, 0.2],
        color: '#0ea5e9',
        role: 'مستهلك مستقل #2',
        responsibilities: ['تجهيز بوليصة الشحن بالمستودع'],
      },
      {
        id: 'c_analytics',
        label: 'Analytics / DLQ',
        labelAr: 'التحليلات / DLQ',
        shape: 'database',
        position: [4.2, -1.6, 1.8],
        color: '#6366f1',
        role: 'مستهلك مستقل #3 + DLQ',
        responsibilities: ['تحديث لوحة المبيعات اللحظية واحتجاز الرسائل الفاشلة'],
      },
    ],
    edges: [
      { id: 'e1', from: 'producer', to: 'broker', label: 'Publish: OrderPaid' },
      { id: 'e2', from: 'broker', to: 'c_email', label: 'Sub Group A' },
      { id: 'e3', from: 'broker', to: 'c_shipping', label: 'Sub Group B' },
      { id: 'e4', from: 'broker', to: 'c_analytics', label: 'Sub Group C / DLQ' },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'بث Fan-out لثلاث خدمات بالتوازي',
        kind: 'happy',
        summary: 'حدث واحد OrderPaid ينتشر إلى الإشعارات والشحن والتحليلات بالتوازي دون أن تنتظر خدمة الطلبات أياً منها.',
        steps: [
          {
            id: 's1',
            from: 'producer',
            to: 'broker',
            title: '1. نشر حدث OrderPaid إلى Kafka',
            description: 'تكتب خدمة الطلبات حدث «تم الدفع» على Topic: orders.events.',
            packetLabel: 'Event: OrderPaid #42',
            packetVisual: 'event',
            durationMs: 800,
            payload: {
              format: 'CloudEvents JSON',
              protocol: 'Kafka Topic: orders.events',
              sizeBytes: 178,
              latencyMs: 3,
              headers: { 'ce-type': 'com.store.order.paid.v1', 'partition-key': 'order-42' },
              content: '{\n  "eventId": "evt_8841",\n  "type": "OrderPaid",\n  "occurredAt": "2026-12-21T14:20:00Z",\n  "data": { "orderId": 42, "total": 149.5 }\n}',
            },
          },
          {
            id: 's1b',
            from: 'broker',
            to: 'producer',
            title: '2. تأكيد حفظ الحدث فوراً (ACK خلال 3ms)',
            description: 'يحفظ Kafka الحدث ويرد فوراً للمُنتج ليؤكد طلب المستخدم دون انتظار الإيميل أو الشحن!',
            packetLabel: 'Broker ACK (Offset #9012)',
            packetVisual: 'state',
            durationMs: 700,
            payload: {
              format: 'Kafka Produce ACK',
              protocol: 'acks=all',
              sizeBytes: 48,
              latencyMs: 3,
              content: 'ACK: partition=2, offset=9012 -> Producer responds 202 Accepted immediately!',
            },
          },
          {
            id: 's2',
            from: 'broker',
            to: 'c_email',
            title: '2. استهلاك مستقل في خدمة الإشعارات',
            description: 'تسحب خدمة الإشعارات الحدث وترسل الفاتورة بالبريد الإلكتروني بسرعتها الخاصة.',
            packetLabel: 'Consume -> Send Email',
            packetVisual: 'stream',
            durationMs: 800,
            payload: {
              format: 'Consumer Group: email',
              protocol: 'At-Least-Once Offset Commit',
              sizeBytes: 178,
              latencyMs: 14,
              content: 'EmailWorker consumed offset #9012 -> Sent receipt for Order #42',
            },
          },
          {
            id: 's3',
            from: 'broker',
            to: 'c_shipping',
            title: '3. استهلاك موازٍ في خدمة الشحن',
            description: 'تستلم خدمة الشحن نفس الحدث وتطبع بوليصة الشحن تلقائياً دون تعديل سطر واحد في خدمة الطلبات.',
            packetLabel: 'Consume -> Create Label',
            packetVisual: 'stream',
            durationMs: 800,
            payload: {
              format: 'Consumer Group: shipping',
              protocol: 'Parallel Fan-out',
              sizeBytes: 178,
              latencyMs: 18,
              content: 'ShippingWorker consumed offset #9012 -> Generated DHL label #772',
            },
          },
          {
            id: 's4',
            from: 'broker',
            to: 'c_analytics',
            title: '4. تغذية مستودع التحليلات اللحظية',
            description: 'تحدّث خدمة التحليلات مؤشرات المبيعات الحية مباشرة من نفس تدفق الأحداث.',
            packetLabel: 'Consume -> Metrics +$149.5',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'Stream Analytics',
              protocol: 'Event Log Replayable',
              sizeBytes: 178,
              latencyMs: 9,
              content: 'AnalyticsAggregator: daily_revenue += 149.50 (Partition 2, Offset 9012)',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'رسالة سامة وتوجيهها لـ Dead Letter Queue',
        kind: 'error',
        summary: 'كيف تمنع رسالة تالفة (Poison Pill) من تعطيل الطابور كله عبر Retries ثم نقلها لـ DLQ.',
        steps: [
          {
            id: 'e1',
            from: 'broker',
            to: 'c_email',
            title: '1. فشل متكرر في معالجة حدث تالف (3 محاولات)',
            description: 'بريد العميل غير صالح أو مزود SMTP متوقف، فتفشل المحاولات الثلاث.',
            packetLabel: 'Poison Pill (Retry 3/3 Fail)',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Consumer Failure',
              protocol: 'Backoff Retries Exhausted',
              sizeBytes: 162,
              latencyMs: 1200,
              content: 'Error: SMTP 550 Invalid Recipient after 3 retries (evt_8841)',
            },
          },
          {
            id: 'e2',
            from: 'broker',
            to: 'c_analytics',
            title: '2. عزل الحدث في طابور DLQ واستمرار البقية',
            description: 'يُنقل الحدث الفاشل إلى orders.dlq لفحصه لاحقاً بينما تستمر ملايين الرسائل الأخرى بلا توقف.',
            packetLabel: 'Route -> orders.dlq',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Dead Letter Queue',
              protocol: 'Fault Isolation',
              sizeBytes: 194,
              latencyMs: 4,
              content: 'Moved evt_8841 to topic "orders.dlq" with stacktrace; main consumer unblocked!',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'نمط Transactional Outbox و Idempotency',
        kind: 'advanced',
        summary: 'أهم قاعدتين في الإنتاج مع EDA: ضمان عدم ضياع الحدث (Outbox) ومنع المعالجة المزدوجة (Idempotent Consumer).',
        steps: [
          {
            id: 'a1',
            from: 'producer',
            to: 'broker',
            title: '1. منع ازدواجية الكتابة بـ Outbox Table',
            description: 'يُحفظ الطلب والحدث معاً في جدول outbox بنفس معاملة الـ DB، ثم ينقله Relay إلى Kafka بضمان تام.',
            packetLabel: 'Outbox Relay -> Kafka',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Transactional Outbox',
              protocol: 'Zero Lost Events',
              sizeBytes: 152,
              latencyMs: 5,
              content: '1. DB Tx: INSERT order + INSERT outbox_event\n2. Debezium CDC streams outbox_event -> Kafka',
            },
          },
          {
            id: 'a2',
            from: 'broker',
            to: 'c_shipping',
            title: '2. معالجة متكررة آمنة (Idempotent Consumer)',
            description: 'لأن التسليم At-Least-Once قد يكرر الحدث، يفحص المستهلك جدول processed_events(eventId) قبل التنفيذ.',
            packetLabel: 'Check processed(evt_8841)',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'Deduplication Guard',
              protocol: 'Idempotent Consumer',
              sizeBytes: 118,
              latencyMs: 2,
              content: 'IF EXISTS (SELECT 1 FROM processed_events WHERE id = \'evt_8841\') RETURN SKIP;',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'event_consumer.ts',
        summary: 'مستهلك أحداث Idempotent مع حماية DLQ لمنع معالجة الحدث مرتين.',
        code: `interface OrderPaidEvent {
  eventId: string;
  orderId: number;
  total: number;
}

export async function onOrderPaid(event: OrderPaidEvent) {
  // 1. حماية Idempotency (بسبب ضمان At-Least-Once Delivery)
  const alreadyProcessed = await db.processedEvents.exists(event.eventId);
  if (alreadyProcessed) return;

  try {
    await shippingProvider.createLabel(event.orderId);
    await db.processedEvents.markDone(event.eventId);
  } catch (err) {
    // 2. إرسال للـ Dead Letter Queue بعد استنفاد المحاولات
    await broker.publish('orders.dlq', { event, reason: String(err) });
  }
}`,
      },
      {
        lang: 'Python',
        filename: 'kafka_producer.py',
        summary: 'نشر حدث OrderPaid على Kafka مع Partition Key لضمان ترتيب أحداث نفس الطلب.',
        code: `import json
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers="kafka:9092",
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
)

event = {"eventId": "evt_8841", "type": "OrderPaid", "orderId": 42, "total": 149.5}
# استخدام orderId كمفتاح تقسيم يضمن الحفاظ على الترتيب الزمني لنفس الطلب
producer.send("orders.events", key=b"order-42", value=event)
producer.flush()`,
      },
    ],
    pros: [
      'فك ارتباط تام (Loose Coupling): إضافة خدمة جديدة (مثل الولاء/النقاط) لا يتطلب تعديل سطر واحد في خدمة الطلبات.',
      'امتصاص طفرات الضغط الهائلة (Traffic Spikes) بدون إسقاط الخدمات الخلفية الأبطأ.',
      'إمكانية إعادة تشغيل الأحداث التاريخية (Event Replay) لإعادة بناء قواعد البيانات أو تدريب نماذج الذكاء الاصطناعي.',
    ],
    cons: [
      'التناسق النهائي (Eventual Consistency): النتيجة ليست فورية في نفس الميلي ثانية وقد تربك المستخدم إن لم تُصمم الواجهة لها.',
      'صعوبة تتبع التدفق الكامل عبر عشرات الأحداث المتسلسلة (Event Spaghetti) بدون أدوات مراقبة قوية.',
      'حتمية التعامل مع الرسائل المكررة أو غير المرتبة و DLQ.',
    ],
    antiPatterns: [
      {
        title: 'Dual Write Problem (الكتابة المزدوجة غير الذرية)',
        detail: 'حفظ السجل في DB ثم استدعاء kafka.publish() منفصلاً: لو انقطع الخادم بينهما، يضيع الحدث للأبد! استخدم Outbox Pattern.',
      },
      {
        title: 'استخدام الأحداث كأوامر متزامنة مقنّعة',
        detail: 'نشر حدث ثم انتظار رد عليه عبر طابور آخر يعقّد النظام بلا داعٍ؛ استخدم gRPC/REST لما يحتاج رداً فورياً.',
      },
    ],
    whenToUse: [
      'أنظمة التجارة الإلكترونية، البنوك، الإشعارات، خطوط البيانات الضخمة (Data Pipelines)، ومعالجة العمليات غير المتزامنة.',
    ],
    whenToAvoid: [
      'عمليات بسيطة تتطلب نتيجة فورية وحتمية في نفس اللحظة (مثل تسجيل الدخول أو التحقق من كلمة المرور).',
    ],
    realWorldCompanies: [
      { name: 'LinkedIn', usage: 'ابتكرت Apache Kafka وتعالج تريليونات الأحداث يومياً عبر بنية Event-Driven.' },
      { name: 'Uber', usage: 'تعتمد Kafka لمزامنة أحداث الرحلات والمدفوعات ومكافحة الاحتيال لحظياً.' },
      { name: 'Stripe', usage: 'تبني نظام Webhooks والمدفوعات غير المتزامنة فوق بنية أحداث موثوقة.' },
    ],
    benchmark: {
      avgLatencyMs: 12,
      payloadBytes: 178,
      roundTrips: 1,
      couplingLabel: 'الأدنى في الأنظمة الموزعة (فصل زمني)',
      scalabilityLabel: 'هائل — يتحمل ملايين الأحداث/ثانية',
      learningCurve: 'متقدم',
      bestFor: 'العمليات غير المتزامنة، الإشعارات، وتحمل طفرات الضغط الضخمة',
    },
    quizzes: [
      {
        id: 'eda-q1',
        archId: 'event-driven',
        question: 'ما هو الغرض من Dead Letter Queue (DLQ) في المعمارية المعتمدة على الأحداث؟',
        options: [
          'عزل الأحداث التي فشلت معالجتها بعد عدة محاولات لمنع تعطيل بقية الرسائل وإتاحة فحصها لاحقاً',
          'تسريع إرسال رسائل البريد الإلكتروني',
          'ضغط حجم قاعدة البيانات تلقائياً',
          'حذف كل الأحداث الأقدم من دقيقة واحدة',
        ],
        correctIndex: 0,
        explanation: 'الـ DLQ يحمي المستهلك من التوقف عند رسالة تالفة (Poison Pill) ويحفظها للتشخيص وإعادة المعالجة.',
      },
    ],
  },
  {
    id: 'serverless',
    name: 'Serverless',
    fullName: 'Serverless / FaaS & Edge Functions',
    nameAr: 'المعمارية بدون خوادم (الدوال السحابية)',
    layer: 'system',
    tagline: 'اكتب الدوال فقط، توسّع تلقائي من 0 إلى الآلاف، وادفع مقابل أجزاء الثانية الفعلية',
    overview:
      'لا تعني Serverless عدم وجود خوادم حقيقية، بل أنك كمطور لا تدير أنظمة تشغيل أو خوادم تعمل 24/7. ترفع دوالاً صغيرة محددة الغرض (Functions-as-a-Service مثل AWS Lambda و Cloudflare Workers و Google Cloud Run Functions)، وتستيقظ الدالة تلقائياً عند حدوث Trigger (طلب HTTP، رفع صورة، حدث طابور) وتتوسع لحظياً ثم تنخفض لصفر عند السكون.',
    howItWorks: [
      'يصل مُحفّز (Trigger) مثل طلب HTTP أو رفع ملف إلى سحابة التخزين (S3/R2) أو رسالة طابور.',
      'تتحقق المنصة السحابية إن كانت هناك نسخة دافئة (Warm Instance) جاهزة؛ وإن لم توجد تنشئ حاوية/Isolate جديدة (Cold Start).',
      'تنفذ الدالة مهمتها (مثل ضغط صورة أو معالجة Webhook) في أجزاء من الثانية وتخزن النتيجة في قاعدة بيانات Serverless أو Storage.',
      'عند انتهاء العمل وسكون الطلبات، تتوقف الدوال وتعود التكلفة إلى صفر (Scale-to-Zero).',
    ],
    anatomy: [
      {
        name: 'Event Triggers',
        nameAr: 'المُحفّزات السحابية',
        description: 'HTTP Gateway، رفع ملف في Object Storage، مهام مجدولة Cron، أو رسائل Queue.',
      },
      {
        name: 'Ephemeral Compute (FaaS)',
        nameAr: 'حساب لحظي عديم الحالة',
        description: 'دوال سريعة stateless تتوسع تلقائياً من 0 إلى آلاف النسخ المتوازية في ثوانٍ.',
      },
      {
        name: 'Cold Start vs Warm',
        nameAr: 'البداية الباردة والدافئة',
        description: 'الطلب الأول بعد السكون يدفع تكلفة تهيئة البيئة (Cold Start: ~150ms في Lambda أو ~5ms في V8 Isolates).',
      },
    ],
    cameraPreset: [0, 5.2, 10.8],
    nodes: [
      {
        id: 'trigger',
        label: 'HTTP / Upload Trigger',
        labelAr: 'مُحفّز الطلبات',
        shape: 'gateway',
        position: [-4.7, 0.4, 0.0],
        color: '#f59e0b',
        role: 'نقطة إطلاق الدوال السحابية',
        responsibilities: ['التقاط HTTP أو رفع S3/R2', 'توزيع كل طلب على نسخة دالة مستقلة'],
      },
      {
        id: 'fn_1',
        label: 'Function #1 (Warm)',
        labelAr: 'دالة نشطة #1',
        shape: 'function',
        position: [0.0, 1.8, -1.2],
        color: '#10b981',
        role: 'نسخة دافئة فورية',
        responsibilities: ['تنفيذ فوري في 12ms بدون Cold Start'],
      },
      {
        id: 'fn_2',
        label: 'Function #2 (Auto-Scale)',
        labelAr: 'دالة توسع تلقائي #2',
        shape: 'function',
        position: [0.0, -0.4, 1.5],
        color: '#38bdf8',
        role: 'نسخة جديدة عند زيادة الحمل',
        responsibilities: ['استيعاب طفرة الطلبات ثم العودة لصفر'],
      },
      {
        id: 'managed_db',
        label: 'Serverless DB / Storage',
        labelAr: 'تخزين مُدار سحابياً',
        shape: 'database',
        position: [4.6, 0.3, 0.0],
        color: '#0ea5e9',
        role: 'Firestore / DynamoDB / R2',
        responsibilities: ['حفظ الحالة الدائمة لأن الدوال نفسها عديمة الحالة'],
      },
    ],
    edges: [
      { id: 'e1', from: 'trigger', to: 'fn_1', label: 'Invoke (Warm)' },
      { id: 'e2', from: 'trigger', to: 'fn_2', label: 'Auto-Spawn (Burst)', dashed: true },
      { id: 'e3', from: 'fn_1', to: 'managed_db', label: 'Persist State', bidirectional: true },
      { id: 'e4', from: 'fn_2', to: 'managed_db', label: 'Persist State', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'تنفيذ دالة دافئة (Warm Execution)',
        kind: 'happy',
        summary: 'استجابة فورية بدالة جاهزة مع الدفع مقابل 14 ميلي ثانية فقط من وقت المعالج.',
        steps: [
          {
            id: 's1',
            from: 'trigger',
            to: 'fn_1',
            title: '1. إطلاق الدالة عند وصول طلب HTTP / Webhook',
            description: 'توجّه البوابة السحابية الطلب إلى نسخة دافئة جاهزة (Warm Instance) فوراً.',
            packetLabel: 'Invoke fn_resize (Warm)',
            packetVisual: 'event',
            durationMs: 800,
            payload: {
              format: 'Serverless Trigger',
              protocol: 'HTTP -> FaaS Runtime',
              sizeBytes: 134,
              latencyMs: 6,
              content: '{ "event": "OBJECT_UPLOADED", "bucket": "uploads", "key": "avatar_901.png" }',
            },
          },
          {
            id: 's2',
            from: 'fn_1',
            to: 'managed_db',
            title: '2. المعالجة والحفظ في التخزين المُدار',
            description: 'تعالج الدالة الصورة وتكتب النسخة المصغرة في Storage/DB المُدار سحابياً.',
            packetLabel: 'Save Thumbnail (14ms)',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'Managed Storage Write',
              protocol: 'Pay-Per-Use Execution',
              sizeBytes: 112,
              latencyMs: 10,
              content: 'PUT r2://thumbnails/avatar_901_sm.webp (18KB)',
            },
          },
          {
            id: 's3',
            from: 'managed_db',
            to: 'fn_1',
            title: '3. تأكيد الحفظ وإرجاع رابط الصورة',
            description: 'يعيد التخزين المُدار الرابط العام للصورة المصغرة إلى الدالة.',
            packetLabel: 'URL Ready',
            packetVisual: 'state',
            durationMs: 750,
            payload: {
              format: 'Storage ACK',
              protocol: 'Managed Storage',
              sizeBytes: 84,
              latencyMs: 2,
              content: '{ url: "https://cdn.app.io/avatar_901_sm.webp" }',
            },
          },
          {
            id: 's4',
            from: 'fn_1',
            to: 'trigger',
            title: '4. إرجاع النتيجة والعودة للسكون ($0) ✓',
            description: 'تعود استجابة 200 OK للمستخدم، ثم تتوقف الدالة فوراً وتصبح التكلفة صفراً!',
            packetLabel: '200 OK · Billed 14ms ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Serverless Response',
              protocol: 'Scale-to-Zero Complete',
              sizeBytes: 116,
              latencyMs: 2,
              content: 'Billed Duration: 14ms | Cost: $0.0000002\nResponse: { "thumbnail": "https://cdn.app.io/avatar_901_sm.webp" }',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'تأخير البداية الباردة (Cold Start) واستنزاف DB',
        kind: 'error',
        summary: 'أشهر تحديين في Serverless: تأخير Cold Start عند أول طلب، وفتح 500 اتصال SQL متزامن عند طفرة مفاجئة!',
        steps: [
          {
            id: 'e1',
            from: 'trigger',
            to: 'fn_2',
            title: '1. Cold Start (تهيئة حاوية جديدة من الصفر)',
            description: 'أول طلب بعد السكون ينتظر تحميل Runtime وملفات الكود (قد يستغرق 200ms–1200ms في بعض البيئات).',
            packetLabel: 'COLD START (+480ms)',
            packetVisual: 'error',
            durationMs: 1050,
            isError: true,
            payload: {
              format: 'Cold Start Latency',
              protocol: 'Container Init',
              sizeBytes: 98,
              latencyMs: 480,
              content: 'Init Duration: 480ms (Download Bundle + Boot Runtime + Connect DB)',
            },
          },
          {
            id: 'e2',
            from: 'fn_2',
            to: 'managed_db',
            title: '2. خطر استنزاف اتصالات قاعدة البيانات',
            description: 'لو توسعت الدوال إلى 500 نسخة معاً واتصلت بـ PostgreSQL تقليدي، ستنهار القاعدة! الحل: Connection Pooler / HTTP DB.',
            packetLabel: '500 Conns -> Use Pooler!',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Connection Exhaustion',
              protocol: 'Mitigation: PgBouncer / Proxy',
              sizeBytes: 120,
              latencyMs: 45,
              content: 'FATAL: sorry, too many clients already (max_connections=100)\n✅ Fix: Use RDS Proxy / PgBouncer / Serverless HTTP DB.',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'التوسع الانفجاري التلقائي (0 -> 1,000)',
        kind: 'advanced',
        summary: 'عند حملة إعلانية مفاجئة، تتضاعف الدوال لحظياً بالتوازي دون إعداد خادم واحد ثم تعود لصفر ليلاً.',
        steps: [
          {
            id: 'a1',
            from: 'trigger',
            to: 'fn_1',
            title: '1. موجة طلبات مفاجئة (1,000 طلب متزامن)',
            description: 'توزع المنصة السحابية الطلبات تلقائياً على نسخ متوازية من الدوال على حافة الشبكة (Edge).',
            packetLabel: 'Burst: 0 -> 1,000 Invocations',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Auto-Scaling Burst',
              protocol: 'Edge V8 Isolates',
              sizeBytes: 136,
              latencyMs: 11,
              content: 'Active Instances: 1,000 concurrent executions\nProvisioning Effort: 0 Ops | Scale-to-Zero at idle',
            },
          },
          {
            id: 'a2',
            from: 'fn_2',
            to: 'managed_db',
            title: '2. حفظ متوازٍ وعودة فورية للسكون ($0)',
            description: 'بمجرد انتهاء الحملة، تتلاشى التكلفة فوراً دون دفع إيجار خوادم خاملة.',
            packetLabel: 'Scale Back to 0 ($0 idle)',
            packetVisual: 'binary',
            durationMs: 850,
            payload: {
              format: 'Scale-to-Zero',
              protocol: 'Elastic Economics',
              sizeBytes: 94,
              latencyMs: 8,
              content: 'Traffic dropped to 0 -> Active instances: 0 -> Running cost: $0.00/hr',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'worker_edge_fn.ts',
        summary: 'دالة Serverless سريعة على حافة الشبكة (Cloudflare Workers / Edge Runtime) بدون Cold Start تقريباً.',
        code: `export interface Env {
  ORDERS_KV: KVNamespace;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const orderId = url.searchParams.get('id');
    if (!orderId) return new Response('Missing id', { status: 400 });

    const cached = await env.ORDERS_KV.get(\`order:\${orderId}\`);
    return Response.json(
      cached ? JSON.parse(cached) : { error: 'Not found' },
      { status: cached ? 200 : 404 }
    );
  },
};`,
      },
      {
        lang: 'Python',
        filename: 'lambda_handler.py',
        summary: 'دالة AWS Lambda / Cloud Function تعالج حدث رفع ملف تلقائياً.',
        code: `import json

def handler(event, context):
    # يتم تهيئة الاتصالات خارج handler لإعادة استخدامها في Warm Starts
    record = event["Records"][0]
    bucket = record["s3"]["bucket"]["name"]
    key = record["s3"]["object"]["key"]

    thumbnail_url = create_thumbnail(bucket, key)
    return {
        "statusCode": 200,
        "body": json.dumps({"thumbnail": thumbnail_url}),
    }`,
      },
    ],
    pros: [
      'صفر إدارة للخوادم والتحديثات الأمنية (Zero Server Ops) وسرعة نشر فائقة.',
      'توسع تلقائي فوري من صفر إلى آلاف الطلبات مع دفع مقابل الاستخدام الفعلي فقط (Pay-per-use).',
      'تكلفة شبه صفرية للمشاريع ذات الزيارات المتقطعة أو المهام الخلفية (Webhooks, Cron, Image Processing).',
    ],
    cons: [
      'زمن البداية الباردة (Cold Start) قد يؤثر على الطلبات الحساسة للزمن إن لم تُستخدم Edge Isolates أو Provisioned Concurrency.',
      'قيود على مدة التنفيذ القصوى (مثلاً 15 دقيقة) وصعوبة المهام الطويلة والاتصالات الدائمة (WebSockets).',
      'قد تصبح أغلى من الخوادم التقليدية عند الحمل العالي المستمر 24/7، بالإضافة لخطر الارتباط بمزود السحابة (Vendor Lock-in).',
    ],
    antiPatterns: [
      {
        title: 'إنشاء اتصال قاعدة بيانات داخل الدالة في كل استدعاء',
        detail: 'يستنزف اتصالات الـ DB ويزيد زمن الاستجابة؛ أنشئ العميل خارج الدالة أو استخدم Connection Pooler.',
      },
      {
        title: 'تشغيل Serverless لحمل ثابت مرتفع 24/7',
        detail: 'في الأحمال الثقيلة المستمرة، تكون الحاويات أو الخوادم المخصصة أرخص بكثير وأكثر استقراراً.',
      },
    ],
    whenToUse: [
      'واجهات Webhooks، معالجة الملفات والصور عند الرفع، مهام Cron، وتطبيقات الويب ذات الزيارات المتذبذبة.',
      'تشغيل منطق سريع قريب جغرافياً من المستخدم عبر Edge Functions.',
    ],
    whenToAvoid: [
      'عمليات حوسبة طويلة جداً، تدريب نماذج ثقيلة، أو أنظمة ذات حمل ضخم ثابت على مدار الساعة.',
    ],
    realWorldCompanies: [
      { name: 'Cloudflare', usage: 'توفر Cloudflare Workers المعتمدة على V8 Isolates بزمن تشغيل شبه صفري حول العالم.' },
      { name: 'Coca-Cola & iRobot', usage: 'انتقلت أجزاء كبيرة من منصات إنترنت الأشياء والتسويق لـ AWS Lambda لتقليل التكاليف.' },
      { name: 'Vercel / Netlify', usage: 'بنتا تجربة نشر الويب الحديثة بالكامل فوق Serverless & Edge Functions.' },
    ],
    benchmark: {
      avgLatencyMs: 20,
      payloadBytes: 134,
      roundTrips: 1,
      couplingLabel: 'دوال مستقلة عديمة الحالة',
      scalabilityLabel: 'توسع لحظي تلقائي (0 -> الآلاف)',
      learningCurve: 'سهل إلى متوسط',
      bestFor: 'الأحمال المتذبذبة، Webhooks، معالجة الملفات، و Edge APIs',
    },
    quizzes: [
      {
        id: 'sl-q1',
        archId: 'serverless',
        question: 'ما المقصود بمصطلح "Cold Start" (البداية الباردة) في معمارية Serverless؟',
        options: [
          'التأخير الزمني الإضافي عند تشغيل نسخة دالة جديدة من الصفر بعد فترة سكون لتهيئة بيئة التشغيل',
          'انخفاض درجة حرارة مركز البيانات',
          'فشل اتصال SSL مع المتصفح',
          'حذف قاعدة البيانات تلقائياً عند السكون',
        ],
        correctIndex: 0,
        explanation: 'عند غياب نسخة دافئة (Warm)، تحتاج السحابة لتحميل بيئة التشغيل وتهيئة الكود لأول طلب، وهو ما يسبب Cold Start.',
      },
    ],
  },
]
