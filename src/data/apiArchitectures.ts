import type { ArchitectureDef } from './types'

export const apiArchitectures: ArchitectureDef[] = [
  {
    id: 'rpc',
    name: 'RPC',
    fullName: 'Remote Procedure Call',
    nameAr: 'استدعاء الإجراءات عن بُعد',
    layer: 'api',
    tagline: 'استدعِ دالة على سيرفر بعيد وكأنها دالة محلية عبر Stub و Marshaling',
    overview:
      'الـ RPC ليس بروتوكولاً واحداً محدداً، بل هو نموذج معماري (Paradigm) يتيح للبرنامج استدعاء دالة موجودة على جهاز آخر عبر الشبكة بنفس بساطة استدعاء دالة محلية. تتولى طبقة الـ Stub عملية التغليف (Marshaling/Serialization) والإرسال وفك التغليف بشفافية تامة.',
    howItWorks: [
      'يستدعي كود العميل دالة محلية ظاهرياً مثل calc.multiply(12, 8) عبر Client Stub.',
      'يقوم Client Stub بتحويل اسم الدالة والمعاملات إلى رسالة قابلة للنقل عبر الشبكة (Marshaling).',
      'تنتقل الحزمة عبر الشبكة (TCP/HTTP) إلى Server Skeleton (Server Stub) الذي يفك تغليفها (Unmarshaling).',
      'ينفذ الخادم الدالة الحقيقية، ثم يغلّف النتيجة (96) ويعيدها عبر الشبكة لتعود كقيمة إرجاع طبيعية للعميل.',
    ],
    anatomy: [
      {
        name: 'Client Stub',
        nameAr: 'وكيل العميل (Proxy)',
        description: 'يخدع كود العميل فيظهر كدالة محلية، لكنه خلف الكواليس يحوّل المعاملات إلى بايتات ويرسلها عبر الشبكة.',
      },
      {
        name: 'Marshaling / Wire',
        nameAr: 'التسلسل والنقل الشبكي',
        description: 'عملية تحويل كائنات الذاكرة إلى صيغة نقل (JSON, XML, Binary Protobuf) وإرسالها عبر TCP/HTTP.',
      },
      {
        name: 'Server Skeleton',
        nameAr: 'مستقبل الخادم',
        description: 'يفك تغليف الرسالة، يطابق اسم الدالة المطلوبة، يستدعي التنفيذ الحقيقي، ويعيد النتيجة.',
      },
    ],
    cameraPreset: [0, 4.9, 11.0],
    nodes: [
      {
        id: 'client_app',
        label: 'Client Code',
        labelAr: 'كود العميل',
        shape: 'client',
        position: [-5.0, 0.2, 0.4],
        color: '#38bdf8',
        role: 'مُستدعي الدالة',
        responsibilities: ['استدعاء calc.multiply(12, 8)', 'استلام النتيجة وكأنها محلية'],
      },
      {
        id: 'client_stub',
        label: 'Client Stub',
        labelAr: 'وكيل التغليف',
        shape: 'gateway',
        position: [-2.1, 0.9, 0.0],
        color: '#f59e0b',
        role: 'طبقة الـ Marshaling',
        responsibilities: ['تشفير/تغليف اسم الدالة والمعاملات', 'إدارة اتصال الشبكة والمهلة الزمنية'],
      },
      {
        id: 'server_stub',
        label: 'Server Skeleton',
        labelAr: 'مستقبل الخادم',
        shape: 'gateway',
        position: [2.1, 0.9, 0.0],
        color: '#f59e0b',
        role: 'طبقة الـ Unmarshaling',
        responsibilities: ['فك التغليف والتحقق من الأنواع', 'توجيه الاستدعاء للدالة الفعلية'],
      },
      {
        id: 'server_proc',
        label: 'Remote Procedure',
        labelAr: 'الدالة البعيدة',
        shape: 'service',
        position: [5.0, 0.2, -0.4],
        color: '#10b981',
        role: 'التنفيذ الفعلي على الخادم',
        responsibilities: ['تشغيل المنطق الحقيقي', 'إرجاع القيمة أو الخطأ'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client_app', to: 'client_stub', label: 'Local Call', bidirectional: true },
      { id: 'e2', from: 'client_stub', to: 'server_stub', label: 'Network Wire (Marshaled)', bidirectional: true, curveHeight: 1.0 },
      { id: 'e3', from: 'server_stub', to: 'server_proc', label: 'Invoke Procedure', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'رحلة استدعاء RPC كاملة',
        kind: 'happy',
        summary: 'شاهد كيف يتحول استدعاء دالة عادي إلى رسالة شبكية ثم يعود كقيمة برمجية.',
        steps: [
          {
            id: 's1',
            from: 'client_app',
            to: 'client_stub',
            title: '1. استدعاء دالة ظاهرياً محلية',
            description: 'يكتب المطور: const total = await billing.calculateTax(250, "SA").',
            packetLabel: 'calculateTax(250, "SA")',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'Function Call',
              protocol: 'Client Stub Proxy',
              sizeBytes: 42,
              latencyMs: 0.1,
              content: 'billingStub.calculateTax(250, "SA")',
            },
          },
          {
            id: 's2',
            from: 'client_stub',
            to: 'server_stub',
            title: '2. تغليف (Marshaling) والإرسال الشبكي',
            description: 'يحوّل Client Stub الطلب إلى رسالة RPC متسلسلة ويرسلها عبر TCP/HTTP.',
            packetLabel: 'RPC Frame (114B)',
            packetVisual: 'json',
            durationMs: 1000,
            payload: {
              format: 'Marshaled RPC Call',
              protocol: 'RPC over TCP/HTTP',
              sizeBytes: 114,
              latencyMs: 18,
              headers: { Transport: 'TCP Keep-Alive', Serialization: 'Envelope v1' },
              content: 'CALL_ID: 0x04A2\nPROCEDURE: "Billing.calculateTax"\nARGS: [250, "SA"]',
            },
          },
          {
            id: 's3',
            from: 'server_stub',
            to: 'server_proc',
            title: '3. فك التغليف وتنفيذ الدالة الحقيقية',
            description: 'يفك Server Skeleton الرسالة ويستدعي الدالة الفعلية على السيرفر.',
            packetLabel: 'Invoke calculateTax()',
            packetVisual: 'state',
            durationMs: 800,
            payload: {
              format: 'Server Execution',
              protocol: 'Unmarshaled Call',
              sizeBytes: 56,
              latencyMs: 1.5,
              content: 'BillingService.calculateTax(250, "SA") => { tax: 37.5, total: 287.5 }',
            },
          },
          {
            id: 's3b',
            from: 'server_proc',
            to: 'server_stub',
            title: '4. تسليم نتيجة الحساب لمستقبل الخادم',
            description: 'تعيد الدالة البعيدة القيمة { total: 287.5 } ليعيد Server Skeleton تغليفها للنقل.',
            packetLabel: 'Return 287.5 to Skeleton',
            packetVisual: 'state',
            durationMs: 750,
            payload: {
              format: 'Local Return Value',
              protocol: 'Prepare Marshal',
              sizeBytes: 48,
              latencyMs: 0.4,
              content: '{ "tax": 37.5, "total": 287.5 }',
            },
          },
          {
            id: 's4',
            from: 'server_stub',
            to: 'client_stub',
            title: '5. إرجاع النتيجة المغلّفة عبر الشبكة',
            description: 'تعود القيمة المحسوبة عبر الشبكة إلى وكيل العميل (Client Stub).',
            packetLabel: 'RPC RESP { total: 287.5 }',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'RPC Return',
              protocol: 'RPC Response',
              sizeBytes: 78,
              latencyMs: 16,
              content: 'CALL_ID: 0x04A2\nSTATUS: OK\nRETURN: { "tax": 37.5, "total": 287.5 }',
            },
          },
          {
            id: 's5',
            from: 'client_stub',
            to: 'client_app',
            title: '6. فك التغليف وتسليم النتيجة لكودك ✓',
            description: 'يفك Client Stub الرد ويسلمه للمتغير المحلي total = 287.5 وكأنه حُسب داخل جهازك!',
            packetLabel: 'total = 287.5 ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Resolved Promise',
              protocol: 'Transparent Return',
              sizeBytes: 32,
              latencyMs: 0.2,
              content: 'const total = 287.5; // Returned cleanly to caller!',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'مغالطة الشفافية: فشل جزئي بالشبكة',
        kind: 'error',
        summary: 'أخطر ما في RPC: قد تبدو كدالة محلية، لكن الشبكة قد تنقطع بعد تنفيذ العملية وقبل وصول الرد!',
        steps: [
          {
            id: 'e1',
            from: 'client_stub',
            to: 'server_stub',
            title: '1. إرسال أمر خصم مالي chargeCard(100)',
            description: 'يرسل العميل طلب خصم مالي ويصل فعلاً للخادم.',
            packetLabel: 'chargeCard(100)',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'RPC Call',
              protocol: 'Non-Idempotent Call',
              sizeBytes: 96,
              latencyMs: 20,
              content: 'PROCEDURE: "Payment.chargeCard"\nARGS: { amount: 100 } // No idempotency key!',
            },
          },
          {
            id: 'e2',
            from: 'server_stub',
            to: 'client_stub',
            title: '2. انقطاع الشبكة أثناء عودة الرد (Partial Failure)',
            description: 'الخادم خصم المبلغ فعلاً، لكن الرد ضاع في الشبكة! يظن العميل أنها فشلت ويعيد المحاولة فيُخصم مرتين.',
            packetLabel: 'PACKET LOST -> TIMEOUT',
            packetVisual: 'error',
            durationMs: 1050,
            isError: true,
            payload: {
              format: 'Network Timeout',
              protocol: 'Distributed Systems Hazard',
              sizeBytes: 0,
              latencyMs: 5000,
              content: '⚠️ TimeoutError: Unknown state! Did chargeCard(100) succeed?\n✅ Solution: Always pass idempotencyKey + bounded retries.',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'تطور RPC الحديث: tRPC / gRPC / JSON-RPC',
        kind: 'advanced',
        summary: 'كيف تفرع مفهوم RPC العام اليوم إلى تطبيقات عملية متخصصة لكل حالة استخدام.',
        steps: [
          {
            id: 'a1',
            from: 'client_app',
            to: 'client_stub',
            title: '1. أمان الأنواع الكامل (End-to-End Type Safety)',
            description: 'في تطبيقات RPC الحديثة مثل gRPC و tRPC، يكتشف المترجم أي خطأ في أسماء الحقول قبل التشغيل.',
            packetLabel: 'Typed Contract Check',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'Compile-Time Contract',
              protocol: 'tRPC / gRPC / JSON-RPC',
              sizeBytes: 64,
              latencyMs: 0,
              content: '// TypeScript / Protobuf guarantees contract alignment\nawait trpc.order.create.mutate({ sku: "A1", qty: 2 });',
            },
          },
          {
            id: 'a2',
            from: 'client_stub',
            to: 'server_proc',
            title: '2. تنفيذ مباشر بأوامر واضحة (Action-Oriented)',
            description: 'بدلاً من حشر الأفعال في روابط REST غريبة، تسمي الإجراء كما هو: cancelSubscription أو rebootNode.',
            packetLabel: 'RPC: rebootNode("eu-1")',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'Action-Oriented API',
              protocol: 'RPC Paradigm',
              sizeBytes: 84,
              latencyMs: 14,
              content: 'POST /rpc/Nodes.Reboot\n{ "nodeId": "eu-1", "graceful": true }',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'rpc_client_stub.ts',
        summary: 'توضيح كيفية عمل Client Stub في RPC من الصفر.',
        code: `// Client Stub بسيط يخفي تفاصيل الشبكة والـ Marshaling
function createRpcProxy<T extends Record<string, (...args: any[]) => any>>(endpoint: string): T {
  return new Proxy({} as T, {
    get(_, methodName: string) {
      return async (...params: unknown[]) => {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ method: methodName, params }),
        });
        const data = await res.json();
        if (data.error) throw new Error(data.error.message);
        return data.result;
      };
    },
  });
}

// الاستخدام يبدو وكأنه دالة محلية تماماً:
const billing = createRpcProxy<{ calculateTax(amount: number, country: string): Promise<number> }>('/rpc');
const tax = await billing.calculateTax(250, 'SA');`,
      },
      {
        lang: 'Go',
        filename: 'net_rpc_server.go',
        summary: 'مثال من مكتبة Go القياسية net/rpc.',
        code: `package main

type TaxArgs struct {
    Amount  float64
    Country string
}

type BillingService struct{}

func (b *BillingService) CalculateTax(args *TaxArgs, reply *float64) error {
    rate := 0.15
    *reply = args.Amount * rate
    return nil
}`,
      },
    ],
    pros: [
      'طبيعية ومباشرة جداً للعمليات المعتمدة على الأفعال والأوامر (Actions) مثل sendEmail أو verifyOtp.',
      'تُقلل الكود المكرر بفضل توليد الـ Stubs أوتوماتيكياً مع أمان الأنواع (Type Safety).',
      'أساس لتقنيات حديثة فائقة الكفاءة مثل gRPC و JSON-RPC و tRPC.',
    ],
    cons: [
      'تخفي حقيقة الشبكة (Latency و Partial Failures) مما قد يغري المطور بإرسال مئات النداءات داخل حلقة for.',
      'أقل ملاءمة للاستفادة التلقائية من التخزين المؤقت HTTP Caching مقارنة بـ REST GET.',
    ],
    antiPatterns: [
      {
        title: 'Chatty RPC inside Loops (النداءات الثرثارة)',
        detail: 'استدعاء userStub.getProfile(id) داخل حلقة 100 مرة ظناً أنها دالة محلية سريعة يدمّر الأداء.',
      },
      {
        title: 'إهمال Idempotency Keys',
        detail: 'إعادة محاولة نداء RPC مالي بدون مفتاح فريد تؤدي لتكرار الخصم عند انقطاع الرد.',
      },
    ],
    whenToUse: [
      'التواصل بين الخدمات الداخلية والأوامر الصريحة (Command-driven APIs).',
      'بناء واجهات داخلية Type-safe (مثل tRPC في TypeScript أو gRPC بين Microservices).',
    ],
    whenToAvoid: [
      'واجهات برمجية عامة (Public APIs) للمطورين الخارجيين تعتمد على RESTful Resources و HTTP Caching.',
    ],
    realWorldCompanies: [
      { name: 'Slack', usage: 'واجهة Slack Web API مبنية بأسلوب RPC صريح مثل chat.postMessage و users.info.' },
      { name: 'Google / Meta', usage: 'تعتمدان داخلياً على أنظمة RPC عالية الأداء (Stubby/gRPC و Thrift) لمليارات الطلبات في الثانية.' },
    ],
    benchmark: {
      avgLatencyMs: 35,
      payloadBytes: 114,
      roundTrips: 1,
      couplingLabel: 'متوسط — يعتمد على عقد الإجراءات',
      scalabilityLabel: 'ممتاز للخدمات الداخلية',
      learningCurve: 'سهل إلى متوسط',
      bestFor: 'العمليات الإجرائية والأوامر والتواصل الداخلي',
    },
    quizzes: [
      {
        id: 'rpc-q1',
        archId: 'rpc',
        question: 'ما هو دور Client Stub في معمارية RPC؟',
        options: [
          'تغليف اسم الدالة والمعاملات (Marshaling) وإرسالها عبر الشبكة ثم فك تغليف الرد للعميل',
          'تخزين جداول SQL على جهاز المستخدم',
          'توليد شاشات HTML للمتصفح',
          'إلغاء الحاجة لوجود بروتوكول TCP/IP',
        ],
        correctIndex: 0,
        explanation: 'يقوم Client Stub بتمثيل الدالة البعيدة محلياً ويتولى Marshaling/Unmarshaling وتواصل الشبكة.',
      },
    ],
  },
  {
    id: 'json-rpc',
    name: 'JSON-RPC',
    fullName: 'JSON-RPC 2.0 (jRPC)',
    nameAr: 'استدعاء الإجراءات عبر JSON',
    layer: 'api',
    tagline: 'بروتوكول RPC خفيف، مستقل عن وسيلة النقل، يدعم Batch Requests و Notifications',
    overview:
      'JSON-RPC 2.0 (ويُشار إليه أحياناً اختصاراً بـ jRPC) هو معيار مفتوح فائق البساطة لتنفيذ RPC باستخدام رسائل JSON قياسية. يتميز بأنه مستقل تماماً عن وسيلة النقل (يعمل فوق HTTP أو WebSockets أو TCP أو حتى stdin/stdout!)، وهو العمود الفقري لعقد البلوكشين ومحررات الكود (LSP) وبروتوكول MCP للذكاء الاصطناعي.',
    howItWorks: [
      'يُرسل العميل كائن JSON يحوي 4 حقول قياسية: jsonrpc: "2.0" و method و params و id فريد.',
      'يمكن إرسال رسالة بدون id وتسمى Notification (إشعار أحادي الاتجاه لا ينتظر رداً من الخادم).',
      'يمكن تجميع عدة استدعاءات في مصفوفة JSON واحدة (Batch Request) وإرسالها في رحلة شبكية واحدة!',
      'يرد الخادم بكائن JSON يحمل نفس الـ id مع حقل result عند النجاح أو error قياسي عند الفشل.',
    ],
    anatomy: [
      {
        name: 'Envelope ("2.0")',
        nameAr: 'الغلاف القياسي',
        description: 'بنية ثابتة شديدة الوضوح: jsonrpc, method, params, id — سهلة الفحص والتصحيح بالعين المجردة.',
      },
      {
        name: 'Transport Agnostic',
        nameAr: 'استقلال عن النقل',
        description: 'لا يعتمد على روابط URL أو أفعال HTTP؛ نفس الرسالة تعمل فوق HTTP POST أو WebSocket أو stdio.',
      },
      {
        name: 'Batch & Notifications',
        nameAr: 'التجميع والإشعارات',
        description: 'يدعم إرسال 10 أوامر في مصفوفة واحدة (Batch) أو إشعارات بلا رد (بدون id) لتقليل زمن الانتظار.',
      },
    ],
    cameraPreset: [0, 4.9, 10.6],
    nodes: [
      {
        id: 'client',
        label: 'JSON-RPC Client',
        labelAr: 'عميل jRPC',
        shape: 'client',
        position: [-4.6, 0.2, 0.5],
        color: '#38bdf8',
        role: 'مُنشئ طلبات JSON-RPC 2.0',
        responsibilities: ['توليد معرفات id فريدة', 'تغليف الطلبات الفردية أو Batch'],
      },
      {
        id: 'transport',
        label: 'HTTP / WS / stdio',
        labelAr: 'ناقل مستقل',
        shape: 'gateway',
        position: [-1.1, 1.0, 0.0],
        color: '#f59e0b',
        role: 'طبقة النقل (Transport Agnostic)',
        responsibilities: ['نقل JSON عبر نقطة نهاية واحدة (/rpc) أو قناة ثنائية'],
      },
      {
        id: 'dispatcher',
        label: 'Method Dispatcher',
        labelAr: 'موزّع الدوال',
        shape: 'logic',
        position: [2.0, 0.9, -0.3],
        color: '#0ea5e9',
        role: 'محلل jsonrpc 2.0 وموجّه الدوال',
        responsibilities: ['التحقق من jsonrpc:"2.0"', 'توجيه method إلى الدالة المطابقة', 'معالجة مصفوفات Batch'],
      },
      {
        id: 'handlers',
        label: 'RPC Handlers',
        labelAr: 'دوال الخادم',
        shape: 'service',
        position: [4.9, 0.0, -0.5],
        color: '#10b981',
        role: 'مجموعة الدوال المسجلة',
        responsibilities: ['تنفيذ eth_getBalance / tools/call / subtract', 'إرجاع result أو error code قياسي'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'transport', label: 'JSON 2.0 Frame', bidirectional: true },
      { id: 'e2', from: 'transport', to: 'dispatcher', label: 'Single Endpoint / Stream', bidirectional: true },
      { id: 'e3', from: 'dispatcher', to: 'handlers', label: 'Dispatch Method', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'طلب JSON-RPC 2.0 قياسي',
        kind: 'happy',
        summary: 'استدعاء دالة eth_getBalance أو getUserProfile بنقطة نهاية واحدة وغلاف JSON-RPC 2.0 قياسي.',
        steps: [
          {
            id: 's1',
            from: 'client',
            to: 'transport',
            title: '1. تغليف الطلب بصيغة JSON-RPC 2.0',
            description: 'يبني العميل كائن JSON يحتوي على jsonrpc, method, params, id.',
            packetLabel: 'method: "getOrder", id: 7',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'JSON-RPC 2.0 Request',
              protocol: 'POST /rpc (HTTP/1.1)',
              sizeBytes: 112,
              latencyMs: 14,
              headers: { 'Content-Type': 'application/json', Endpoint: 'POST /rpc' },
              content: '{\n  "jsonrpc": "2.0",\n  "method": "orders.getById",\n  "params": { "orderId": 42 },\n  "id": 7\n}',
              comparison: [
                { label: 'gRPC (Protobuf)', bytes: 24, color: '#10b981' },
                { label: 'JSON-RPC 2.0', bytes: 112, color: '#f59e0b' },
                { label: 'REST + Headers', bytes: 245, color: '#38bdf8' },
              ],
            },
          },
          {
            id: 's2',
            from: 'transport',
            to: 'dispatcher',
            title: '2. تحليل الغلاف وتوجيه اسم الدالة',
            description: 'يقرأ الموزّع حقل "method": "orders.getById" ويطابقه مع جدول الدوال المسجلة.',
            packetLabel: 'Route -> orders.getById',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'Dispatcher Lookup',
              protocol: 'Method Registry',
              sizeBytes: 68,
              latencyMs: 0.4,
              content: 'registry.get("orders.getById")(params={ orderId: 42 })',
            },
          },
          {
            id: 's3',
            from: 'dispatcher',
            to: 'handlers',
            title: '3. تنفيذ الدالة وبناء النتيجة',
            description: 'تنفذ الدالة orders.getById(42) وتجهّز كائن البيانات المطلوب.',
            packetLabel: 'Execute orders.getById',
            packetVisual: 'state',
            durationMs: 800,
            payload: {
              format: 'Handler Call',
              protocol: 'In-Process',
              sizeBytes: 96,
              latencyMs: 5,
              content: 'orders.getById({ orderId: 42 })',
            },
          },
          {
            id: 's3b',
            from: 'handlers',
            to: 'dispatcher',
            title: '4. تسليم النتيجة للموزّع لإرفاق رقم id: 7',
            description: 'تعيد الدالة النتيجة للموزّع فيغلّفها في غلاف JSON-RPC 2.0 بنفس id: 7.',
            packetLabel: 'Wrap { result, id: 7 }',
            packetVisual: 'json',
            durationMs: 750,
            payload: {
              format: 'JSON-RPC Wrap',
              protocol: 'Spec 2.0 Envelope',
              sizeBytes: 128,
              latencyMs: 1,
              content: '{\n  "jsonrpc": "2.0",\n  "result": { "id": 42, "status": "SHIPPED", "total": 149.5 },\n  "id": 7\n}',
            },
          },
          {
            id: 's3c',
            from: 'dispatcher',
            to: 'transport',
            title: '5. تمرير الرد عبر الناقل (HTTP / WS)',
            description: 'يرسل الموزّع كائن الرد للناقل لإرجاعه عبر نفس القناة.',
            packetLabel: 'Send via Transport',
            packetVisual: 'json',
            durationMs: 750,
            payload: {
              format: 'Transport Frame',
              protocol: 'HTTP 200 / WS Frame',
              sizeBytes: 138,
              latencyMs: 6,
              content: 'HTTP/1.1 200 OK -> JSON-RPC 2.0 payload (138B)',
            },
          },
          {
            id: 's4',
            from: 'transport',
            to: 'client',
            title: '6. وصول الرد للعميل ومطابقة id: 7 ✓',
            description: 'يطابق العميل id: 7 مع الطلب المعلّق وتكتمل العملية بنجاح!',
            packetLabel: '200 OK { result, id: 7 } ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'JSON-RPC 2.0 Response',
              protocol: 'HTTP 200 OK',
              sizeBytes: 138,
              latencyMs: 8,
              content: '{\n  "jsonrpc": "2.0",\n  "result": { "id": 42, "status": "SHIPPED", "total": 149.5 },\n  "id": 7\n}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'كود خطأ قياسي (-32601 / -32602)',
        kind: 'error',
        summary: 'في JSON-RPC 2.0، حتى لو كان HTTP Status هو 200، تُبلّغ الأخطاء بأكواد رقمية قياسية داخل حقل error.',
        steps: [
          {
            id: 'e1',
            from: 'client',
            to: 'dispatcher',
            title: '1. طلب دالة غير موجودة',
            description: 'يرسل العميل استدعاء لدالة "orders.deleteAll" غير المسجلة بالخادم.',
            packetLabel: 'method: "orders.deleteAll"',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'JSON-RPC Request',
              protocol: 'POST /rpc',
              sizeBytes: 94,
              latencyMs: 12,
              content: '{\n  "jsonrpc": "2.0",\n  "method": "orders.deleteAll",\n  "id": 8\n}',
            },
          },
          {
            id: 'e2',
            from: 'dispatcher',
            to: 'client',
            title: '2. إرجاع خطأ قياسي -32601 Method Not Found',
            description: 'تحدد مواصفة JSON-RPC 2.0 أكواداً محجوزة (-32700 Parse Error، -32601 Method Not Found، -32602 Invalid Params).',
            packetLabel: 'error: -32601 (id: 8)',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'JSON-RPC Error Object',
              protocol: 'Spec 2.0 Standard Codes',
              sizeBytes: 124,
              latencyMs: 10,
              content: '{\n  "jsonrpc": "2.0",\n  "error": {\n    "code": -32601,\n    "message": "Method not found"\n  },\n  "id": 8\n}',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'تجميع الطلبات (Batch) + إشعار بلا رد',
        kind: 'advanced',
        summary: 'إرسال 3 طلبات معاً في مصفوفة JSON واحدة (أحدها Notification بدون id) في جولة شبكية واحدة!',
        steps: [
          {
            id: 'a1',
            from: 'client',
            to: 'dispatcher',
            title: '1. إرسال Batch Array (3 عمليات بجولة واحدة)',
            description: 'مصفوفة تحوي طلبين بـ id=1,2 وإشعار telemetry.log بدون id لا ينتظر رداً.',
            packetLabel: 'BATCH [3 calls, 1 RTT]',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'JSON-RPC Batch Request',
              protocol: '1 Round-Trip Only',
              sizeBytes: 248,
              latencyMs: 15,
              content: '[\n  { "jsonrpc": "2.0", "method": "user.get", "params": [1], "id": 1 },\n  { "jsonrpc": "2.0", "method": "orders.list", "params": [1], "id": 2 },\n  { "jsonrpc": "2.0", "method": "audit.log", "params": ["viewed"] }\n]',
            },
          },
          {
            id: 'a2',
            from: 'handlers',
            to: 'client',
            title: '2. عودة مصفوفة النتائج (ردان فقط)',
            description: 'يرجع الخادم مصفوفة بردود id=1 و id=2 فقط، ويتجاهل إرجاع رد للإشعار بدون id.',
            packetLabel: 'BATCH RESP [2 results]',
            packetVisual: 'json',
            durationMs: 950,
            payload: {
              format: 'JSON-RPC Batch Response',
              protocol: 'Spec 2.0 Batch',
              sizeBytes: 196,
              latencyMs: 15,
              content: '[\n  { "jsonrpc": "2.0", "result": { "name": "أحمد" }, "id": 1 },\n  { "jsonrpc": "2.0", "result": [42, 43], "id": 2 }\n]',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'json_rpc_server.ts',
        summary: 'خادم JSON-RPC 2.0 كامل يدعم الطلبات المفردة، الـ Batch، والـ Notifications.',
        code: `type RpcReq = { jsonrpc: '2.0'; method: string; params?: any; id?: string | number };

const methods: Record<string, (params: any) => Promise<any>> = {
  'orders.getById': async ({ orderId }) => ({ id: orderId, status: 'SHIPPED', total: 149.5 }),
  'audit.log': async ([event]) => { console.log('Audit:', event); },
};

async function handleSingle(req: RpcReq) {
  const fn = methods[req.method];
  if (!fn) {
    return req.id !== undefined
      ? { jsonrpc: '2.0', error: { code: -32601, message: 'Method not found' }, id: req.id }
      : null; // Notification: لا يُعاد رد
  }
  const result = await fn(req.params);
  return req.id !== undefined ? { jsonrpc: '2.0', result, id: req.id } : null;
}

export async function handleJsonRpc(payload: RpcReq | RpcReq[]) {
  if (Array.isArray(payload)) {
    const responses = (await Promise.all(payload.map(handleSingle))).filter(Boolean);
    return responses.length ? responses : null;
  }
  return handleSingle(payload);
}`,
      },
      {
        lang: 'Python',
        filename: 'json_rpc_client.py',
        summary: 'استدعاء عقدة Ethereum أو خادم MCP باستخدام JSON-RPC 2.0.',
        code: `import requests

payload = {
    "jsonrpc": "2.0",
    "method": "eth_getBalance",
    "params": ["0x742d35Cc6634C0532925a3b844Bc454e4438f44e", "latest"],
    "id": 1,
}

resp = requests.post("https://rpc.example.org", json=payload, timeout=5)
data = resp.json()
if "error" in data:
    raise RuntimeError(f"RPC Error {data['error']['code']}: {data['error']['message']}")
print("Balance (hex):", data["result"])`,
      },
    ],
    pros: [
      'مواصفة بسيطة جداً (تُقرأ في 10 دقائق) وسهلة القراءة والتنقيح لأنها JSON نصي.',
      'مستقلة تماماً عن وسيلة النقل: تعمل على HTTP أو WebSockets أو TCP أو stdio.',
      'دعم أصيل لتجميع الطلبات (Batching) والإشعارات غير المتزامنة (Notifications).',
    ],
    cons: [
      'أبطأ وأكبر حجماً من gRPC الثنائي (Protobuf) في النقل عالي التردد.',
      'لا توجد Schema إلزامية مدمجة بالبروتوكول (تحتاج إضافة OpenRPC أو Zod للتحقق).',
      'صعوبة الاستفادة من HTTP Caching أو تحليلات السجلات المعتمدة على روابط URL لأن كل شيء يمر عبر POST /rpc.',
    ],
    antiPatterns: [
      {
        title: 'استخدام أكواد HTTP خاطئة مع أخطاء JSON-RPC',
        detail: 'خلط قواعد REST مع JSON-RPC يربك المكتبات القياسية التي تتوقع قراءة كود الخطأ من جسم JSON.',
      },
      {
        title: 'تجاهل التحقق من params',
        detail: 'تمرير المعاملات مباشرة للمنطق بدون التحقق من الأنواع يعرّض الخادم لأخطاء -32602 غير المعالجة.',
      },
    ],
    whenToUse: [
      'عقد البلوكشين و Web3 (Ethereum, Solana, Bitcoin Core).',
      'بروتوكولات أدوات المطورين والذكاء الاصطناعي (LSP في VS Code و Model Context Protocol - MCP).',
      'الأنظمة التي تحتاج RPC خفيف يعمل فوق WebSockets أو stdio بدون تعقيد Protobuf.',
    ],
    whenToAvoid: [
      'تواصل Microservices فائق السرعة بملايين الحزم/ثانية (استخدم gRPC) أو Public APIs تعتمد على HTTP Cache (استخدم REST).',
    ],
    realWorldCompanies: [
      { name: 'Ethereum & Solana', usage: 'جميع المحافظ والتطبيقات اللامركزية تتحدث مع العقد عبر JSON-RPC 2.0.' },
      { name: 'VS Code (LSP)', usage: 'بروتوكول Language Server Protocol مبني بالكامل فوق JSON-RPC 2.0.' },
      { name: 'Anthropic / MCP', usage: 'بروتوكول Model Context Protocol لربط أدوات الذكاء الاصطناعي يعتمد JSON-RPC 2.0.' },
    ],
    benchmark: {
      avgLatencyMs: 28,
      payloadBytes: 112,
      roundTrips: 1,
      couplingLabel: 'منخفض — مستقل عن النقل',
      scalabilityLabel: 'جيد جداً مع دعم Batching',
      learningCurve: 'سهل جداً',
      bestFor: 'البلوكشين، بروتوكولات الأدوات (LSP/MCP)، و RPC عبر WebSockets',
    },
    quizzes: [
      {
        id: 'jrpc-q1',
        archId: 'json-rpc',
        question: 'ماذا يعني إرسال رسالة JSON-RPC 2.0 بدون حقل "id"؟',
        options: [
          'تُعامل كـ Notification (إشعار أحادي الاتجاه) ولا يجب على الخادم إرسال أي رد لها',
          'يرفض الخادم الرسالة بخطأ فوري -32600',
          'يقوم الخادم بتخمين رقم id عشوائي والرد به',
          'يتحول البروتوكول تلقائياً إلى REST GET',
        ],
        correctIndex: 0,
        explanation: 'غياب حقل id في JSON-RPC 2.0 يحدد رسمياً أن الرسالة Notification لا ينتظر العميل رداً عليها.',
      },
    ],
  },
  {
    id: 'grpc',
    name: 'gRPC',
    fullName: 'Google Remote Procedure Call',
    nameAr: 'استدعاء الإجراءات فائق السرعة من Google',
    layer: 'api',
    tagline: 'ثنائي مضغوط بـ Protobuf + يعمل فوق HTTP/2 + بث ثنائي الاتجاه (Streaming)',
    overview:
      'طورته Google وأصبح المعيار الذهبي للتواصل الداخلي بين الخدمات المصغّرة (Microservices). بدلاً من إرسال JSON نصي متكرر عبر HTTP/1.1، يفرض gRPC عقداً صارماً في ملف .proto ويُشفّر الرسائل إلى بايتات مضغوطة (Protocol Buffers) تُنقل فوق قناة HTTP/2 واحدة متزامنة (Multiplexed) مع دعم 4 أنماط للبث المباشر.',
    howItWorks: [
      'يُكتب عقد الخدمة والرسائل في ملف .proto واحد (Single Source of Truth) بأرقام حقول (1, 2, 3) بدلاً من أسماء نصية.',
      'تولّد أداة protoc كود العميل (Stub) وكود الخادم تلقائياً بأي لغة (Go, TypeScript, Python, Rust, Java).',
      'يُحوّل العميل البيانات إلى بايتات Protobuf مضغوطة (أصغر بـ 3 إلى 10 مرات من JSON) ويرسلها داخل إطار HTTP/2 DATA.',
      'يمكن فتح قناة بث مستمر (Server / Client / Bidirectional Streaming) فوق نفس اتصال TCP دون فتح اتصالات جديدة.',
    ],
    anatomy: [
      {
        name: '.proto Contract',
        nameAr: 'عقد Protobuf الصارم',
        description: 'يعرّف الدوال والأنواع بأرقام حقول ثابتة (Field Tags) مما يحقق سرعة التشفير والتوافق الرجعي.',
      },
      {
        name: 'Binary Wire (Protobuf)',
        nameAr: 'التشفير الثنائي المضغوط',
        description: 'لا تُرسل أسماء الحقول ("orderId") أبداً عبر الشبكة، بل أرقامها ونوعها الثنائي فقط (Tag-Length-Value).',
      },
      {
        name: 'HTTP/2 Multiplexing',
        nameAr: 'تعدد المسارات فوق HTTP/2',
        description: 'إرسال مئات الطلبات والردود بالتوازي على اتصال TCP واحد مع ضغط Headers بتقنية HPACK.',
      },
    ],
    cameraPreset: [0, 4.8, 10.8],
    nodes: [
      {
        id: 'proto_stub',
        label: 'gRPC Client Stub',
        labelAr: 'عميل مولّد (.proto)',
        shape: 'client',
        position: [-4.8, 0.2, 0.4],
        color: '#38bdf8',
        role: 'عميل Type-Safe مولّد آلياً',
        responsibilities: ['تحويل الكائن إلى بايتات Protobuf', 'إرسال الطلب مع Deadline محدد'],
      },
      {
        id: 'http2_pipe',
        label: 'HTTP/2 Multiplexer',
        labelAr: 'قناة HTTP/2 الثنائية',
        shape: 'ring',
        position: [-0.8, 0.8, 0.0],
        color: '#10b981',
        ringRadius: 1.2,
        role: 'قناة ثنائية متزامنة متعددة التدفقات',
        responsibilities: ['ضغط Headers بـ HPACK', 'حمل عشرات الـ Streams على اتصال TCP واحد'],
      },
      {
        id: 'grpc_server',
        label: 'gRPC Server',
        labelAr: 'خادم gRPC',
        shape: 'service',
        position: [2.8, 0.6, -0.3],
        color: '#0ea5e9',
        role: 'مستقبل الإطارات وفك Protobuf',
        responsibilities: ['فك التشفير في ميكروثوانٍ', 'إدارة Interceptors والمصادقة'],
      },
      {
        id: 'backend_db',
        label: 'Order Engine',
        labelAr: 'محرك الطلبات',
        shape: 'database',
        position: [5.3, -0.3, -0.5],
        color: '#f59e0b',
        role: 'البيانات والمنطق الداخلي',
        responsibilities: ['معالجة الطلب وإرجاع نتيجة أو تدفق أحداث'],
      },
    ],
    edges: [
      { id: 'e1', from: 'proto_stub', to: 'http2_pipe', label: 'Protobuf Binary', bidirectional: true },
      { id: 'e2', from: 'http2_pipe', to: 'grpc_server', label: 'HTTP/2 Frames', bidirectional: true },
      { id: 'e3', from: 'grpc_server', to: 'backend_db', label: 'Execute', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'طلب Unary ثنائي (Protobuf vs JSON)',
        kind: 'happy',
        summary: 'قارن حجم الحزمة الحقيقي: 24 بايت فقط بـ Protobuf مقابل 138 بايت في JSON لنفس الطلب!',
        steps: [
          {
            id: 's1',
            from: 'proto_stub',
            to: 'http2_pipe',
            title: '1. تشفير الطلب إلى 24 بايت ثنائي (Protobuf)',
            description: 'بدلاً من إرسال النص "orderId": 42، يرسل Protobuf الرقم التعريفي للحقل (08) وقيمته Varint (2A).',
            packetLabel: '0x08 2A ... (24B)',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'Protobuf Binary + HTTP/2',
              protocol: 'gRPC Unary (HPACK)',
              sizeBytes: 24,
              latencyMs: 3.2,
              headers: { ':path': '/orders.OrderService/GetOrder', 'content-type': 'application/grpc', 'grpc-timeout': '500m' },
              content: '// Logical Schema (order.proto)\nGetOrderRequest {\n  order_id (tag #1) = 42\n  include_items (tag #2) = true\n}',
              binaryHex: '00 00 00 00 04 08 2A 10 01  // Length-Prefixed Protobuf Frame!',
              comparison: [
                { label: 'gRPC (Protobuf)', bytes: 24, color: '#10b981' },
                { label: 'JSON-RPC 2.0', bytes: 112, color: '#f59e0b' },
                { label: 'REST JSON + HTTP/1.1', bytes: 245, color: '#38bdf8' },
              ],
            },
          },
          {
            id: 's2',
            from: 'http2_pipe',
            to: 'grpc_server',
            title: '2. عبور فوري عبر قناة HTTP/2 Multiplexed',
            description: 'تنتقل الإطارات الثنائية بدون انتظار فتح اتصال TCP جديد وبدون حجب للطلبات المجاورة.',
            packetLabel: 'HTTP/2 Stream #13',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'HTTP/2 DATA Frame',
              protocol: 'Stream ID: 13',
              sizeBytes: 24,
              latencyMs: 1.8,
              binaryHex: '00 00 09 00 01 00 00 00 0D 00 00 00 00 04 08 2A 10 01',
              content: 'Frame Type: DATA | Flags: END_STREAM | Stream: 13 | Length: 9 bytes',
            },
          },
          {
            id: 's3',
            from: 'grpc_server',
            to: 'backend_db',
            title: '3. فك التشفير وتنفيذ الخدمة',
            description: 'يفك الخادم البايتات في ميكروثوانٍ بدون تحليل نصوص JSON ويستعلم عن الطلب.',
            packetLabel: 'GetOrder(42)',
            packetVisual: 'state',
            durationMs: 750,
            payload: {
              format: 'Go/Rust Struct',
              protocol: 'Zero-Copy Decode',
              sizeBytes: 38,
              latencyMs: 2.1,
              content: 'OrderRepo.Find(42)',
            },
          },
          {
            id: 's3b',
            from: 'backend_db',
            to: 'grpc_server',
            title: '4. عودة السجل وتشفيره إلى 32 بايت Protobuf',
            description: 'تعيد قاعدة البيانات الطلب ويضغطه خادم gRPC ثنائياً بحجم 32 بايت فقط.',
            packetLabel: 'Encode Protobuf (32B)',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'Protobuf Marshal',
              protocol: 'Zero-Allocation Encode',
              sizeBytes: 32,
              latencyMs: 0.4,
              binaryHex: '08 2A 10 02 18 E6 74',
              content: 'OrderResponse{ Id: 42, Status: SHIPPED(2), TotalCents: 14950 }',
            },
          },
          {
            id: 's3c',
            from: 'grpc_server',
            to: 'http2_pipe',
            title: '5. إرسال الرد عبر Stream #13 في HTTP/2',
            description: 'يُرسل إطار الرد الثنائي + Trailer grpc-status: 0 عبر نفس قناة HTTP/2.',
            packetLabel: 'HTTP/2 Resp Stream #13',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'HTTP/2 DATA + TRAILERS',
              protocol: 'gRPC Status OK (0)',
              sizeBytes: 32,
              latencyMs: 1.5,
              headers: { 'grpc-status': '0 (OK)', 'content-type': 'application/grpc' },
              binaryHex: '08 2A 10 02 18 E6 74  // 7 bytes payload + framing!',
              content: 'Stream #13 END_STREAM | grpc-status: 0',
            },
          },
          {
            id: 's4',
            from: 'http2_pipe',
            to: 'proto_stub',
            title: '6. وصول الرد الثنائي للعميل وفك التشفير ✓',
            description: 'يستلم عميل gRPC الرد بحجم 32 بايت فقط وبسرعة فائقة!',
            packetLabel: 'grpc-status: 0 (32B) ✓',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'Protobuf Response',
              protocol: 'gRPC Status OK (0)',
              sizeBytes: 32,
              latencyMs: 1.5,
              headers: { 'grpc-status': '0 (OK)', 'content-type': 'application/grpc' },
              binaryHex: '08 2A 10 02 18 E6 74  // 7 bytes payload + framing!',
              content: 'OrderResponse {\n  id = 42\n  status = SHIPPED (enum 2)\n  total_cents = 14950\n}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'تجاوز المهلة (DEADLINE_EXCEEDED)',
        kind: 'error',
        summary: 'ميزة هندسية حاسمة في gRPC: تمرير Deadline متسلسل يمنع العمل الضائع عبر الخدمات.',
        steps: [
          {
            id: 'e1',
            from: 'proto_stub',
            to: 'grpc_server',
            title: '1. طلب بميزانية زمنية 100ms فقط',
            description: 'يرسل العميل هيدر grpc-timeout: 100m لإخبار كل الخدمات بالحد الأقصى المسموح.',
            packetLabel: 'timeout: 100ms',
            packetVisual: 'binary',
            durationMs: 850,
            payload: {
              format: 'Deadline Propagation',
              protocol: 'HTTP/2 Header',
              sizeBytes: 28,
              latencyMs: 4,
              headers: { 'grpc-timeout': '100m' },
              content: 'ctx, cancel := context.WithTimeout(ctx, 100*time.Millisecond)',
            },
          },
          {
            id: 'e2',
            from: 'grpc_server',
            to: 'proto_stub',
            title: '2. إلغاء فوري وإرجاع DEADLINE_EXCEEDED (4)',
            description: 'عند تجاوز 100ms، يرسل HTTP/2 إطار RST_STREAM فيتوقف الخادم وقاعدة البيانات فوراً عن إهدار المعالج!',
            packetLabel: 'grpc-status: 4 (DEADLINE)',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'gRPC Status Code 4',
              protocol: 'HTTP/2 RST_STREAM',
              sizeBytes: 36,
              latencyMs: 100,
              headers: { 'grpc-status': '4', 'grpc-message': 'context deadline exceeded' },
              content: 'StatusCode.DEADLINE_EXCEEDED (4): Server cancelled downstream DB query automatically.',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'بث ثنائي الاتجاه (Bidirectional Streaming)',
        kind: 'advanced',
        summary: 'إرسال واستقبال تيار مستمر من الحزم الثنائية بالتزامن في الاتجاهين على Stream واحد!',
        steps: [
          {
            id: 'a1',
            from: 'proto_stub',
            to: 'grpc_server',
            title: '1. فتح تيار TrackOrderStream',
            description: 'يرسل العميل إحداثيات GPS مستمرة بينما يبث الخادم تحديثات المسار والزمن المتوقع بالتوازي.',
            packetLabel: 'BiDi Stream: GPS #1..#N',
            packetVisual: 'stream',
            durationMs: 850,
            payload: {
              format: 'Bidirectional Stream',
              protocol: 'HTTP/2 Full-Duplex',
              sizeBytes: 18,
              latencyMs: 2.1,
              binaryHex: '0D 52 B8 1E 41 15 CD CC 2C 42',
              content: 'rpc TrackDelivery(stream DriverPing) returns (stream EtaUpdate);',
            },
          },
          {
            id: 'a2',
            from: 'grpc_server',
            to: 'proto_stub',
            title: '2. تدفق ردود مستمر مع التحكم بالتدفق (Flow Control)',
            description: 'يضبط HTTP/2 سرعة التدفق تلقائياً (Backpressure) حتى لا يُغرق الخادم العميل الأبطأ.',
            packetLabel: 'Stream ETA: 4 min -> 3 min',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Stream Frame + Flow Control',
              protocol: 'HTTP/2 WINDOW_UPDATE',
              sizeBytes: 22,
              latencyMs: 2.4,
              content: 'Chunk #1: { etaSec: 240 }\nChunk #2: { etaSec: 180 }\nChunk #3: { etaSec: 120 }',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'Protobuf',
        filename: 'order.proto',
        summary: 'ملف العقد (.proto) الذي يولّد منه كود العميل والخادم بأي لغة برمجة.',
        code: `syntax = "proto3";
package orders.v1;

service OrderService {
  // 1. Unary RPC
  rpc GetOrder (GetOrderRequest) returns (OrderResponse);
  // 2. Bidirectional Streaming RPC
  rpc TrackDelivery (stream DriverPing) returns (stream EtaUpdate);
}

message GetOrderRequest {
  int64 order_id = 1;
  bool include_items = 2;
}

message OrderResponse {
  int64 id = 1;
  string status = 2;
  int64 total_cents = 3;
}`,
      },
      {
        lang: 'Go',
        filename: 'order_server.go',
        summary: 'تنفيذ خادم gRPC سريع في Go مع احترام context.Deadline.',
        code: `func (s *orderServer) GetOrder(ctx context.Context, req *pb.GetOrderRequest) (*pb.OrderResponse, error) {
    if ctx.Err() == context.DeadlineExceeded {
        return nil, status.Error(codes.DeadlineExceeded, "انتهت المهلة")
    }
    order, err := s.repo.Find(ctx, req.GetOrderId())
    if err != nil {
        return nil, status.Error(codes.NotFound, "الطلب غير موجود")
    }
    return &pb.OrderResponse{
        Id:         order.ID,
        Status:     order.Status,
        TotalCents: order.TotalCents,
    }, nil
}`,
      },
      {
        lang: 'Python',
        filename: 'grpc_client.py',
        summary: 'عميل gRPC في بايثون يتصل بخادم Go بشفافية تامة عبر نفس ملف .proto.',
        code: `import grpc
import order_pb2, order_pb2_grpc

with grpc.insecure_channel("orders.internal:50051") as channel:
    stub = order_pb2_grpc.OrderServiceStub(channel)
    response = stub.GetOrder(
        order_pb2.GetOrderRequest(order_id=42, include_items=True),
        timeout=0.5,  # Deadline = 500ms
    )
    print(f"Order #{response.id}: {response.status} ({response.total_cents} cents)")`,
      },
    ],
    pros: [
      'أداء استثنائي: أسرع بـ 5–10x وأصغر حجماً بـ 3–10x من REST+JSON بفضل Protobuf و HTTP/2.',
      'عقد صارم متعدد اللغات (Polyglot): خادم Go يتحدث مع عميل Python و Rust و Java بلا أخطاء صياغة.',
      'دعم أصيل للبث المباشر (Streaming) وتمرير المهل الزمنية (Deadlines) والإلغاء التلقائي.',
    ],
    cons: [
      'المتصفحات لا تدعم gRPC مباشرة بالكامل (تحتاج وسيط gRPC-Web أو Envoy Proxy).',
      'الحزم ثنائية غير مقروءة بالعين المجردة (تحتاج أدوات مثل grpcurl أو Postman gRPC).',
      'منحنى تعلم وإعداد أدوات بناء (protoc / buf) أعلى من REST.',
    ],
    antiPatterns: [
      {
        title: 'إعادة استخدام أرقام الحقول (Field Tags) المحذوفة في .proto',
        detail: 'تغيير رقم حقل قديم أو إعادة استخدامه يفسد فك التشفير للعملاء القدامى؛ استخدم reserved دائماً.',
      },
      {
        title: 'فتح Channel جديد لكل طلب',
        detail: 'إعادة إنشاء gRPC Channel لكل نداء يدمر ميزة HTTP/2 Multiplexing؛ أعد استخدام نفس القناة.',
      },
    ],
    whenToUse: [
      'التواصل الداخلي بين الخدمات المصغّرة (Service-to-Service Microservices).',
      'الأنظمة الحساسة لزمن الاستجابة (Low-latency) وإنترنت الأشياء (IoT) وتطبيقات الموبايل عالية التردد.',
    ],
    whenToAvoid: [
      'واجهات برمجية عامة (Public REST APIs) يستهلكها مطورون خارجيون أو متصفحات مباشرة بدون Proxy.',
    ],
    realWorldCompanies: [
      { name: 'Google', usage: 'المطوّر الأصلي وتعمل به معظم خدمات Google Cloud و Kubernetes.' },
      { name: 'Netflix', usage: 'اعتمدت gRPC في التواصل الداخلي بين مئات الخدمات المصغّرة.' },
      { name: 'Cloudflare & Cisco', usage: 'تعتمدانه في التحكم عالي السرعة بالشبكات وتبادل القياسات.' },
    ],
    benchmark: {
      avgLatencyMs: 10,
      payloadBytes: 24,
      roundTrips: 1,
      couplingLabel: 'متوسط — عقد .proto صارم',
      scalabilityLabel: 'الأعلى أداءً في التواصل الداخلي',
      learningCurve: 'متوسط إلى متقدم',
      bestFor: 'Microservices والتواصل متعدد اللغات عالي السرعة والبث المباشر',
    },
    quizzes: [
      {
        id: 'grpc-q1',
        archId: 'grpc',
        question: 'ما السببان الرئيسيان اللذان يجعلان gRPC أسرع وأصغر حجماً بكثير من REST/JSON التقليدي؟',
        options: [
          'استخدام التشفير الثنائي المضغوط Protocol Buffers والعمل فوق HTTP/2 Multiplexing',
          'إلغاء التشفير TLS وإرسال البيانات كنص عادي',
          'إرسال HTML كامل في كل رد',
          'تخزين كل قاعدة البيانات في متصفح العميل',
        ],
        correctIndex: 0,
        explanation: 'Protobuf يحذف أسماء الحقول النصية ويضغط الأرقام ثنائياً، و HTTP/2 يدمج الطلبات المتوازية على اتصال واحد.',
      },
    ],
  },
  {
    id: 'rest',
    name: 'REST',
    fullName: 'Representational State Transfer',
    nameAr: 'نقل الحالة التمثيلي (الموارد)',
    layer: 'api',
    tagline: 'المعيار العالمي للويب: موارد واضحة (URLs) + أفعال HTTP + Stateless + Caching',
    overview:
      'عرّفها Roy Fielding في رسالته للدكتوراه عام 2000 وهي المعمارية الأكثر انتشاراً لبناء واجهات الويب والموبايل العامة. تقوم على تمثيل كل شيء كـ "مورد" (Resource) له عنوان URI ثابت مثل /api/v1/orders/42، والتعامل معه بأفعال HTTP القياسية (GET, POST, PUT, PATCH, DELETE) مع الاستفادة الكاملة من التخزين المؤقت (CDN/HTTP Caching).',
    howItWorks: [
      'يحدد العميل المورد المستهدف عبر الرابط (مثل /api/v1/orders/42) ونوع العملية بفعل HTTP (GET للقراءة، POST للإنشاء).',
      'يجب أن يكون كل طلب مستقلاً بذاته (Stateless) ويحمل توكن المصادقة في الـ Headers دون الاعتماد على ذاكرة جلسة الخادم.',
      'يستطيع وسيط التخزين المؤقت (CDN / Cache) إرجاع رد GET فوراً باستخدام ETag / Cache-Control دون إرهاق الخادم.',
      'يعيد الخادم تمثيل المورد (غالباً JSON) مع كود حالة HTTP معبّر (200 OK, 201 Created, 304 Not Modified, 404 Not Found).',
    ],
    anatomy: [
      {
        name: 'Resources & URIs',
        nameAr: 'الموارد والروابط',
        description: 'أسماء جمع واضحة (/orders, /users/5/orders) تمثل الأشياء وليس الأفعال.',
      },
      {
        name: 'HTTP Verbs & Statuses',
        nameAr: 'أفعال وأكواد HTTP القياسية',
        description: 'GET (آمن وقابل للتخزين)، PUT/DELETE (Idempotent)، POST (إنشاء)، مع أكواد 2xx/3xx/4xx/5xx.',
      },
      {
        name: 'Stateless + Cache Layer',
        nameAr: 'عدم حفظ الحالة والتخزين المؤقت',
        description: 'تسمح بتوسيع الخوادم أفقياً بسهولة، وتمكّن CDNs والمتصفحات من تخزين الردود بـ ETag.',
      },
    ],
    cameraPreset: [0, 4.9, 10.8],
    nodes: [
      {
        id: 'client',
        label: 'Web / Mobile',
        labelAr: 'المتصفح / التطبيق',
        shape: 'client',
        position: [-4.9, 0.2, 0.5],
        color: '#38bdf8',
        role: 'مستهلك الموارد عبر HTTP',
        responsibilities: ['إرسال GET/POST/PATCH/DELETE', 'إرسال Authorization و If-None-Match'],
      },
      {
        id: 'cache',
        label: 'CDN / HTTP Cache',
        labelAr: 'طبقة الكاش (ETag)',
        shape: 'gateway',
        position: [-1.6, 1.1, 0.1],
        color: '#f59e0b',
        role: 'تسريع قراءة الموارد بدون لمس الخادم',
        responsibilities: ['فحص Cache-Control و ETag', 'إرجاع 304 Not Modified أو HIT فوري'],
      },
      {
        id: 'api',
        label: 'REST API Server',
        labelAr: 'خادم REST',
        shape: 'service',
        position: [1.9, 0.6, -0.3],
        color: '#0ea5e9',
        role: 'خادم Stateless للموارد',
        responsibilities: ['التحقق من JWT وتوجيه الموارد', 'إرجاع JSON مع أكواد HTTP القياسية'],
      },
      {
        id: 'db',
        label: 'Database',
        labelAr: 'قاعدة البيانات',
        shape: 'database',
        position: [5.0, -0.2, -0.5],
        color: '#10b981',
        role: 'تخزين الموارد',
        responsibilities: ['قراءة وتحديث جداول الموارد'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'cache', label: 'HTTP Request', bidirectional: true },
      { id: 'e2', from: 'cache', to: 'api', label: 'Cache Miss', bidirectional: true },
      { id: 'e3', from: 'api', to: 'db', label: 'Query / Write', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'قراءة مورد GET /api/v1/orders/42',
        kind: 'happy',
        summary: 'تدفق REST قياسي لطلب مورد من الخادم مع ترويسات HTTP كاملة.',
        steps: [
          {
            id: 's1',
            from: 'client',
            to: 'cache',
            title: '1. إرسال طلب GET قياسي',
            description: 'يطلب العميل المورد /api/v1/orders/42 مع ترويسات Accept و Authorization.',
            packetLabel: 'GET /api/v1/orders/42',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'HTTP/1.1 Request',
              protocol: 'REST GET (Stateless)',
              sizeBytes: 245,
              latencyMs: 18,
              headers: { Method: 'GET /api/v1/orders/42', Accept: 'application/json', Authorization: 'Bearer eyJhbG...' },
              content: 'GET /api/v1/orders/42 HTTP/1.1\nHost: api.store.io\nAccept: application/json\nAuthorization: Bearer <jwt>',
              comparison: [
                { label: 'gRPC (Protobuf)', bytes: 24, color: '#10b981' },
                { label: 'JSON-RPC 2.0', bytes: 112, color: '#f59e0b' },
                { label: 'REST + Headers', bytes: 245, color: '#38bdf8' },
              ],
            },
          },
          {
            id: 's2',
            from: 'cache',
            to: 'api',
            title: '2. Cache MISS وتمرير للخادم',
            description: 'المورد غير مخزن مؤقتاً حالياً، فيمرر الـ CDN الطلب إلى خادم REST.',
            packetLabel: 'X-Cache: MISS',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'Proxy Forward',
              protocol: 'Origin Fetch',
              sizeBytes: 245,
              latencyMs: 8,
              content: 'Edge Cache MISS -> Forwarding to Origin API Server',
            },
          },
          {
            id: 's3',
            from: 'api',
            to: 'db',
            title: '3. جلب سجل الطلب من قاعدة البيانات',
            description: 'يستعلم الخادم عن الطلب 42 من جدول orders.',
            packetLabel: 'SELECT * FROM orders',
            packetVisual: 'binary',
            durationMs: 800,
            payload: {
              format: 'DB Query',
              protocol: 'SQL',
              sizeBytes: 120,
              latencyMs: 9,
              content: 'SELECT * FROM orders WHERE id = 42;',
            },
          },
          {
            id: 's3b',
            from: 'db',
            to: 'api',
            title: '4. عودة سجل الطلب للخادم وتوليد ETag',
            description: 'تعيد قاعدة البيانات السجل فيحوله الخادم إلى JSON مع بصمة ETag:"order-42-v4".',
            packetLabel: 'Row #42 -> JSON + ETag',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'SQL Result',
              protocol: 'Prepare JSON',
              sizeBytes: 184,
              latencyMs: 3,
              content: '{ id: 42, status: "SHIPPED", total: 149.50 }',
            },
          },
          {
            id: 's3c',
            from: 'api',
            to: 'cache',
            title: '5. حفظ نسخة مؤقتة بالـ CDN Cache (60 ثانية)',
            description: 'يمر الرد عبر طبقة الـ CDN فتخزّنه مؤقتاً بالبصمة ETag لتسريع الزيارات التالية.',
            packetLabel: 'Cache Store (max-age=60)',
            packetVisual: 'json',
            durationMs: 800,
            payload: {
              format: 'CDN Cache Fill',
              protocol: 'Cache-Control: public',
              sizeBytes: 318,
              latencyMs: 6,
              headers: { 'Cache-Control': 'public, max-age=60', ETag: '"order-42-v4"' },
              content: 'Stored representation at Edge CDN for 60s',
            },
          },
          {
            id: 's4',
            from: 'cache',
            to: 'client',
            title: '6. وصول رد 200 OK للعميل مع ETag ✓',
            description: 'يستلم المتصفح بيانات الطلب #42 كاملة وتكتمل الرحلة بنجاح!',
            packetLabel: '200 OK (ETag: "v4") ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'HTTP 200 JSON',
              protocol: 'REST Representation',
              sizeBytes: 318,
              latencyMs: 10,
              headers: { Status: '200 OK', 'Cache-Control': 'public, max-age=60', ETag: '"order-42-v4"' },
              content: '{\n  "id": 42,\n  "status": "SHIPPED",\n  "total": 149.50,\n  "currency": "USD",\n  "customer_id": 901,\n  "shipping_address": "Riyadh",\n  "created_at": "2026-12-20T10:00:00Z"\n}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'مشكلة Over-fetching و Under-fetching (N+1)',
        kind: 'error',
        summary: 'أكبر تحدٍ في REST: الشاشة تحتاج اسم العميل + آخر 3 طلبات فتضطر لإرسال عدة جولات شبكية وجلب حقول زائدة!',
        steps: [
          {
            id: 'e1',
            from: 'client',
            to: 'api',
            title: '1. الجولة الأولى: جلب المستخدم (مع 25 حقلاً زائداً!)',
            description: 'الواجهة تريد الاسم فقط، لكن GET /users/901 يعيد 25 حقلاً غير مستخدم (Over-fetching).',
            packetLabel: 'RTT #1: GET /users/901',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Over-fetching Problem',
              protocol: 'Round-Trip 1 of 3',
              sizeBytes: 980,
              latencyMs: 45,
              content: '// Client only needed "name", but received 980 bytes of extra profile fields!',
            },
          },
          {
            id: 'e2',
            from: 'client',
            to: 'api',
            title: '2. الجولة الثانية والثالثة: طلبات متسلسلة (Under-fetching)',
            description: 'ثم يضطر التطبيق لإرسال GET /users/901/orders ثم GET /orders/42/items في 3 جولات كاملة.',
            packetLabel: 'RTT #2 + #3 (Waterfall)',
            packetVisual: 'error',
            durationMs: 1000,
            isError: true,
            payload: {
              format: 'Network Waterfall',
              protocol: '3 Sequential Round-Trips',
              sizeBytes: 1840,
              latencyMs: 140,
              content: 'RTT 1: GET /users/901 (45ms)\nRTT 2: GET /users/901/orders (50ms)\nRTT 3: GET /orders/42/items (45ms)\nTotal: 140ms & 1.8KB!',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'قوة HTTP Caching (304 Not Modified)',
        kind: 'advanced',
        summary: 'نقطة التفوق الكبرى لـ REST: عندما لا تتغير البيانات، يرد الـ CDN خلال 4ms بدون جسم JSON وبدون لمس الخادم!',
        steps: [
          {
            id: 'a1',
            from: 'client',
            to: 'cache',
            title: '1. إرسال بصمة ETag السابقة',
            description: 'يرسل المتصفح ترويسة If-None-Match: "order-42-v4" للتحقق إن كان المورد قد تغير.',
            packetLabel: 'If-None-Match: "v4"',
            packetVisual: 'json',
            durationMs: 800,
            payload: {
              format: 'Conditional GET',
              protocol: 'HTTP Caching Spec',
              sizeBytes: 118,
              latencyMs: 4,
              headers: { 'If-None-Match': '"order-42-v4"' },
              content: 'GET /api/v1/orders/42\nIf-None-Match: "order-42-v4"',
            },
          },
          {
            id: 'a2',
            from: 'cache',
            to: 'client',
            title: '2. رد فوري 304 Not Modified (0 بايت بيانات!)',
            description: 'البيانات لم تتغير! يتوقف الطلب عند طبقة الـ CDN ويوفر 100% من حمل قاعدة البيانات وحجم الـ Body.',
            packetLabel: '304 Not Modified (0B Body)',
            packetVisual: 'stream',
            durationMs: 750,
            payload: {
              format: 'HTTP 304 Cache Hit',
              protocol: 'Zero Origin Load',
              sizeBytes: 0,
              latencyMs: 4,
              headers: { Status: '304 Not Modified', 'X-Cache': 'HIT', ETag: '"order-42-v4"' },
              content: '// Empty body! Browser reuses cached JSON instantaneously in 4ms.',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'orders_rest_router.ts',
        summary: 'نقاط نهاية REST قياسية بأفعال HTTP وأكواد الحالة و ETag.',
        code: `// GET /api/v1/orders/:id — قراءة آمنة وقابلة للتخزين المؤقت
app.get('/api/v1/orders/:id', async (req, res) => {
  const order = await repo.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });

  const etag = \`"order-\${order.id}-v\${order.version}"\`;
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end(); // 0 bytes body!
  }
  res.setHeader('ETag', etag);
  res.setHeader('Cache-Control', 'public, max-age=60');
  return res.status(200).json(order);
});

// POST /api/v1/orders — إنشاء مورد جديد (201 Created)
app.post('/api/v1/orders', async (req, res) => {
  const created = await repo.create(req.body);
  return res.status(201).location(\`/api/v1/orders/\${created.id}\`).json(created);
});`,
      },
      {
        lang: 'Python',
        filename: 'orders_fastapi.py',
        summary: 'بناء REST API قياسي وموثّق تلقائياً بـ OpenAPI باستخدام FastAPI.',
        code: `from fastapi import FastAPI, HTTPException, status

app = FastAPI()

@app.get("/api/v1/orders/{order_id}")
async def get_order(order_id: int):
    order = await db.get_order(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    return order

@app.delete("/api/v1/orders/{order_id}", status_code=status.HTTP_204_NO_CONTENT)
async def cancel_order(order_id: int):
    await db.delete_order(order_id)  # Idempotent`,
      },
    ],
    pros: [
      'أوسع نظام بيئي عالمياً: يفهمه كل متصفح و CDN و Firewall وأداة اختبار.',
      'استغلال ممتاز للتخزين المؤقت (HTTP Caching عبر ETag و Cache-Control).',
      'فصل تام بين العميل والخادم وسهولة توثيق العقود بـ OpenAPI / Swagger.',
    ],
    cons: [
      'ظاهرتا Over-fetching (بيانات زائدة) و Under-fetching (تعدد الطلبات للبيانات المتشابكة).',
      'الحجم النصي لـ JSON و HTTP Headers أكبر من البروتوكولات الثنائية مثل gRPC.',
      'لا يدعم البث ثنائي الاتجاه تلقائياً (يحتاج WebSockets أو SSE بجانبه).',
    ],
    antiPatterns: [
      {
        title: 'وضع أفعال داخل الروابط مع GET',
        detail: 'مثل GET /deleteOrder?id=42 — يخرق أمان GET وقد يحذف بيانات بسبب زواحف البحث أو الـ Prefetch.',
      },
      {
        title: 'إرجاع 200 OK لكل الأخطاء',
        detail: 'إرجاع 200 مع { "error": true } يعطل أدوات المراقبة والـ Caching القياسية في HTTP.',
      },
    ],
    whenToUse: [
      'الواجهات البرمجية العامة (Public APIs) ومعظم تطبيقات الويب والموبايل التقليدية.',
      'البيانات التي تستفيد بقوة من التخزين المؤقت عبر CDNs.',
    ],
    whenToAvoid: [
      'بيانات شديدة التشابك تستهلكها عدة واجهات مختلفة (GraphQL أفضل) أو خدمات داخلية فائقة السرعة (gRPC أفضل).',
    ],
    realWorldCompanies: [
      { name: 'Stripe', usage: 'تُعد واجهة Stripe REST API المعيار الذهبي عالمياً لتصميم REST APIs.' },
      { name: 'GitHub', usage: 'توفر REST API شاملة ومستقرة لملايين التكاملات حول العالم.' },
      { name: 'Twilio', usage: 'تعتمد RESTful Resources للاتصالات والرسائل منذ انطلاقها.' },
    ],
    benchmark: {
      avgLatencyMs: 51,
      payloadBytes: 245,
      roundTrips: 2,
      couplingLabel: 'منخفض جداً — معيار مفتوح',
      scalabilityLabel: 'ممتاز بفضل Stateless + CDN Cache',
      learningCurve: 'سهل جداً',
      bestFor: 'الواجهات العامة (Public APIs) وتطبيقات الويب والموبايل',
    },
    quizzes: [
      {
        id: 'rest-q1',
        archId: 'rest',
        question: 'ما الفائدة المباشرة من استخدام ETag و If-None-Match في REST APIs؟',
        options: [
          'السماح للخادم أو الـ CDN بإرجاع 304 Not Modified بدون إعادة إرسال جسم البيانات إذا لم يتغير المورد',
          'تحويل رسائل JSON إلى تشفير ثنائي Protobuf',
          'إلغاء الحاجة للتوثيق والمصادقة',
          'فتح اتصال دائم مثل WebSockets',
        ],
        correctIndex: 0,
        explanation: 'التحقق الشرطي عبر ETag يوفر الباندويث وزمن التحميل بإرجاع 304 فارغ الجسم عندما تكون النسخة المخبأة مطابقة.',
      },
    ],
  },
  {
    id: 'graphql',
    name: 'GraphQL',
    fullName: 'Graph Query Language for APIs',
    nameAr: 'لغة الاستعلام البياني للواجهات',
    layer: 'api',
    tagline: 'اطلب الحقول التي تحتاجها فقط بالضبط في طلب واحد عبر مخطط بياني (Typed Schema)',
    overview:
      'طوّرتها شركة Meta (فيسبوك) عام 2012 لحل مشاكل تطبيقات الموبايل مع REST (كثرة الطلبات وجلب بيانات زائدة). بدلاً من عشرات نقاط النهاية الثابتة، يوفر GraphQL نقطة نهاية واحدة (/graphql) ومخططاً قوياً للأنواع (Schema Graph)؛ حيث يكتب العميل استعلاماً يحدد فيه بالضبط الحقول والعلاقات المطلوبة في رحلة واحدة.',
    howItWorks: [
      'يُرسل العميل استعلاماً يصف شكل البيانات المطلوبة بدقة (مثلاً: اسم المستخدم + أرقام آخر 3 طلبات + أسماء منتجاتها فقط).',
      'يتحقق الخادم من الاستعلام ضد الـ Schema الصارم (Validation) ويحوله إلى شجرة تنفيذ (AST).',
      'يستدعي محرك GraphQL دوال الـ Resolvers لكل حقل مطلوب فقط، ويستخدم DataLoader لتجميع استعلامات قاعدة البيانات.',
      'يعيد الخادم كائن JSON يطابق تماماً بنية الاستعلام دون حقل واحد زائد أو ناقص.',
    ],
    anatomy: [
      {
        name: 'Typed Schema (SDL)',
        nameAr: 'المخطط البياني للأنواع',
        description: 'عقد رسمي يصف الكيانات وعلاقاتها (User -> Order -> Product) ويدعم التوثيق الذاتي (Introspection).',
      },
      {
        name: 'Field Resolvers',
        nameAr: 'دوال حلّ الحقول',
        description: 'كل حقل في الشجرة له دالة Resolver تجلب قيمته من قاعدة البيانات أو من خدمة مصغّرة أخرى.',
      },
      {
        name: 'DataLoader (Batching)',
        nameAr: 'مُجمّع الاستعلامات',
        description: 'أداة حاسمة داخل الخادم تمنع مشكلة N+1 بتجميع طلبات الحقول المتكررة في استعلام SQL واحد (WHERE id IN (...)).',
      },
    ],
    cameraPreset: [0, 5.1, 10.8],
    nodes: [
      {
        id: 'client',
        label: 'Mobile / Web',
        labelAr: 'تطبيق العميل',
        shape: 'client',
        position: [-4.8, 0.3, 0.5],
        color: '#38bdf8',
        role: 'مُحدّد شكل البيانات المطلوبة',
        responsibilities: ['إرسال Query محدد الحقول', 'استلام شجرة JSON مطابقة في طلب واحد'],
      },
      {
        id: 'gql_engine',
        label: 'GraphQL Engine',
        labelAr: 'محرك المخطط (AST)',
        shape: 'gateway',
        position: [-1.1, 1.0, 0.0],
        color: '#f59e0b',
        role: 'التحقق من Schema وتنفيذ Resolvers',
        responsibilities: ['التحقق من الأنواع (Schema Validation)', 'تنفيذ Resolvers بالتوازي وتجميعها'],
      },
      {
        id: 'users_svc',
        label: 'Users Resolver',
        labelAr: 'مصدر المستخدمين',
        shape: 'service',
        position: [3.2, 1.7, -1.2],
        color: '#10b981',
        role: 'جلب حقول المستخدم',
        responsibilities: ['إرجاع name فقط بدون الحقول غير المطلوبة'],
      },
      {
        id: 'orders_svc',
        label: 'Orders Resolver',
        labelAr: 'مصدر الطلبات',
        shape: 'database',
        position: [3.2, -0.7, 1.2],
        color: '#0ea5e9',
        role: 'جلب علاقة الطلبات عبر DataLoader',
        responsibilities: ['تجميع طلبات SQL لمنع N+1'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client', to: 'gql_engine', label: 'POST /graphql (1 RTT)', bidirectional: true },
      { id: 'e2', from: 'gql_engine', to: 'users_svc', label: 'User.name', bidirectional: true },
      { id: 'e3', from: 'gql_engine', to: 'orders_svc', label: 'DataLoader Batch', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'استعلام مترابط في طلب واحد',
        kind: 'happy',
        summary: 'جلب اسم العميل + آخر طلبياته بدون Over-fetching وبدون 3 جولات شبكية كما في REST.',
        steps: [
          {
            id: 's1',
            from: 'client',
            to: 'gql_engine',
            title: '1. إرسال استعلام يحدد الحقول بالضبط',
            description: 'يطلب تطبيق الموبايل user.name و orders.status و orders.total فقط في طلب واحد.',
            packetLabel: 'Query { user { name orders } }',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'GraphQL Query',
              protocol: 'POST /graphql (1 RTT)',
              sizeBytes: 128,
              latencyMs: 14,
              content: 'query OrderSummary {\n  user(id: "901") {\n    name\n    orders(limit: 2) {\n      id\n      status\n      total\n    }\n  }\n}',
            },
          },
          {
            id: 's2',
            from: 'gql_engine',
            to: 'users_svc',
            title: '2. تنفيذ Resolver المستخدم',
            description: 'يتحقق المحرك من Schema ثم يستدعي UserResolver لجلب الاسم فقط.',
            packetLabel: 'Resolve User(901)',
            packetVisual: 'state',
            durationMs: 750,
            payload: {
              format: 'Resolver Call',
              protocol: 'AST Node: user',
              sizeBytes: 54,
              latencyMs: 4,
              content: 'UserResolver.findName("901")',
            },
          },
          {
            id: 's2b',
            from: 'users_svc',
            to: 'gql_engine',
            title: '3. عودة اسم المستخدم فقط للمحرك',
            description: 'يعيد مصدر المستخدمين الاسم وحده دون 25 حقلاً زائداً.',
            packetLabel: 'name: "سارة المنصور"',
            packetVisual: 'state',
            durationMs: 700,
            payload: {
              format: 'Field Value',
              protocol: 'Zero Over-fetching',
              sizeBytes: 42,
              latencyMs: 2,
              content: '{ id: "901", name: "سارة المنصور" }',
            },
          },
          {
            id: 's3',
            from: 'gql_engine',
            to: 'orders_svc',
            title: '4. تنفيذ Resolver الطلبات عبر DataLoader',
            description: 'يجمع DataLoader الاستعلامات الفرعية في استعلام SQL واحد سريع.',
            packetLabel: 'DataLoader: Orders(901)',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'Batched SQL',
              protocol: 'DataLoader',
              sizeBytes: 108,
              latencyMs: 6,
              content: 'SELECT id, status, total FROM orders WHERE user_id IN (901) LIMIT 2;',
            },
          },
          {
            id: 's3b',
            from: 'orders_svc',
            to: 'gql_engine',
            title: '5. عودة آخر طلبين ودمج الشجرة',
            description: 'تعود بيانات الطلبين إلى محرك GraphQL ليدمجها في شجرة JSON واحدة.',
            packetLabel: 'Orders [42, 41] Merged',
            packetVisual: 'binary',
            durationMs: 750,
            payload: {
              format: 'Resolved Subtree',
              protocol: 'AST Merge',
              sizeBytes: 96,
              latencyMs: 2,
              content: '[ { id: 42, status: "SHIPPED", total: 149.5 }, { id: 41, status: "DELIVERED", total: 89.0 } ]',
            },
          },
          {
            id: 's4',
            from: 'gql_engine',
            to: 'client',
            title: '6. عودة JSON مطابق تماماً للشجرة المطلوبة ✓',
            description: 'صفر حقول زائدة، وجولة شبكية واحدة فقط بحجم 142 بايت!',
            packetLabel: 'Exact JSON (142B) ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'GraphQL Response',
              protocol: 'HTTP 200 OK',
              sizeBytes: 142,
              latencyMs: 12,
              content: '{\n  "data": {\n    "user": {\n      "name": "سارة المنصور",\n      "orders": [\n        { "id": 42, "status": "SHIPPED", "total": 149.5 },\n        { "id": 41, "status": "DELIVERED", "total": 89.0 }\n      ]\n    }\n  }\n}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'مشكلة N+1 والاستعلام المتداخل العميق',
        kind: 'error',
        summary: 'مخاطر GraphQL الشائعة: استعلام متداخل بعمق (user -> friends -> friends...) قد يُنهك الخادم إذا لم تحدد Query Depth Limit!',
        steps: [
          {
            id: 'e1',
            from: 'client',
            to: 'gql_engine',
            title: '1. استعلام متداخل خبيث أو مكلف جداً',
            description: 'يرسل عميل استعلاماً متداخلاً بعمق 10 مستويات (user -> orders -> items -> relatedOrders...).',
            packetLabel: 'Deep Nested Query (Depth 10)',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Complexity Attack',
              protocol: 'Query Cost Exceeded',
              sizeBytes: 210,
              latencyMs: 3,
              content: 'query Evil { user { orders { items { order { user { orders { ... } } } } } } }',
            },
          },
          {
            id: 'e2',
            from: 'gql_engine',
            to: 'client',
            title: '2. رفض الاستعلام بحاجز Query Depth / Complexity Limit',
            description: 'قبل لمس قاعدة البيانات، يرفض المحرك الاستعلام لأن تكلفته تجاوزت الحد المسموح.',
            packetLabel: 'Blocked: Max Depth = 5',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'GraphQL Errors Array',
              protocol: 'Security Guard',
              sizeBytes: 132,
              latencyMs: 2,
              content: '{\n  "errors": [{ "message": "Query depth 10 exceeds max allowed depth of 5" }]\n}',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'أخطاء جزئية (Partial Data + Errors)',
        kind: 'advanced',
        summary: 'في GraphQL، لو تعطلت خدمة الطلبات، لا تفشل الصفحة كلها؛ بل يعيد الخادم اسم المستخدم مع الإبلاغ عن خطأ حقل orders فقط.',
        steps: [
          {
            id: 'a1',
            from: 'gql_engine',
            to: 'users_svc',
            title: '1. نجاح UserResolver وتعطل OrdersResolver',
            description: 'تنجح خدمة المستخدمين، بينما تفشل خدمة الطلبات بمهلة منتهية.',
            packetLabel: 'Users OK | Orders FAIL',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Partial Execution',
              protocol: 'Nullable Field Isolation',
              sizeBytes: 96,
              latencyMs: 18,
              content: 'user.name = "سارة المنصور" ✅\nuser.orders = null ❌ (Timeout)',
            },
          },
          {
            id: 'a2',
            from: 'gql_engine',
            to: 'client',
            title: '2. تسليم البيانات المتاحة + مصفوفة errors',
            description: 'تستطيع الشاشة عرض ملف المستخدم كاملاً وإظهار زر إعادة تحميل لقسم الطلبات فقط.',
            packetLabel: '{ data, errors }',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'Partial GraphQL Response',
              protocol: 'Resilient UI',
              sizeBytes: 184,
              latencyMs: 10,
              content: '{\n  "data": { "user": { "name": "سارة المنصور", "orders": null } },\n  "errors": [{ "path": ["user", "orders"], "message": "Orders timeout" }]\n}',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'GraphQL',
        filename: 'schema.graphql',
        summary: 'تعريف المخطط البياني (Schema Definition Language) للكيانات والاستعلامات.',
        code: `type Query {
  user(id: ID!): User
}

type User {
  id: ID!
  name: String!
  email: String!
  orders(limit: Int = 5): [Order!]
}

type Order {
  id: ID!
  status: OrderStatus!
  total: Float!
}

enum OrderStatus { PENDING SHIPPED DELIVERED }`,
      },
      {
        lang: 'TypeScript',
        filename: 'resolvers_dataloader.ts',
        summary: 'Resolvers مع DataLoader لمنع مشكلة N+1 في استعلامات قاعدة البيانات.',
        code: `import DataLoader from 'dataloader';

// تجميع كل طلبات orders لعدة مستخدمين في استعلام SQL واحد
const ordersByUserLoader = new DataLoader<string, Order[]>(async (userIds) => {
  const rows = await db.orders.findMany({ where: { userId: { in: [...userIds] } } });
  return userIds.map((id) => rows.filter((r) => r.userId === id));
});

export const resolvers = {
  Query: {
    user: (_: unknown, { id }: { id: string }) => db.users.findUnique({ where: { id } }),
  },
  User: {
    orders: (parent: { id: string }) => ordersByUserLoader.load(parent.id),
  },
};`,
      },
    ],
    pros: [
      'يقضي تماماً على Over-fetching و Under-fetching ويوفر بيانات الموبايل والـ Round-trips.',
      'مخطط أنواع صارم (Schema) يمكّن فرق الواجهة والخلفية من العمل باستقلالية مع توليد أنواع TypeScript آلياً.',
      'مثالي كطبقة تجميع (API Aggregation / BFF) فوق عدة خدمات مصغّرة.',
    ],
    cons: [
      'التخزين المؤقت (HTTP/CDN Caching) أصعب بكثير من REST لأن كل الطلبات POST /graphql.',
      'خطر مشاكل الأداء (N+1 Queries) وهجمات الاستعلامات المتداخلة إن لم تُفعّل DataLoader و Depth Limits.',
      'مبالغ فيه (Overkill) للواجهات البسيطة أو رفع الملفات الثنائية الكبيرة.',
    ],
    antiPatterns: [
      {
        title: 'تجاهل DataLoader (فخ N+1)',
        detail: 'جلب 50 مستخدماً ثم تنفيذ 50 استعلام SQL منفصل لطلبات كل مستخدم يدمّر قاعدة البيانات.',
      },
      {
        title: 'تعريض GraphQL بدون حد عمق وتكلفة (Complexity Limit)',
        detail: 'يسمح لأي مستخدم بإرسال استعلام متداخل يوقف الخادم بضربة DoS واحدة.',
      },
    ],
    whenToUse: [
      'تطبيقات غنية بالبيانات المترابطة ولها عدة عملاء مختلفين (ويب، iOS، Android، ساعة ذكية) كل منهم يحتاج حقولاً مختلفة.',
      'بوابة موحدة (Federation / BFF) لتجميع بيانات عدة Microservices.',
    ],
    whenToAvoid: [
      'تواصل سيرفر مع سيرفر عالي السرعة (gRPC أفضل) أو APIs بسيطة تعتمد على CDN Cache (REST أفضل).',
    ],
    realWorldCompanies: [
      { name: 'Meta (Facebook)', usage: 'المطوّر الأصلي وتخدم به مليارات الطلبات اليومية في تطبيقاتها.' },
      { name: 'GitHub', usage: 'أطلقت GitHub API v4 بالكامل على GraphQL لتمكين استعلامات المستودعات المعقدة.' },
      { name: 'Shopify', usage: 'تعتمد GraphQL كواجهة أساسية لمتاجرها وإضافاتها الحديثة.' },
    ],
    benchmark: {
      avgLatencyMs: 36,
      payloadBytes: 142,
      roundTrips: 1,
      couplingLabel: 'منخفض — بفضل Schema المرن',
      scalabilityLabel: 'ممتاز مع DataLoader و Persisted Queries',
      learningCurve: 'متوسط إلى متقدم',
      bestFor: 'البيانات المتشابكة وتعدد الواجهات (Web + Mobile)',
    },
    quizzes: [
      {
        id: 'gql-q1',
        archId: 'graphql',
        question: 'ما هي الوظيفة الأساسية لأداة DataLoader في خوادم GraphQL؟',
        options: [
          'تجميع استعلامات الحقول الفرعية المتكررة في استعلام واحد لحل مشكلة N+1',
          'ضغط ملفات الصور والفيديو قبل إرسالها',
          'تحويل GraphQL إلى REST تلقائياً',
          'تشفير كلمات المرور في المتصفح',
        ],
        correctIndex: 0,
        explanation: 'DataLoader يجمع نداءات الـ Resolvers خلال نفس الدورة الزمنية ويستبدل عشرات الاستعلامات باستعلام Batch واحد.',
      },
    ],
  },
  {
    id: 'websockets',
    name: 'WebSockets',
    fullName: 'Full-Duplex Persistent Socket Protocol',
    nameAr: 'قنوات الاتصال الدائمة ثنائية الاتجاه',
    layer: 'api',
    tagline: 'اتصال TCP دائم ومفتوح بالاتجاهين (Full-Duplex) بزمن استجابة لحظي وبأقل Headers',
    overview:
      'على عكس HTTP التقليدي (طلب من العميل ← رد من الخادم ← إغلاق)، يبدأ WebSocket بمصافحة HTTP Upgrade واحدة ثم يتحول إلى قناة TCP ثنائية الاتجاه دائمة (Full-Duplex). يستطيع الخادم دفع التحديثات للعميل في أي لحظة بدون انتظار طلب (Server Push) وبإطار خفيف جداً (2 بايت فقط للـ Header!).',
    howItWorks: [
      'يُرسل العميل طلب HTTP عادياً يحوي ترويسة Upgrade: websocket لإجراء المصافحة (Handshake).',
      'يوافق الخادم برد 101 Switching Protocols، فتبقى قناة TCP مفتوحة ومستمرة بين الطرفين.',
      'يتبادل العميل والخادم إطارات خفيفة جداً (Frames) في الاتجاهين بالتزامن دون إعادة إرسال HTTP Headers أو Cookies.',
      'تُرسل نبضات قلب دورية (Ping / Pong Heartbeat) للتأكد من حيوية الاتصال وإعادة الاتصال التلقائي عند الانقطاع.',
    ],
    anatomy: [
      {
        name: '101 Upgrade Handshake',
        nameAr: 'مصافحة الترقية',
        description: 'تبدأ كطلب HTTP عادي ليمر عبر الجدران النارية والبروكسي، ثم تُرقّى القناة فوراً إلى WebSocket.',
      },
      {
        name: '2-Byte Frame Overhead',
        nameAr: 'إطارات فائقة الخفة',
        description: 'بعد فتح القناة، لا تُرسل HTTP Headers؛ كل رسالة تحمل ترويسة 2–6 بايت فقط بدلاً من مئات البايتات.',
      },
      {
        name: 'Stateful Connection + Pub/Sub',
        nameAr: 'اتصال ذو حالة ومزامنة الخوادم',
        description: 'للتوسع عبر عدة خوادم، تُربط الخوادم بـ Redis Pub/Sub لبث الرسائل للمستخدمين المتصلين بخوادم مختلفة.',
      },
    ],
    cameraPreset: [0, 4.9, 10.6],
    nodes: [
      {
        id: 'client_a',
        label: 'User A (Socket)',
        labelAr: 'المستخدم أ',
        shape: 'client',
        position: [-4.8, 0.9, 1.3],
        color: '#38bdf8',
        role: 'عميل متصل دائماً',
        responsibilities: ['فتح مصافحة wss://', 'إرسال واستقبال Frames لحظياً'],
      },
      {
        id: 'client_b',
        label: 'User B (Socket)',
        labelAr: 'المستخدم ب',
        shape: 'client',
        position: [-4.8, -0.8, -1.3],
        color: '#38bdf8',
        role: 'عميل ثانٍ في نفس الغرفة',
        responsibilities: ['استقبال Server Push لحظياً بدون Polling'],
      },
      {
        id: 'ws_gateway',
        label: 'WS Gateway',
        labelAr: 'بوابة WebSockets',
        shape: 'ring',
        position: [0.0, 0.4, 0.0],
        color: '#10b981',
        ringRadius: 1.25,
        role: 'حافظ القنوات المفتوحة (Stateful)',
        responsibilities: ['إدارة آلاف الاتصالات المفتوحة', 'تشغيل Ping/Pong Heartbeats'],
      },
      {
        id: 'redis_pubsub',
        label: 'Redis Pub/Sub',
        labelAr: 'ناقل البث بين الخوادم',
        shape: 'broker',
        position: [4.5, 0.3, 0.0],
        color: '#f59e0b',
        role: 'مزامنة الغرف عبر عدة خوادم',
        responsibilities: ['توزيع الرسائل اللحظية لكل خادم WS مشترك في الغرفة'],
      },
    ],
    edges: [
      { id: 'e1', from: 'client_a', to: 'ws_gateway', label: 'wss:// Full-Duplex', bidirectional: true },
      { id: 'e2', from: 'client_b', to: 'ws_gateway', label: 'wss:// Server Push', bidirectional: true },
      { id: 'e3', from: 'ws_gateway', to: 'redis_pubsub', label: 'Pub/Sub Fan-out', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'مصافحة 101 وبث رسالة فورية',
        kind: 'happy',
        summary: 'شاهد ترقية الاتصال ثم وصول رسالة دردشة من المستخدم أ إلى المستخدم ب في 3 ميلي ثانية فقط.',
        steps: [
          {
            id: 's1',
            from: 'client_a',
            to: 'ws_gateway',
            title: '1. طلب ترقية الاتصال (HTTP Upgrade)',
            description: 'يطلب المستخدم أ ترقية اتصال HTTP العادي إلى قناة wss:// دائمة.',
            packetLabel: 'GET /chat Upgrade: ws',
            packetVisual: 'json',
            durationMs: 750,
            payload: {
              format: 'WebSocket Handshake Req',
              protocol: 'HTTP -> WS Upgrade',
              sizeBytes: 176,
              latencyMs: 8,
              headers: { Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Version': '13' },
              content: 'GET /chat HTTP/1.1\nUpgrade: websocket\nConnection: Upgrade',
            },
          },
          {
            id: 's1b',
            from: 'ws_gateway',
            to: 'client_a',
            title: '2. موافقة الخادم (101 Switching Protocols)',
            description: 'يرد الخادم بكود 101؛ الآن أصبحت القناة مفتوحة بالاتجاهين دون الحاجة لإعادة الاتصال!',
            packetLabel: '101 Switching Protocols',
            packetVisual: 'state',
            durationMs: 700,
            payload: {
              format: 'Handshake Accepted',
              protocol: 'HTTP 101',
              sizeBytes: 128,
              latencyMs: 6,
              content: 'HTTP/1.1 101 Switching Protocols\nUpgrade: websocket',
            },
          },
          {
            id: 's2',
            from: 'client_a',
            to: 'ws_gateway',
            title: '3. إرسال إطار دردشة خفيف جداً (34 بايت)',
            description: 'يرسل المستخدم أ رسالته؛ ترويسة الإطار 2 بايت فقط بدون أي HTTP Headers!',
            packetLabel: 'WS Frame (34B)',
            packetVisual: 'stream',
            durationMs: 750,
            payload: {
              format: 'WebSocket Text Frame',
              protocol: 'RFC 6455 (2B Header)',
              sizeBytes: 34,
              latencyMs: 3,
              binaryHex: '81 A0 [4B Mask] 7B 22 6D 73 67 22 3A ...',
              content: '{"room":"arch","text":"مرحباً بالبث الفوري!"}',
              comparison: [
                { label: 'WebSocket Frame', bytes: 34, color: '#15803d' },
                { label: 'HTTP Polling Request', bytes: 380, color: '#be123c' },
              ],
            },
          },
          {
            id: 's3',
            from: 'ws_gateway',
            to: 'redis_pubsub',
            title: '4. نشر الرسالة عبر Redis Pub/Sub',
            description: 'تُنشر الرسالة على قناة room:arch لتصل لكل خوادم WebSockets المشتركة.',
            packetLabel: 'PUBLISH room:arch',
            packetVisual: 'event',
            durationMs: 700,
            payload: {
              format: 'Pub/Sub Broadcast',
              protocol: 'Redis RESP',
              sizeBytes: 52,
              latencyMs: 0.8,
              content: 'PUBLISH room:arch \'{"from":"A","text":"مرحباً بالبث الفوري!"}\'',
            },
          },
          {
            id: 's3b',
            from: 'redis_pubsub',
            to: 'ws_gateway',
            title: '5. تسليم الرسالة لبوابة المستخدم ب',
            description: 'يعيد Redis Pub/Sub توزيع الرسالة فوراً للبوابة المتصل بها المستخدم ب.',
            packetLabel: 'Fan-out -> WS Gateway',
            packetVisual: 'event',
            durationMs: 700,
            payload: {
              format: 'Pub/Sub Delivery',
              protocol: 'Redis Subscriber',
              sizeBytes: 52,
              latencyMs: 0.6,
              content: 'MESSAGE room:arch -> Delivered to connected gateway node',
            },
          },
          {
            id: 's4',
            from: 'ws_gateway',
            to: 'client_b',
            title: '6. دفع لحظي (Server Push) لشاشة المستخدم ب ✓',
            description: 'تظهر الرسالة فوراً لدى المستخدم ب خلال 3ms دون أن يطلب تحديث الصفحة!',
            packetLabel: 'PUSH -> User B (3ms) ✓',
            packetVisual: 'stream',
            durationMs: 800,
            payload: {
              format: 'Server Push Frame',
              protocol: 'Full-Duplex Delivery',
              sizeBytes: 34,
              latencyMs: 3,
              content: '{"room":"arch","from":"User A","text":"مرحباً بالبث الفوري!"}',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'انقطاع الشبكة والاتصال الشبح (Zombie Socket)',
        kind: 'error',
        summary: 'كيف تكتشف انقطاع هاتف المستخدم في النفق وتعيد الاتصال بـ Exponential Backoff؟',
        steps: [
          {
            id: 'e1',
            from: 'ws_gateway',
            to: 'client_a',
            title: '1. إرسال نبضة Ping وعدم وصول Pong',
            description: 'يرسل الخادم إطار Ping (0x09) كل 30 ثانية؛ عند عدم رد العميل يغلق الاتصال الشبح لتحرير الذاكرة.',
            packetLabel: 'PING -> NO PONG (Close)',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Heartbeat Timeout',
              protocol: 'WS Opcode 0x09 (Ping)',
              sizeBytes: 2,
              latencyMs: 30000,
              content: 'Heartbeat missed -> Closing zombie socket (code 1006 Abnormal Closure)',
            },
          },
          {
            id: 'e2',
            from: 'client_a',
            to: 'ws_gateway',
            title: '2. إعادة اتصال ذكية بـ Exponential Backoff + Jitter',
            description: 'يعيد العميل الاتصال بعد 1s ثم 2s ثم 4s مع عشوائية (Jitter) لمنع انهيار الخادم عند عودة الإنترنت لآلاف المستخدمين.',
            packetLabel: 'Reconnect (+Jitter) & Sync',
            packetVisual: 'state',
            durationMs: 950,
            payload: {
              format: 'Auto-Reconnect',
              protocol: 'Backoff + LastEventId',
              sizeBytes: 76,
              latencyMs: 18,
              content: 'Reconnect attempt #2 (delay 2.3s) -> syncMissedMessages(sinceId: 9941)',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'مقارنة مع SSE (Server-Sent Events)',
        kind: 'advanced',
        summary: 'متى تكفيك تقنية SSE الأبسط بدلاً من WebSockets؟',
        steps: [
          {
            id: 'a1',
            from: 'ws_gateway',
            to: 'client_b',
            title: '1. تدفق باتجاه واحد فقط؟ SSE أبسط!',
            description: 'لتدفق ردود الذكاء الاصطناعي أو أسعار الأسهم (خادم ← عميل فقط)، تعمل SSE فوق HTTP العادي بإعادة اتصال تلقائية.',
            packetLabel: 'WS (2-Way) vs SSE (1-Way)',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'Architectural Trade-off',
              protocol: 'WebSockets vs SSE',
              sizeBytes: 88,
              latencyMs: 4,
              content: 'WebSockets: Chat, Multiplayer Games, Collaborative Editing (2-Way)\nSSE: AI Token Streaming, Live Scores, Notifications (Server -> Client)',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'ws_server.ts',
        summary: 'خادم WebSockets إنتاجي مع Ping/Pong Heartbeat وبث للغرفة.',
        code: `import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (socket: WebSocket & { isAlive?: boolean }) => {
  socket.isAlive = true;
  socket.on('pong', () => { socket.isAlive = true; });

  socket.on('message', (raw) => {
    const msg = raw.toString();
    // بث لحظي لكل المتصلين المفتوحة قنواتهم
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) client.send(msg);
    }
  });
});

// كشف وتنظيف الاتصالات الشبحية كل 30 ثانية
setInterval(() => {
  wss.clients.forEach((ws: any) => {
    if (!ws.isAlive) return ws.terminate();
    ws.isAlive = false;
    ws.ping();
  });
}, 30_000);`,
      },
      {
        lang: 'Go',
        filename: 'ws_hub.go',
        summary: 'نمط Hub متزامن في Go لإدارة آلاف قنوات WebSocket بكفاءة عالية.',
        code: `type Hub struct {
    clients   map[*Client]bool
    broadcast chan []byte
}

func (h *Hub) Run() {
    for msg := range h.broadcast {
        for client := range h.clients {
            select {
            case client.send <- msg:
            default:
                close(client.send)
                delete(h.clients, client)
            }
        }
    }
}`,
      },
    ],
    pros: [
      'زمن استجابة لحظي حقيقي (أجزاء من الميلي ثانية) وتدفق متزامن بالاتجاهين.',
      'توفير ضخم في الباندويث مقارنة بـ HTTP Polling (ترويسة 2 بايت بدلاً من مئات البايتات).',
      'مدعوم أصلياً في جميع المتصفحات ومنصات الموبايل.',
    ],
    cons: [
      'ذو حالة (Stateful): التوسع الأفقي عبر عدة خوادم يتطلب Sticky Sessions و Redis Pub/Sub أو Broker.',
      'لا يستفيد من HTTP Caching ويجب بناء آليات Heartbeat و Reconnect و Auth Refresh يدوياً.',
    ],
    antiPatterns: [
      {
        title: 'إعادة الاتصال الفوري بلا عشوائية (Thundering Herd)',
        detail: 'عند إعادة تشغيل الخادم، محاولة 100 ألف عميل الاتصال في نفس الثانية تُسقط الخادم فوراً؛ استخدم Exponential Backoff + Jitter.',
      },
      {
        title: 'استخدام WebSockets لمجرد إشعارات أحادية الاتجاه',
        detail: 'استخدم SSE (Server-Sent Events) الأبسط حين لا يحتاج العميل لإرسال دفق مستمر للخادم.',
      },
    ],
    whenToUse: [
      'تطبيقات الدردشة الفورية، التحرير التعاوني (مثل Figma و Google Docs)، الألعاب الجماعية، ومنصات التداول اللحظي.',
    ],
    whenToAvoid: [
      'عمليات CRUD العادية أو صفحات القراءة التي تستفيد من REST و CDN Caching.',
    ],
    realWorldCompanies: [
      { name: 'Figma', usage: 'تعتمد WebSockets مع صيغة ثنائية لمزامنة مؤشرات ورسم عشرات المصممين لحظياً.' },
      { name: 'Discord', usage: 'تدير ملايين اتصالات WebSockets المتزامنة باستخدام Elixir و Rust.' },
      { name: 'Binance / TradingView', usage: 'بث فوري لدفاتر الأوامر وأسعار السوق بأجزاء من الثانية.' },
    ],
    benchmark: {
      avgLatencyMs: 4,
      payloadBytes: 34,
      roundTrips: 0,
      couplingLabel: 'ذو حالة (Stateful Connection)',
      scalabilityLabel: 'يحتاج Pub/Sub للتوسع الأفقي',
      learningCurve: 'متوسط',
      bestFor: 'الدردشة، الألعاب، التداول، والتعاون اللحظي ثنائي الاتجاه',
    },
    quizzes: [
      {
        id: 'ws-q1',
        archId: 'websockets',
        question: 'ما هو كود حالة HTTP الذي يعيده الخادم لقبول ترقية الاتصال إلى WebSocket؟',
        options: [
          '101 Switching Protocols',
          '200 OK',
          '304 Not Modified',
          '426 Upgrade Required',
        ],
        correctIndex: 0,
        explanation: 'تتم ترقية قناة HTTP إلى WebSocket دائمة عند استجابة الخادم بكود 101 Switching Protocols.',
      },
    ],
  },
]
