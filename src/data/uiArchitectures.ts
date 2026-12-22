import type { ArchitectureDef } from './types'

export const uiArchitectures: ArchitectureDef[] = [
  {
    id: 'mvc',
    name: 'MVC',
    fullName: 'Model - View - Controller',
    nameAr: 'النموذج - العرض - المتحكم',
    layer: 'ui',
    tagline: 'الفصل الكلاسيكي بين البيانات وواجهة العرض ومتحكم الطلبات',
    overview:
      'أقدم وأشهر معمارية لتنظيم التطبيقات، خاصة في تطبيقات الويب (مثل Laravel و Django و Ruby on Rails). تقوم بتقسيم التطبيق إلى ثلاث مسؤوليات مستقلة: Model للبيانات والمنطق، View لعرض النتيجة، و Controller لاستقبال طلبات المستخدم وتنسيق العمل.',
    howItWorks: [
      'يضغط المستخدم على زر أو يطلب رابطاً مثل GET /orders/42 فتصل الإشارة أولاً إلى Controller.',
      'يتحقق Controller من صلاحية المدخلات ثم يطلب البيانات أو يحدّثها عبر طبقة Model.',
      'ينفذ Model الاستعلام على قاعدة البيانات ويعيد الكائن المحدّث (أو يرسل إشعاراً في النمط الكلاسيكي).',
      'يمرر Controller البيانات إلى View التي تقوم بتصيير الواجهة HTML/UI وإرجاعها للمستخدم.',
    ],
    anatomy: [
      {
        name: 'Model',
        nameAr: 'النموذج والبيانات',
        description: 'يحتوي على قواعد البيانات، حالات الكيانات، وقواعد العمل (Business Rules) دون أي معرفة بطريقة العرض.',
      },
      {
        name: 'View',
        nameAr: 'طبقة العرض',
        description: 'قوالب الشاشة (HTML / Blade / UI Components) المسؤولة فقط عن إظهار البيانات للمستخدم.',
      },
      {
        name: 'Controller',
        nameAr: 'المتحكم',
        description: 'نقطة الدخول لطلبات المستخدم؛ يستقبل الأوامر، ينسّق مع الـ Model، ويختار الـ View المناسبة.',
      },
    ],
    cameraPreset: [0, 5.2, 10.5],
    nodes: [
      {
        id: 'user',
        label: 'User',
        labelAr: 'المستخدم',
        shape: 'client',
        position: [-4.6, 0.2, 0.6],
        color: '#38bdf8',
        role: 'نقطة التفاعل البشرية',
        responsibilities: ['إرسال النقرات والطلبات HTTP', 'رؤية الواجهة النهائية'],
      },
      {
        id: 'controller',
        label: 'Controller',
        labelAr: 'المتحكم',
        shape: 'logic',
        position: [-1.2, 1.8, -0.8],
        color: '#0ea5e9',
        role: 'منسّق الطلبات والمدخلات',
        responsibilities: ['استقبال الطلبات وتوجيهها', 'التحقق الأولي من المدخلات', 'اختيار الـ View المناسبة'],
      },
      {
        id: 'model',
        label: 'Model',
        labelAr: 'النموذج',
        shape: 'service',
        position: [2.6, 0.2, -1.6],
        color: '#10b981',
        role: 'منطق الأعمال وحالة البيانات',
        responsibilities: ['قراءة وتحديث البيانات', 'تطبيق قواعد العمل', 'إخطار الـ View أو إرجاع النتيجة'],
      },
      {
        id: 'db',
        label: 'Database',
        labelAr: 'قاعدة البيانات',
        shape: 'database',
        position: [5.1, -0.3, -0.2],
        color: '#f59e0b',
        role: 'التخزين الدائم',
        responsibilities: ['حفظ الجداول والسجلات', 'تنفيذ معاملات SQL'],
      },
      {
        id: 'view',
        label: 'View',
        labelAr: 'الواجهة',
        shape: 'ui',
        position: [0.4, -1.2, 2.2],
        color: '#6366f1',
        role: 'طبقة العرض المرئية',
        responsibilities: ['عرض بيانات النموذج', 'تصيير قوالب HTML أو عناصر الشاشة'],
      },
    ],
    edges: [
      { id: 'e1', from: 'user', to: 'controller', label: 'Action / HTTP' },
      { id: 'e2', from: 'controller', to: 'model', label: 'Update / Query', bidirectional: true },
      { id: 'e3', from: 'model', to: 'db', label: 'SQL', bidirectional: true },
      { id: 'e4', from: 'controller', to: 'view', label: 'Select View' },
      { id: 'e5', from: 'model', to: 'view', label: 'Data / Notify', dashed: true },
      { id: 'e6', from: 'view', to: 'user', label: 'Rendered UI' },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'طلب عرض طلبية',
        kind: 'happy',
        summary: 'مسار قياسي لطلب عرض تفاصيل الطلب رقم #42 من المستخدم حتى رسم الصفحة.',
        steps: [
          {
            id: 's1',
            from: 'user',
            to: 'controller',
            title: '1. استقبال الطلب في Controller',
            description: 'يرسل المتصفح طلب GET /orders/42، فيلتقطه OrderController.',
            packetLabel: 'GET /orders/42',
            packetVisual: 'json',
            durationMs: 950,
            payload: {
              format: 'HTTP Request',
              protocol: 'MVC Route Dispatch',
              sizeBytes: 184,
              latencyMs: 4,
              headers: { Method: 'GET', Route: '/orders/42', Controller: 'OrderController@show' },
              content: '{\n  "action": "OrderController.show",\n  "params": { "orderId": 42 },\n  "userId": "u_901"\n}',
            },
          },
          {
            id: 's2',
            from: 'controller',
            to: 'model',
            title: '2. استدعاء طبقة Model',
            description: 'يطلب المتحكم من OrderModel جلب الطلب والتحقق من صلاحية ملكيته.',
            packetLabel: 'Order.findById(42)',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Method Call',
              protocol: 'In-Process ORM',
              sizeBytes: 96,
              latencyMs: 2,
              content: 'OrderModel.findById(42, { include: ["items", "shipping"] })',
            },
          },
          {
            id: 's3',
            from: 'model',
            to: 'db',
            title: '3. الاستعلام من قاعدة البيانات',
            description: 'يحوّل الـ Model الاستدعاء إلى SQL ويبحث عن الصف رقم 42 في جدول الطلبات.',
            packetLabel: 'SELECT * FROM orders',
            packetVisual: 'binary',
            durationMs: 950,
            payload: {
              format: 'SQL Query',
              protocol: 'PostgreSQL Wire',
              sizeBytes: 142,
              latencyMs: 11,
              content: 'SELECT id, total, status\nFROM orders\nWHERE id = 42 LIMIT 1;',
            },
          },
          {
            id: 's3b',
            from: 'db',
            to: 'model',
            title: '4. عودة الصف المطلوب من قاعدة البيانات',
            description: 'تعيد قاعدة البيانات سجل الطلب #42 ليحوله Model إلى كائن جاهز.',
            packetLabel: 'Row #42 Returned',
            packetVisual: 'binary',
            durationMs: 850,
            payload: {
              format: 'SQL Result Row',
              protocol: 'PostgreSQL Wire',
              sizeBytes: 168,
              latencyMs: 4,
              content: '{ id: 42, status: "SHIPPED", total: 149.50, items_count: 3 }',
            },
          },
          {
            id: 's4',
            from: 'model',
            to: 'view',
            title: '5. تمرير بيانات النموذج إلى View',
            description: 'تستلم الـ View كائن الطلب الجاهز وتدمجه داخل قالب الصفحة.',
            packetLabel: 'OrderDTO (210B)',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'ViewModel Context',
              protocol: 'Template Bind',
              sizeBytes: 210,
              latencyMs: 3,
              content: '{\n  "orderId": 42,\n  "status": "SHIPPED",\n  "total": 149.50,\n  "itemsCount": 3\n}',
            },
          },
          {
            id: 's5',
            from: 'view',
            to: 'user',
            title: '6. تصيير الواجهة وإرجاعها للمستخدم ✓',
            description: 'تولّد الـ View الشاشة النهائية وتعرض تفاصيل الطلب كاملة أمام المستخدم.',
            packetLabel: 'HTML / UI Tree (200 OK)',
            packetVisual: 'json',
            durationMs: 950,
            payload: {
              format: 'Rendered HTML',
              protocol: 'HTTP 200 OK',
              sizeBytes: 1240,
              latencyMs: 6,
              headers: { 'Content-Type': 'text/html; charset=utf-8', Status: '200 OK' },
              content: '<section class="order-card">\n  <h2>Order #42 — SHIPPED</h2>\n  <p>Total: $149.50 (3 items)</p>\n</section>',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'فشل التحقق (Validation Error)',
        kind: 'error',
        summary: 'كيف يتعامل Controller مع مدخلات غير صالحة دون لمس قاعدة البيانات.',
        steps: [
          {
            id: 'e1',
            from: 'user',
            to: 'controller',
            title: '1. إرسال طلب ببيانات ناقصة',
            description: 'يرسل المستخدم طلب إنشاء طلبية بكمية سالبة (-3).',
            packetLabel: 'POST /orders (qty:-3)',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'HTTP POST',
              protocol: 'MVC Route',
              sizeBytes: 162,
              latencyMs: 3,
              content: '{\n  "productId": "p_12",\n  "quantity": -3\n}',
            },
          },
          {
            id: 'e2',
            from: 'controller',
            to: 'view',
            title: '2. رفض مبكر وتوجيه لـ View الخطأ',
            description: 'يرفض Controller الطلب فوراً دون إرهاق Model أو قاعدة البيانات، ويعيد رسائل الأخطاء للواجهة.',
            packetLabel: '422 Validation Error',
            packetVisual: 'error',
            durationMs: 1000,
            isError: true,
            payload: {
              format: 'Validation Errors',
              protocol: 'HTTP 422',
              sizeBytes: 148,
              latencyMs: 1,
              content: '{\n  "status": 422,\n  "errors": { "quantity": "يجب أن تكون الكمية أكبر من 0" }\n}',
            },
          },
          {
            id: 'e3',
            from: 'view',
            to: 'user',
            title: '3. إظهار تنبيه خطأ للمستخدم',
            description: 'تعرض الـ View الحقل الخاطئ باللون الأحمر مع رسالة تصحيح واضحة.',
            packetLabel: 'Error Banner UI',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'UI Feedback',
              protocol: 'DOM Update',
              sizeBytes: 190,
              latencyMs: 2,
              content: '<div role="alert">خطأ: الكمية يجب أن تكون موجبة</div>',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'مشكلة Massive Controller',
        kind: 'advanced',
        summary: 'توضيح كيف يتضخم الـ Controller عندما يُقحم فيه منطق العمل وارتباط View بـ Model.',
        steps: [
          {
            id: 'a1',
            from: 'user',
            to: 'controller',
            title: '1. تعدد الأحداث على نفس Controller',
            description: 'في الواجهات الغنية، تتراكم عشرات الأحداث (تصفية، بحث، دفع) داخل Controller واحد.',
            packetLabel: 'checkout + coupon + tax',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'UI Events',
              protocol: 'Tight Coupling Warning',
              sizeBytes: 340,
              latencyMs: 5,
              content: '// Warning: Controller now handles 14 unrelated actions\ncheckoutController.handleAll(req)',
            },
          },
          {
            id: 'a2',
            from: 'controller',
            to: 'model',
            title: '2. تعديل متزامن لعدة Models',
            description: 'يضطر Controller لتنسيق CartModel و CouponModel و InventoryModel مما يصعّب اختباره.',
            packetLabel: 'Multi-Model Sync',
            packetVisual: 'state',
            durationMs: 1000,
            payload: {
              format: 'Coupled Calls',
              protocol: 'In-Process',
              sizeBytes: 280,
              latencyMs: 9,
              content: 'Cart.recalc(); Coupon.apply(); Inventory.reserve();',
            },
          },
          {
            id: 'a3',
            from: 'model',
            to: 'view',
            title: '3. اعتماد View المباشر على Model',
            description: 'تقرأ الـ View خصائص Model مباشرة، مما يجعل أي تعديل في بنية النموذج يكسر عدة شاشات.',
            packetLabel: 'Direct Model Read',
            packetVisual: 'json',
            durationMs: 950,
            payload: {
              format: 'Direct Binding',
              protocol: 'MVC Classic Link',
              sizeBytes: 220,
              latencyMs: 4,
              content: '// View reads nested model fields directly:\norder.customer.billingAddress.city',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'OrderController.ts',
        summary: 'مثال MVC في تطبيق Express/Node.js يوضح فصل Model و Controller و View.',
        code: `// 1. Model: مسؤول عن البيانات وقواعد العمل فقط
export class OrderModel {
  static async findById(id: number) {
    return db.query('SELECT * FROM orders WHERE id = $1', [id]);
  }
}

// 2. Controller: يستقبل الطلب وينسّق بين Model و View
export class OrderController {
  async show(req: Request, res: Response) {
    const orderId = Number(req.params.id);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(422).render('orders/error', { msg: 'معرّف غير صالح' });
    }
    const order = await OrderModel.findById(orderId);
    if (!order) return res.status(404).render('orders/not-found');
    // 3. View: تمرير البيانات لقالب العرض
    return res.render('orders/detail', { order });
  }
}`,
      },
      {
        lang: 'Python',
        filename: 'views_mvc.py',
        summary: 'مثال MVC في بيئة ويب بايثون (نمط Flask/Django).',
        code: `# Model
class Order:
    def __init__(self, order_id: int, total: float, status: str):
        self.id = order_id
        self.total = total
        self.status = status

# Controller
def show_order(request, order_id: int):
    order = OrderRepository.get_or_none(order_id)
    if order is None:
        return render_template("404.html"), 404
    # تسليم البيانات لطبقة View
    return render_template("order_detail.html", order=order)`,
      },
    ],
    pros: [
      'بسيطة جداً وسهلة الفهم للفرق المبتدئة والمتوسطة.',
      'تسرّع تطوير تطبيقات الويب التقليدية (Server-Side Rendered Apps).',
      'فصل واضح بين منطق قاعدة البيانات وقوالب العرض.',
    ],
    cons: [
      'تميل إلى إنتاج "Massive Controller" عندما يكبر التطبيق وتزداد التفاعلات.',
      'اختبار الـ Controller بمعزل عن الواجهة (Unit Testing) قد يكون صعباً في تطبيقات الموبايل.',
      'الارتباط المباشر بين View و Model في النمط الكلاسيكي يضعف العزل.',
    ],
    antiPatterns: [
      {
        title: 'Fat Controller (المتحكم البدين)',
        detail: 'وضع حسابات الضرائب واستعلامات SQL مباشرة داخل الـ Controller بدلاً من طبقة Model أو Services.',
      },
      {
        title: 'Business Logic in View',
        detail: 'كتابة شروط معقدة وحسابات مالية داخل قوالب HTML/Blade مما يجعل التعديل كابوساً.',
      },
    ],
    whenToUse: [
      'تطبيقات الويب متعددة الصفحات (MPA) مثل Laravel و Ruby on Rails و ASP.NET MVC.',
      'النماذج الأولية (MVPs) والمشاريع الصغيرة والمتوسطة ذات التدفقات الخطية.',
    ],
    whenToAvoid: [
      'تطبيقات الموبايل والواجهات التفاعلية الثقيلة التي تتطلب تغطية اختبارات شاملة وحالات معقدة (استخدم MVVM أو MVI).',
    ],
    realWorldCompanies: [
      { name: 'GitHub', usage: 'يعتمد تاريخياً على Ruby on Rails بنمط MVC في معظم صفحات الويب.' },
      { name: 'Shopify', usage: 'استخدم Rails MVC كعمود فقري لمنصة المتاجر العالمية.' },
      { name: 'Stack Overflow', usage: 'مبني على ASP.NET MVC لتحقيق استجابة سريعة جداً.' },
    ],
    benchmark: {
      avgLatencyMs: 26,
      payloadBytes: 1240,
      roundTrips: 1,
      couplingLabel: 'متوسط — ارتباط View بـ Model',
      scalabilityLabel: 'جيد للويب الكلاسيكي',
      learningCurve: 'سهل جداً',
      bestFor: 'تطبيقات الويب التقليدية ولوحات التحكم',
    },
    quizzes: [
      {
        id: 'mvc-q1',
        archId: 'mvc',
        question: 'ما هو الخطأ الأشهر (Anti-pattern) الذي تقع فيه الفرق عند تضخم مشاريع MVC؟',
        options: [
          'تحول الـ Controller إلى Fat Controller يحوي كل منطق العمل والاستعلامات',
          'عدم إمكانية استخدام قواعد بيانات علائقية مع MVC',
          'إجبار الـ Model على التعامل مع بروتوكول HTTP فقط',
          'استحالة عرض صفحات HTML ديناميكية',
        ],
        correctIndex: 0,
        explanation: 'عند غياب طبقة Services أو Domain، يتكدس المنطق داخل Controllers مما يُعرف بمشكلة Massive/Fat Controller.',
      },
    ],
  },
  {
    id: 'mvp',
    name: 'MVP',
    fullName: 'Model - View - Presenter',
    nameAr: 'النموذج - العرض - المقدّم',
    layer: 'ui',
    tagline: 'واجهة غبية تماماً (Passive View) ومقدّم قابل للاختبار 100% عبر Interfaces',
    overview:
      'تطور معمارية MVP عن MVC لحل مشكلة صعوبة الاختبار والارتباط بين الشاشة والبيانات. في MVP، تصبح الـ View "غبية تماماً" لا تعرف شيئاً عن الـ Model، وتتواصل عبر عقد واجهة (Interface Contract) مع الـ Presenter الذي يملك كامل منطق العرض.',
    howItWorks: [
      'يضغط المستخدم على زر في الـ View، فتقوم الـ View بتمرير الحدث فوراً للـ Presenter (مثل presenter.onLoadOrder(42)) دون أي منطق.',
      'يأمر الـ Presenter الواجهة بإظهار مؤشر التحميل عبر العقد (view.showLoading()).',
      'يطلب الـ Presenter البيانات من الـ Model ويعالجها ويجهزها للعرض.',
      'ينادي الـ Presenter دوال محددة على واجهة الـ View مثل view.renderOrder(title, price) لتحديث الشاشة.',
    ],
    anatomy: [
      {
        name: 'Passive View',
        nameAr: 'العرض السلبي',
        description: 'تنفّذ واجهة Contract فقط (showLoading, showError, displayData) ولا تملك أي قرار برمجي.',
      },
      {
        name: 'Presenter',
        nameAr: 'المقدّم (الوسيط الكامل)',
        description: 'العقل المدبّر للشاشة؛ يتحدث مع Model ويمسك مرجعاً مجرداً (Interface) للـ View، لذا يسهل اختباره بدون محاكي أو متصفح.',
      },
      {
        name: 'Contract Interface',
        nameAr: 'عقد الواجهة',
        description: 'طبقة التجريد التي تفصل الـ Presenter عن تفاصيل Android/DOM/iOS، مما يسمح بحقن MockView في اختبارات الوحدة.',
      },
    ],
    cameraPreset: [0, 4.8, 10.2],
    nodes: [
      {
        id: 'view',
        label: 'Passive View',
        labelAr: 'واجهة العرض',
        shape: 'ui',
        position: [-4.4, 0.3, 0.5],
        color: '#38bdf8',
        role: 'شاشة عرض خالية من المنطق',
        responsibilities: ['التقاط نقرات المستخدم وتفويضها', 'تنفيذ أوامر العرض الحرفية من Presenter'],
      },
      {
        id: 'contract',
        label: 'View Contract',
        labelAr: 'عقد Interface',
        shape: 'gateway',
        position: [-1.4, 0.3, 0.5],
        color: '#818cf8',
        role: 'حدود التجريد القابلة للمحاكاة (Mockable)',
        responsibilities: ['تحديد دوال showLoading / render / showError', 'منع Presenter من معرفة تفاصيل النظام'],
      },
      {
        id: 'presenter',
        label: 'Presenter',
        labelAr: 'المقدّم',
        shape: 'logic',
        position: [1.6, 1.3, -0.4],
        color: '#0ea5e9',
        role: 'منطق العرض والتنسيق الكامل',
        responsibilities: ['معالجة الأحداث', 'استدعاء الـ Model وتنسيق النتيجة', 'قيادة الـ View خطوة بخطوة'],
      },
      {
        id: 'model',
        label: 'Model / Repo',
        labelAr: 'النموذج',
        shape: 'database',
        position: [4.6, 0.0, -0.8],
        color: '#10b981',
        role: 'طبقة البيانات والـ API',
        responsibilities: ['جلب وتخزين البيانات', 'تنفيذ قواعد العمل'],
      },
    ],
    edges: [
      { id: 'e1', from: 'view', to: 'contract', label: 'Implements', bidirectional: true },
      { id: 'e2', from: 'contract', to: 'presenter', label: 'Events / Commands', bidirectional: true },
      { id: 'e3', from: 'presenter', to: 'model', label: 'Fetch / Mutate', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'تدفق MVP القياسي',
        kind: 'happy',
        summary: 'لاحظ كيف لا يوجد أي خط اتصال مباشر بين View و Model؛ كل شيء يمر عبر Presenter والعقد.',
        steps: [
          {
            id: 's1',
            from: 'view',
            to: 'presenter',
            title: '1. تفويض نقرة المستخدم فوراً',
            description: 'عند النقر على "تحديث الرصيد"، لا تحسب الـ View شيئاً بل تستدعي presenter.onRefreshClicked().',
            packetLabel: 'onRefreshClicked()',
            packetVisual: 'event',
            durationMs: 850,
            payload: {
              format: 'Interface Call',
              protocol: 'In-Memory Delegation',
              sizeBytes: 64,
              latencyMs: 0.4,
              content: 'presenter.onRefreshClicked({ accountId: "acc_77" })',
            },
          },
          {
            id: 's2',
            from: 'presenter',
            to: 'view',
            title: '2. أمر الواجهة بإظهار التحميل',
            description: 'يمر الأمر عبر ViewContract لتفعيل حالة التحميل قبل طلب الشبكة.',
            packetLabel: 'view.showLoading(true)',
            packetVisual: 'state',
            durationMs: 800,
            payload: {
              format: 'Contract Command',
              protocol: 'IWalletView',
              sizeBytes: 48,
              latencyMs: 0.2,
              content: 'this.view.showLoading(true);\nthis.view.disableRefreshButton();',
            },
          },
          {
            id: 's3',
            from: 'presenter',
            to: 'model',
            title: '3. طلب البيانات من Model',
            description: 'يطلب الـ Presenter البيانات من WalletRepository ويعالج تحويل العملات.',
            packetLabel: 'repo.getBalance("acc_77")',
            packetVisual: 'json',
            durationMs: 950,
            payload: {
              format: 'Repository Query',
              protocol: 'Async Promise',
              sizeBytes: 128,
              latencyMs: 18,
              content: '{\n  "accountId": "acc_77",\n  "balanceCents": 245000,\n  "currency": "USD"\n}',
            },
          },
          {
            id: 's4',
            from: 'model',
            to: 'presenter',
            title: '4. عودة البيانات الخام وتنسيقها',
            description: 'يحوّل الـ Presenter القيمة 245000 سنت إلى النص المنسق "$2,450.00" بحيث لا تكتب الـ View أي منطق.',
            packetLabel: 'Formatted "$2,450.00"',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Formatted Presentation',
              protocol: 'Presenter Transform',
              sizeBytes: 88,
              latencyMs: 1,
              content: 'const displayText = formatCurrency(245000, "USD"); // "$2,450.00"',
            },
          },
          {
            id: 's5',
            from: 'presenter',
            to: 'view',
            title: '5. تحديث الشاشة عبر العقد',
            description: 'يستدعي الـ Presenter دوال العرض على الواجهة وتُخفى علامة التحميل.',
            packetLabel: 'view.renderBalance("$2,450.00")',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Contract Render',
              protocol: 'IWalletView',
              sizeBytes: 76,
              latencyMs: 0.5,
              content: 'this.view.showLoading(false);\nthis.view.renderBalance("$2,450.00");',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'انقطاع الاتصال وتنظيف الذاكرة',
        kind: 'error',
        summary: 'كيف يمنع الـ Presenter تسرب الذاكرة (Memory Leak) ويعالج خطأ الشبكة بأمان.',
        steps: [
          {
            id: 'e1',
            from: 'presenter',
            to: 'model',
            title: '1. محاولة جلب الرصيد وفشل الشبكة',
            description: 'يفشل الاتصال بالخادم ويعيد Model استثناء NetworkTimeoutError.',
            packetLabel: 'NetworkTimeoutError',
            packetVisual: 'error',
            durationMs: 950,
            isError: true,
            payload: {
              format: 'Exception',
              protocol: 'Timeout 5000ms',
              sizeBytes: 112,
              latencyMs: 5000,
              content: 'Error: ETIMEDOUT — Wallet API unreachable after 5000ms',
            },
          },
          {
            id: 'e2',
            from: 'presenter',
            to: 'contract',
            title: '2. فحص isViewAttached قبل التحديث',
            description: 'يتحقق الـ Presenter إن كانت الشاشة ما زالت مفتوحة لمنع NullPointerException.',
            packetLabel: 'if (view != null)',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'Lifecycle Guard',
              protocol: 'Safe Detach Check',
              sizeBytes: 54,
              latencyMs: 0.1,
              content: 'if (!this.isAttached()) return; // Prevents crash if user left screen',
            },
          },
          {
            id: 'e3',
            from: 'contract',
            to: 'view',
            title: '3. إظهار رسالة خطأ وزر إعادة المحاولة',
            description: 'تتلقى الواجهة أمراً صريحاً بإظهار رسالة الخطأ المترجمة.',
            packetLabel: 'view.showError("تعذر الاتصال")',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Error Command',
              protocol: 'IWalletView',
              sizeBytes: 94,
              latencyMs: 0.3,
              content: 'this.view.showLoading(false);\nthis.view.showError("تعذر الاتصال بالخادم، أعد المحاولة");',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'اختبار الوحدة بدون شاشة (Mock View)',
        kind: 'advanced',
        summary: 'أقوى ميزة في MVP: استبدال الشاشة الحقيقية بـ MockView لاختبار المنطق في ميلي ثانية.',
        steps: [
          {
            id: 'a1',
            from: 'contract',
            to: 'presenter',
            title: '1. حقن MockView بدلاً من الشاشة الحقيقية',
            description: 'في اختبار Unit Test، نمرر كائناً وهمياً يطبق IWalletView دون تشغيل متصفح أو أندرويد.',
            packetLabel: 'new Presenter(mockView)',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Unit Test Setup',
              protocol: 'Dependency Injection',
              sizeBytes: 132,
              latencyMs: 0.2,
              content: 'const mockView = { showLoading: vi.fn(), renderBalance: vi.fn() };\nconst presenter = new WalletPresenter(mockView, fakeRepo);',
            },
          },
          {
            id: 'a2',
            from: 'presenter',
            to: 'contract',
            title: '2. التحقق من استدعاءات العقد بالترتيب',
            description: 'نتحقق برمجياً أن Presenter استدعى showLoading ثم renderBalance بالقيمة المتوقعة.',
            packetLabel: 'expect(renderBalance).called',
            packetVisual: 'binary',
            durationMs: 950,
            payload: {
              format: 'Assertion Pass',
              protocol: 'Vitest / JUnit',
              sizeBytes: 118,
              latencyMs: 1.4,
              content: 'expect(mockView.showLoading).toHaveBeenCalledWith(true);\nexpect(mockView.renderBalance).toHaveBeenCalledWith("$2,450.00");\n// PASS in 1.4ms!',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'WalletPresenter.ts',
        summary: 'تطبيق MVP احترافي باستخدام Interface Contract يضمن عزل الشاشة تماماً.',
        code: `// العقد المشترك بين الشاشة والمقدّم
export interface IWalletView {
  showLoading(active: boolean): void;
  renderBalance(formattedAmount: string): void;
  showError(message: string): void;
}

export class WalletPresenter {
  private view: IWalletView | null;
  constructor(view: IWalletView, private repo: WalletRepo) {
    this.view = view;
  }

  async onRefreshClicked(accountId: string) {
    this.view?.showLoading(true);
    try {
      const { balanceCents, currency } = await this.repo.getBalance(accountId);
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
      }).format(balanceCents / 100);
      this.view?.renderBalance(formatted);
    } catch {
      this.view?.showError('تعذر تحديث الرصيد حالياً');
    } finally {
      this.view?.showLoading(false);
    }
  }

  detachView() { this.view = null; } // منع Memory Leaks
}`,
      },
      {
        lang: 'Python',
        filename: 'wallet_presenter.py',
        summary: 'تطبيق MVP في Python باستخدام Protocol لعقد الواجهة.',
        code: `from typing import Protocol

class WalletView(Protocol):
    def show_loading(self, active: bool) -> None: ...
    def render_balance(self, text: str) -> None: ...
    def show_error(self, msg: str) -> None: ...

class WalletPresenter:
    def __init__(self, view: WalletView, repo):
        self._view = view
        self._repo = repo

    def on_refresh(self, account_id: str) -> None:
        self._view.show_loading(True)
        try:
            cents = self._repo.fetch_balance_cents(account_id)
            self._view.render_balance(f"\${cents / 100:,.2f}")
        except TimeoutError:
            self._view.show_error("انتهت مهلة الاتصال")
        finally:
            self._view.show_loading(False)`,
      },
    ],
    pros: [
      'قابلية اختبار (Testability) ممتازة لأن Presenter كود نقي لا يعتمد على إطار الواجهة.',
      'عزل تام بين View و Model، مما يمنع تضخم كود الشاشات.',
      'وضوح شديد في تتبع كل أمر يغيّر الشاشة (Explicit Imperative Calls).',
    ],
    cons: [
      'كثرة الملفات والواجهات النمطية (Boilerplate Contracts) لكل شاشة.',
      'علاقة 1-إلى-1 صارمة بين View و Presenter، وخطر Memory Leaks عند نسيان detachView().',
      'مع الشاشات التفاعلية الضخمة، تصبح الأوامر اليدوية لتحديث كل عنصر مرهقة مقارنة بـ MVVM.',
    ],
    antiPatterns: [
      {
        title: 'نسيان فصل الـ View عند تدمير الشاشة',
        detail: 'إبقاء مرجع قوي للـ Activity/Component داخل Presenter أثناء عملية Async يسبب تسرب ذاكرة أو انهيار التطبيق.',
      },
      {
        title: 'تسريب أنواع UI داخل الـ Presenter',
        detail: 'استيراد كائنات DOM أو Android Context داخل Presenter يدمّر ميزة قابلية الاختبار.',
      },
    ],
    whenToUse: [
      'التطبيقات التي لا تدعم Data Binding تفاعلي وتحتاج تغطية Unit Tests عالية جداً.',
      'ترحيل تطبيقات MVC قديمة (Legacy) تدريجياً نحو كود نظيف قابل للاختبار.',
    ],
    whenToAvoid: [
      'أطر العمل التفاعلية الحديثة (React, Jetpack Compose, SwiftUI, Flutter) حيث يتفوق MVVM أو MVI بأقل كود.',
    ],
    realWorldCompanies: [
      { name: 'Google (Android Blueprints)', usage: 'كانت المعيار المعتمد رسمياً لتطبيقات أندرويد لسنوات قبل Jetpack ViewModel.' },
      { name: 'Square', usage: 'اعتمدتها بكثافة في تطبيقات نقاط البيع لضمان دقة اختبارات الدفع.' },
    ],
    benchmark: {
      avgLatencyMs: 20,
      payloadBytes: 128,
      roundTrips: 2,
      couplingLabel: 'منخفض جداً (عبر Contract)',
      scalabilityLabel: 'ممتاز للاختبارات، متعب للشاشات الضخمة',
      learningCurve: 'متوسط',
      bestFor: 'تطبيقات تحتاج اختبارات وحدة صارمة بدون إطار Reactive',
    },
    quizzes: [
      {
        id: 'mvp-q1',
        archId: 'mvp',
        question: 'ما الفرق الجوهري بين MVP و MVC في تعامل الشاشة (View) مع النموذج (Model)؟',
        options: [
          'في MVP لا تتواصل الـ View مع الـ Model مطلقاً، بل يمر كل شيء عبر Presenter وعقد Interface',
          'في MVP تتصل الـ View بقاعدة البيانات مباشرة',
          'MVP لا تدعم اختبارات الوحدة Unit Tests',
          'في MVP يكون هناك Presenter واحد مشترك لكل شاشات التطبيق',
        ],
        correctIndex: 0,
        explanation: 'في MVP تصبح الـ View سلبية تماماً (Passive) وتتحدث فقط مع Presenter عبر Interface مما يعزلها عن الـ Model.',
      },
    ],
  },
  {
    id: 'mvvm',
    name: 'MVVM',
    fullName: 'Model - View - ViewModel',
    nameAr: 'النموذج - العرض - نموذج العرض',
    layer: 'ui',
    tagline: 'ربط بيانات تفاعلي تلقائي (Reactive Data Binding) بدون أوامر يدوية للشاشة',
    overview:
      'المعمارية الأشهر عالمياً في تطوير تطبيقات الموبايل والويب الحديثة (Android Jetpack, SwiftUI, Vue, Angular, WPF). بدلاً من أن يمسك الـ Presenter بمرجع للشاشة ويأمرها بالتحديث كما في MVP، يقوم الـ ViewModel بنشر حالة قابلة للمراقبة (Observable State) وتشترك فيها الـ View تلقائياً.',
    howItWorks: [
      'تشترك الـ View في متغيرات الحالة داخل ViewModel (مثل StateFlow / Signals / Computed Refs).',
      'عندما يتفاعل المستخدم، يستدعي دالة في ViewModel مثل viewModel.addToCart(item).',
      'ينسق الـ ViewModel مع طبقة Model/Repository ثم يحدّث الحالة المراقَبة (state.items = newItems).',
      'بفضل آلية المراقبة (Observer / Binding)، تُعيد الـ View رسم الجزء المتأثر تلقائياً دون أن يعرف الـ ViewModel بوجودها أصلاً!',
    ],
    anatomy: [
      {
        name: 'View',
        nameAr: 'الواجهة التفاعلية',
        description: 'تراقب الحالة من الـ ViewModel وتترجمها إلى عناصر مرئية؛ يمكن لعدة Views مشاركة نفس الـ ViewModel.',
      },
      {
        name: 'ViewModel',
        nameAr: 'نموذج العرض',
        description: 'يحتفظ بحالة الشاشة ويعرضها كـ Observable/Streams دون امتلاك أي مرجع للـ View.',
      },
      {
        name: 'Reactive Binder',
        nameAr: 'محرك الربط التفاعلي',
        description: 'آلية الإشعار التلقائي (StateFlow / Signals / Vue Reactivity) التي تنقل تغييرات الحالة للواجهة فوراً.',
      },
    ],
    cameraPreset: [0, 5.0, 10.2],
    nodes: [
      {
        id: 'view',
        label: 'Reactive View',
        labelAr: 'واجهة مراقِبة',
        shape: 'ui',
        position: [-4.5, 0.2, 0.8],
        color: '#38bdf8',
        role: 'مشترك في تدفق الحالة',
        responsibilities: ['الاشتراك في ViewModel State', 'إرسال أوامر المستخدم', 'التحديث التلقائي عند أي تغيير'],
      },
      {
        id: 'binder',
        label: 'Observable Stream',
        labelAr: 'ربط تفاعلي',
        shape: 'ring',
        position: [-1.4, 0.8, 0.2],
        color: '#f59e0b',
        ringRadius: 1.0,
        role: 'قناة البث التفاعلي للحالة',
        responsibilities: ['بث الحالة الجديدة للمشتركين', 'إلغاء الاشتراك تلقائياً عند الإغلاق'],
      },
      {
        id: 'viewmodel',
        label: 'ViewModel',
        labelAr: 'نموذج العرض',
        shape: 'logic',
        position: [1.6, 0.8, -0.4],
        color: '#0ea5e9',
        role: 'حافظ حالة الشاشة ومنطقها',
        responsibilities: ['إدارة uiState', 'البقاء حياً عند تدوير الشاشة', 'عدم معرفة أي تفاصيل عن الـ View'],
      },
      {
        id: 'model',
        label: 'Model / Repo',
        labelAr: 'النموذج',
        shape: 'database',
        position: [4.6, -0.2, -0.6],
        color: '#10b981',
        role: 'مصدر البيانات الحقيقي',
        responsibilities: ['جلب البيانات من API أو Cache', 'تنفيذ منطق الدومين'],
      },
    ],
    edges: [
      { id: 'e1', from: 'view', to: 'viewmodel', label: 'Commands', curveHeight: 1.4 },
      { id: 'e2', from: 'viewmodel', to: 'binder', label: 'Emit State' },
      { id: 'e3', from: 'binder', to: 'view', label: 'Auto-Bind UI', dashed: true },
      { id: 'e4', from: 'viewmodel', to: 'model', label: 'Query / Save', bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'تحديث تلقائي عبر Data Binding',
        kind: 'happy',
        summary: 'كيف يتحدث سعر السلة تلقائياً في الشاشة بمجرد تحديث الحالة في ViewModel.',
        steps: [
          {
            id: 's1',
            from: 'view',
            to: 'viewmodel',
            title: '1. إرسال أمر إضافة منتج',
            description: 'يضغط المستخدم "+1" فتستدعي الواجهة cartVM.addItem("gpu_4090").',
            packetLabel: 'addItem("gpu_4090")',
            packetVisual: 'event',
            durationMs: 850,
            payload: {
              format: 'Command',
              protocol: 'ViewModel Method',
              sizeBytes: 58,
              latencyMs: 0.2,
              content: 'cartViewModel.addItem({ sku: "gpu_4090", qty: 1 })',
            },
          },
          {
            id: 's2',
            from: 'viewmodel',
            to: 'model',
            title: '2. تحديث السلة وحساب الضريبة في Model',
            description: 'يطلب ViewModel من CartRepository حفظ التحديث وحساب المجموع والضريبة.',
            packetLabel: 'repo.addAndRecalc()',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Domain Request',
              protocol: 'Repository',
              sizeBytes: 112,
              latencyMs: 8,
              content: 'CartRepo.addItem("gpu_4090", 1)',
            },
          },
          {
            id: 's2b',
            from: 'model',
            to: 'viewmodel',
            title: '3. عودة المجموع المحدّث إلى ViewModel',
            description: 'يعيد Model السلة الجديدة (4 منتجات، المجموع $1,897.50) إلى ViewModel.',
            packetLabel: 'Cart { total: $1,897.50 }',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Domain Result',
              protocol: 'Repository Return',
              sizeBytes: 138,
              latencyMs: 4,
              content: '{\n  "itemsCount": 4,\n  "subtotal": 1650,\n  "tax": 247.5,\n  "total": 1897.5\n}',
            },
          },
          {
            id: 's3',
            from: 'viewmodel',
            to: 'binder',
            title: '4. بث الحالة الجديدة (Emit Observable)',
            description: 'يحدّث ViewModel خاصية uiState.value دون أن يستدعي أي دالة على الشاشة.',
            packetLabel: 'uiState.emit(newState)',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'StateFlow Emission',
              protocol: 'Reactive Observer',
              sizeBytes: 124,
              latencyMs: 0.5,
              content: 'uiState.next({\n  loading: false,\n  badgeCount: 4,\n  totalLabel: "$1,897.50"\n})',
            },
          },
          {
            id: 's4',
            from: 'binder',
            to: 'view',
            title: '5. إعادة تصيير تلقائية في الشاشة ✓',
            description: 'يلتقط محرك الربط التغيير ويحدّث عداد السلة والمجموع فوراً أمام المستخدم!',
            packetLabel: 'Auto UI Update ✓',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Reactive Render',
              protocol: 'Fine-Grained Binding',
              sizeBytes: 92,
              latencyMs: 1.2,
              content: 'DOM Patch: #cart-badge -> "4", #cart-total -> "$1,897.50"',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'فشل التحديث والتراجع التلقائي',
        kind: 'error',
        summary: 'بث حالة خطأ (errorState) وعرضها عبر نفس قناة المراقبة دون كسر التناسق.',
        steps: [
          {
            id: 'e1',
            from: 'viewmodel',
            to: 'model',
            title: '1. نفاذ الكمية في المخزون',
            description: 'يرفض Model إضافة المنتج لأن المخزون صفر.',
            packetLabel: 'OutOfStockError',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Domain Error',
              protocol: 'Inventory Check',
              sizeBytes: 98,
              latencyMs: 14,
              content: 'OutOfStockException: SKU "gpu_4090" has 0 units available',
            },
          },
          {
            id: 'e2',
            from: 'viewmodel',
            to: 'binder',
            title: '2. بث حالة الخطأ في الـ Stream',
            description: 'ينشر ViewModel رسالة خطأ مؤقتة مع الإبقاء على آخر سلة صالحة.',
            packetLabel: 'emit({ error: "نفد المخزون" })',
            packetVisual: 'error',
            durationMs: 850,
            isError: true,
            payload: {
              format: 'Error State',
              protocol: 'StateFlow',
              sizeBytes: 110,
              latencyMs: 0.4,
              content: '{\n  "itemsCount": 3,\n  "errorBanner": "الكمية المطلوبة غير متوفرة حالياً"\n}',
            },
          },
          {
            id: 'e3',
            from: 'binder',
            to: 'view',
            title: '3. إظهار التنبيه تلقائياً بالواجهة',
            description: 'تتفاعل الواجهة تلقائياً وتُظهر شريط التنبيه وتعيد تفعيل الزر.',
            packetLabel: 'Render Error Toast',
            packetVisual: 'error',
            durationMs: 850,
            isError: true,
            payload: {
              format: 'UI Update',
              protocol: 'Reactive Subscription',
              sizeBytes: 86,
              latencyMs: 1,
              content: 'Toast.show("الكمية المطلوبة غير متوفرة حالياً")',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'مشاركة ViewModel بين شاشتين',
        kind: 'advanced',
        summary: 'لأن ViewModel لا يعرف الـ View، يمكن لعدة شاشات (رأس الصفحة + صفحة السلة) مراقبته في وقت واحد.',
        steps: [
          {
            id: 'a1',
            from: 'viewmodel',
            to: 'binder',
            title: '1. تغيير واحد في ViewModel',
            description: 'تحديث كود الخصم في ViewModel يطلق بثاً واحداً للحالة المشتقة.',
            packetLabel: 'applyCoupon("ARCH20")',
            packetVisual: 'state',
            durationMs: 850,
            payload: {
              format: 'Computed State',
              protocol: 'Multicast Observable',
              sizeBytes: 112,
              latencyMs: 0.6,
              content: 'discount = 20%; finalTotal = computed(() => subtotal * 0.8);',
            },
          },
          {
            id: 'a2',
            from: 'binder',
            to: 'view',
            title: '2. تزامن لحظي لكل المشتركين',
            description: 'تتحدث شارة السلة العلوية وملخص الفاتورة وشاشة الدفع في نفس اللحظة تلقائياً.',
            packetLabel: 'Sync 3 Views',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'Broadcast Render',
              protocol: 'Observer Pattern',
              sizeBytes: 140,
              latencyMs: 1.5,
              content: 'Subscribers notified: [HeaderBadge, CartSummary, CheckoutBar]',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'CartViewModel.ts',
        summary: 'نموذج ViewModel تفاعلي نظيف قابل للاستخدام في React/Vue/Angular.',
        code: `type Listener<T> = (state: T) => void;

export interface CartUiState {
  itemsCount: number;
  totalLabel: string;
  loading: boolean;
  error: string | null;
}

export class CartViewModel {
  private state: CartUiState = { itemsCount: 0, totalLabel: '$0.00', loading: false, error: null };
  private listeners = new Set<Listener<CartUiState>>();

  subscribe(fn: Listener<CartUiState>) {
    this.listeners.add(fn);
    fn(this.state);
    return () => this.listeners.delete(fn);
  }

  private emit(patch: Partial<CartUiState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((fn) => fn(this.state));
  }

  async addItem(sku: string, repo: CartRepo) {
    this.emit({ loading: true, error: null });
    try {
      const cart = await repo.add(sku);
      this.emit({ loading: false, itemsCount: cart.count, totalLabel: \`$\${cart.total.toFixed(2)}\` });
    } catch (e) {
      this.emit({ loading: false, error: 'المنتج غير متوفر' });
    }
  }
}`,
      },
      {
        lang: 'Kotlin',
        filename: 'CartViewModel.kt',
        summary: 'التطبيق الرسمي لـ MVVM في Android باستخدام StateFlow.',
        code: `class CartViewModel(private val repo: CartRepository) : ViewModel() {
    private val _uiState = MutableStateFlow(CartUiState())
    val uiState: StateFlow<CartUiState> = _uiState.asStateFlow()

    fun addItem(sku: String) = viewModelScope.launch {
        _uiState.update { it.copy(loading = true, error = null) }
        runCatching { repo.add(sku) }
            .onSuccess { cart ->
                _uiState.update { it.copy(loading = false, itemsCount = cart.count, total = cart.total) }
            }
            .onFailure { err ->
                _uiState.update { it.copy(loading = false, error = err.message) }
            }
    }
}`,
      },
    ],
    pros: [
      'إزالة تامة لعقود Interface المتكررة الموجودة في MVP.',
      'الـ ViewModel لا يمسك أي مرجع للـ View، مما يقضي تقريباً على تسربات الذاكرة.',
      'يمكن مشاركة ViewModel واحد بين عدة شاشات ومكونات بسلاسة.',
    ],
    cons: [
      'تصحيح أخطاء الربط التفاعلي المعقد (Reactive Streams / Two-way Binding) قد يكون خادعاً.',
      'خطر تضخم الـ ViewModel وتحوله إلى God Object إذا لم يُقسم لحالات استخدام (Use Cases).',
    ],
    antiPatterns: [
      {
        title: 'حالات متضاربة متعددة (Multiple Scattered LiveData)',
        detail: 'وجود 8 متغيرات Observable منفصلة قد يضع الشاشة في حالة مستحيلة مثل loading=true و error!=null في نفس الوقت.',
      },
      {
        title: 'تمرير كائنات الـ UI داخل الـ ViewModel',
        detail: 'إدخال مرجع DOM أو Activity يخرق قاعدة الاستقلال التام.',
      },
    ],
    whenToUse: [
      'معظم تطبيقات Android (Jetpack) و iOS (SwiftUI) و Flutter و Vue و React المتوسطة والكبيرة.',
    ],
    whenToAvoid: [
      'المشاريع البسيطة جداً التي لا تحتاج طبقة حالة منفصلة، أو حين تحتاج تدفقاً أحادي الاتجاه صارماً جداً (استخدم MVI).',
    ],
    realWorldCompanies: [
      { name: 'Google (Android Jetpack)', usage: 'المعمارية الرسمية الموصى بها في دليل Android App Architecture.' },
      { name: 'Apple (SwiftUI)', usage: 'تعتمد نمط ObservableObject و @StateObject المتوافق مع MVVM.' },
      { name: 'Microsoft', usage: 'اخترعت نمط MVVM أصلاً لـ WPF و Silverlight و MAUI.' },
    ],
    benchmark: {
      avgLatencyMs: 14,
      payloadBytes: 124,
      roundTrips: 1,
      couplingLabel: 'منخفض جداً — ViewModel لا يعرف View',
      scalabilityLabel: 'ممتاز للشاشات التفاعلية الحديثة',
      learningCurve: 'متوسط',
      bestFor: 'تطبيقات الموبايل والويب الحديثة التفاعلية',
    },
    quizzes: [
      {
        id: 'mvvm-q1',
        archId: 'mvvm',
        question: 'كيف تتحدث الـ View عند تغير البيانات في معمارية MVVM؟',
        options: [
          'تراقب الـ View حالة Observable ينشرها ViewModel وتتحدث تلقائياً عبر Data Binding',
          'يستدعي ViewModel دالة view.setText() مباشرة عبر Interface',
          'يقوم الـ Model بتعديل DOM مباشرة',
          'يضغط المستخدم على زر تحديث الصفحة في كل مرة',
        ],
        correctIndex: 0,
        explanation: 'الـ ViewModel لا يحتفظ بمرجع للـ View؛ بل يبث الحالة عبر Observable وتلتقطها الـ View تلقائياً.',
      },
    ],
  },
  {
    id: 'mvi',
    name: 'MVI',
    fullName: 'Model - View - Intent',
    nameAr: 'الحالة الثابتة - العرض - النية',
    layer: 'ui',
    tagline: 'تدفق بيانات أحادي الاتجاه (Unidirectional Data Flow) وحالة واحدة ثابتة (Immutable State)',
    overview:
      'مستلهمة من البرمجة الوظيفية و Redux/Cycle.js، تعالج MVI مشكلة "الحالات المستحيلة" وتضارب التحديثات المتزامنة في MVVM. كل تفاعل من المستخدم يتحول إلى Intent يمر بدالة نقية (Reducer) تنتج نسخة جديدة ثابتة (Immutable) من الـ State الوحيدة للشاشة.',
    howItWorks: [
      'يُنتج تفاعل المستخدم كائن Intent صريح (مثل SearchQueryChanged("gRPC")).',
      'يستقبل الـ Processor/Store الـ Intent وينفذ التأثيرات الجانبية (مثل نداء API) عند الحاجة.',
      'تدمج دالة Reducer النقية (Pure Function) الحالة القديمة + النتيجة لإنتاج نسخة State جديدة تماماً (Immutable).',
      'تُعيد الـ View رسم نفسها كدالة مباشرة من هذه الـ State الوحيدة: UI = f(State).',
    ],
    anatomy: [
      {
        name: 'Intent',
        nameAr: 'نية المستخدم',
        description: 'حدث صريح ومغلق النوع يصف ما يريد المستخدم فعله (SubmitOrder, Retry, FilterChanged).',
      },
      {
        name: 'Reducer',
        nameAr: 'المُختزل النقي',
        description: 'دالة نقية: (OldState, Result) => NewState. لا تعدل الحالة القديمة أبداً بل تُنشئ نسخة جديدة.',
      },
      {
        name: 'Immutable Model/State',
        nameAr: 'الحالة الوحيدة الثابتة',
        description: 'مصدر الحقيقة الأوحد (Single Source of Truth) الذي يصف الشاشة بالكامل في لحظة معينة.',
      },
    ],
    cameraPreset: [0, 5.4, 9.8],
    nodes: [
      {
        id: 'view',
        label: 'View UI = f(S)',
        labelAr: 'الواجهة',
        shape: 'ui',
        position: [-3.2, 0.2, 2.2],
        color: '#38bdf8',
        role: 'عارض نقي للحالة الحالية',
        responsibilities: ['تحويل State إلى UI', 'إرسال Intents فقط'],
      },
      {
        id: 'intent',
        label: 'Intent',
        labelAr: 'نية المستخدم',
        shape: 'gateway',
        position: [-3.2, 1.5, -2.0],
        color: '#f59e0b',
        role: 'تغليف حدث المستخدم',
        responsibilities: ['تمثيل الإجراء كبيانات ثابتة', 'توحيد نقطة الدخول للتغييرات'],
      },
      {
        id: 'reducer',
        label: 'Pure Reducer',
        labelAr: 'المُختزل النقي',
        shape: 'logic',
        position: [3.0, 1.5, -2.0],
        color: '#0ea5e9',
        role: 'محرك انتقال الحالة الحتمي',
        responsibilities: ['حساب الحالة التالية بدالة نقية', 'منع الحالات المتعارضة (Race Conditions)'],
      },
      {
        id: 'state',
        label: 'Immutable State',
        labelAr: 'الحالة الثابتة',
        shape: 'ring',
        position: [3.0, 0.2, 2.2],
        color: '#10b981',
        ringRadius: 1.15,
        role: 'مصدر الحقيقة الأوحد',
        responsibilities: ['تخزين لقطة كاملة للشاشة', 'تمكين Time-Travel Debugging'],
      },
    ],
    edges: [
      { id: 'e1', from: 'view', to: 'intent', label: '1. Dispatch Intent', curveHeight: 0.6 },
      { id: 'e2', from: 'intent', to: 'reducer', label: '2. Process Action', curveHeight: 0.6 },
      { id: 'e3', from: 'reducer', to: 'state', label: '3. New Immutable State', curveHeight: 0.6 },
      { id: 'e4', from: 'state', to: 'view', label: '4. Render f(State)', curveHeight: 0.6 },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'دورة التدفق الأحادي (UDF Loop)',
        kind: 'happy',
        summary: 'شاهد الحلقة المغلقة في اتجاه واحد: View → Intent → Reducer → Immutable State → View.',
        steps: [
          {
            id: 's1',
            from: 'view',
            to: 'intent',
            title: '1. إطلاق Intent من الواجهة',
            description: 'لا تعدل الواجهة أي متغير محلي؛ بل ترسل نية LoadSearch("gRPC").',
            packetLabel: 'Intent: Search("gRPC")',
            packetVisual: 'event',
            durationMs: 850,
            payload: {
              format: 'Action / Intent',
              protocol: 'UDF Dispatch',
              sizeBytes: 62,
              latencyMs: 0.2,
              content: '{ "type": "SEARCH_SUBMITTED", "query": "gRPC" }',
            },
          },
          {
            id: 's2',
            from: 'intent',
            to: 'reducer',
            title: '2. معالجة النية في Reducer',
            description: 'يستقبل الـ Reducer الحالة السابقة مع النية ويحسب الانتقال الحتمي التالي.',
            packetLabel: 'reduce(prev, action)',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Pure Reduction',
              protocol: 'Deterministic Fn',
              sizeBytes: 118,
              latencyMs: 0.3,
              content: 'prevState: { status: "idle", items: [] }\n+ action: SEARCH_SUCCESS(["gRPC", "Protobuf"])',
            },
          },
          {
            id: 's3',
            from: 'reducer',
            to: 'state',
            title: '3. إنتاج لقطة State جديدة ثابتة',
            description: 'لا يُعدّل الكائن القديم؛ يُنشأ كائن State جديد تماماً يضمن عدم تداخل الخيوط.',
            packetLabel: 'State v2 (Immutable)',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'Immutable Snapshot',
              protocol: 'Single Source of Truth',
              sizeBytes: 146,
              latencyMs: 0.4,
              content: '{\n  "version": 2,\n  "status": "success",\n  "query": "gRPC",\n  "results": ["gRPC", "Protobuf"],\n  "error": null\n}',
            },
          },
          {
            id: 's4',
            from: 'state',
            to: 'view',
            title: '4. تصيير الشاشة من اللقطة الوحيدة',
            description: 'تقوم الـ View برسم الشاشة بالكامل بناءً على State v2 بدقة متناهية.',
            packetLabel: 'render(State v2)',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Declarative UI',
              protocol: 'UI = f(State)',
              sizeBytes: 108,
              latencyMs: 1.1,
              content: 'Rendered 2 result cards — Loading spinner automatically removed',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'منع الحالات المستحيلة عند الخطأ',
        kind: 'error',
        summary: 'كيف تمنع الحالة الموحدة ظهور شاشة تحميل + رسالة خطأ + نتائج قديمة معاً.',
        steps: [
          {
            id: 'e1',
            from: 'intent',
            to: 'reducer',
            title: '1. وصول نتيجة فشل البحث',
            description: 'يصل الحدث SEARCH_FAILED إلى نفس الـ Reducer النقي.',
            packetLabel: 'SEARCH_FAILED(503)',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Failure Result',
              protocol: 'Side-Effect Callback',
              sizeBytes: 88,
              latencyMs: 15,
              content: '{ "type": "SEARCH_FAILED", "code": 503, "msg": "Service Busy" }',
            },
          },
          {
            id: 'e2',
            from: 'reducer',
            to: 'state',
            title: '2. انتقال ذري لحالة الخطأ (Sealed State)',
            description: 'يستبدل الـ Reducer الحالة بـ status: "error" ذرياً فينعدم أي تعارض.',
            packetLabel: 'State: Error(503)',
            packetVisual: 'error',
            durationMs: 900,
            isError: true,
            payload: {
              format: 'Discriminated Union',
              protocol: 'Type-Safe State',
              sizeBytes: 112,
              latencyMs: 0.2,
              content: '{\n  "status": "error",\n  "message": "الخادم مشغول، حاول مجدداً",\n  "retryable": true\n}',
            },
          },
          {
            id: 'e3',
            from: 'state',
            to: 'view',
            title: '3. عرض حالة الخطأ النظيفة',
            description: 'ترسم الواجهة شاشة الخطأ وزر إعادة المحاولة بثقة تامة.',
            packetLabel: 'render(ErrorState)',
            packetVisual: 'error',
            durationMs: 850,
            isError: true,
            payload: {
              format: 'UI Render',
              protocol: 'UI = f(ErrorState)',
              sizeBytes: 96,
              latencyMs: 0.9,
              content: 'Screen shows strictly ErrorView with Retry Intent button',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'تصحيح السفر عبر الزمن (Time-Travel)',
        kind: 'advanced',
        summary: 'بسبب ثبات الحالة (Immutability)، يمكن حفظ سجل اللقطات والرجوع لأي لحظة لإعادة إنتاج أي خطأ.',
        steps: [
          {
            id: 'a1',
            from: 'reducer',
            to: 'state',
            title: '1. تسجيل سجل الانتقالات (State History)',
            description: 'كل State v1, v2, v3 محفوظة كمصفوفة لقطات نقية دون تعديل.',
            packetLabel: 'History [v1 -> v2 -> v3]',
            packetVisual: 'binary',
            durationMs: 950,
            payload: {
              format: 'Redux DevTools Log',
              protocol: 'State Snapshot Diff',
              sizeBytes: 240,
              latencyMs: 0.5,
              content: 'v1: Idle\nv2: Loading(query="gRPC")\nv3: Success(2 items) <-- Rewind here!',
            },
          },
          {
            id: 'a2',
            from: 'state',
            to: 'view',
            title: '2. إعادة تشغيل اللقطة على الشاشة',
            description: 'يمكن للمطور القفز بين اللقطات ورؤية الشاشة تتغير فوراً لتشخيص العلة في ثوانٍ.',
            packetLabel: 'Replay v2 on View',
            packetVisual: 'stream',
            durationMs: 900,
            payload: {
              format: 'Deterministic Replay',
              protocol: 'Time-Travel Debug',
              sizeBytes: 112,
              latencyMs: 0.8,
              content: 'Replaying snapshot v2 reproduces exact UI state 100% deterministically',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'searchReducer.ts',
        summary: 'تطبيق MVI باستخدام Discriminated Unions و Pure Reducer في TypeScript/React.',
        code: `// 1. Immutable Single State
export type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; query: string }
  | { status: 'success'; query: string; items: string[] }
  | { status: 'error'; message: string };

// 2. Explicit Intents / Actions
export type SearchIntent =
  | { type: 'SUBMIT'; query: string }
  | { type: 'LOADED'; items: string[] }
  | { type: 'FAILED'; message: string };

// 3. Pure Reducer (Deterministic)
export function searchReducer(state: SearchState, intent: SearchIntent): SearchState {
  switch (intent.type) {
    case 'SUBMIT':
      return { status: 'loading', query: intent.query };
    case 'LOADED':
      return state.status === 'loading'
        ? { status: 'success', query: state.query, items: intent.items }
        : state;
    case 'FAILED':
      return { status: 'error', message: intent.message };
  }
}`,
      },
      {
        lang: 'Kotlin',
        filename: 'SearchMviStore.kt',
        summary: 'تطبيق MVI في Jetpack Compose باستخدام Sealed Interfaces.',
        code: `sealed interface SearchIntent {
    data class Submit(val query: String) : SearchIntent
}

sealed interface SearchState {
    data object Idle : SearchState
    data class Loading(val query: String) : SearchState
    data class Success(val items: List<String>) : SearchState
    data class Error(val reason: String) : SearchState
}

fun reduce(state: SearchState, intent: SearchIntent): SearchState = when (intent) {
    is SearchIntent.Submit -> SearchState.Loading(intent.query)
}`,
      },
    ],
    pros: [
      'القضاء شبه التام على أخطاء تزامن الحالة (Race Conditions) والحالات المستحيلة.',
      'تتبع أخطاء مذهل (Time-Travel Debugging) لأن كل تغيير موثّق كحدث نقي.',
      'تناغم مثالي مع الواجهات التصريحية الحديثة (React, Jetpack Compose, SwiftUI).',
    ],
    cons: [
      'كود أكثر للعمليات البسيطة (كتابة Intent + Result + Reducer لكل إجراء).',
      'نسخ كائنات State الضخمة باستمرار قد يسبب عبئاً إذا لم تُصمم البنية بعناية.',
    ],
    antiPatterns: [
      {
        title: 'تعديل الحالة مباشرة داخل الـ Reducer (Mutation)',
        detail: 'كتابة state.items.push(x) بدلاً من إنشاء نسخة جديدة يكسر الـ Immutability ويمنع إعادة التصيير.',
      },
      {
        title: 'وضع أحداث المرة الواحدة (Toast/Navigation) كحالة دائمة',
        detail: 'قد يتكرر ظهور رسالة التنبيه عند تدوير الشاشة إن لم تُعالج كـ One-off Side Effect.',
      },
    ],
    whenToUse: [
      'شاشات معقدة الحالة (لوحات تداول، نماذج متعددة الخطوات، تطبيقات دفع، مشغلات وسائط).',
      'تطبيقات React (Redux/useReducer) و Jetpack Compose و Flutter (BLoC).',
    ],
    whenToAvoid: [
      'صفحات عرض ثابتة أو نماذج CRUD بسيطة جداً حيث تكون التكلفة الإضافية غير مبررة.',
    ],
    realWorldCompanies: [
      { name: 'Airbnb', usage: 'طوّرت مكتبة Mavericks (MvRx) المبنية على MVI لتطبيقات أندرويد.' },
      { name: 'Meta / React Ecosystem', usage: 'فلسفة Flux/Redux والتدفق الأحادي هي العمود الفقري لتطبيقات الويب الحديثة.' },
      { name: 'Spotify', usage: 'طوّرت إطار Mobius المبني على نفس مبادئ UDF/MVI.' },
    ],
    benchmark: {
      avgLatencyMs: 12,
      payloadBytes: 146,
      roundTrips: 1,
      couplingLabel: 'شبه معدوم — تدفق دائري حتمي',
      scalabilityLabel: 'ممتاز جداً للشاشات شديدة التعقيد',
      learningCurve: 'متوسط إلى متقدم',
      bestFor: 'الواجهات المعقدة وتطبيقات الدفع والتداول والـ Real-time',
    },
    quizzes: [
      {
        id: 'mvi-q1',
        archId: 'mvi',
        question: 'ما القاعدة الذهبية التي يجب أن تلتزم بها دالة Reducer في معمارية MVI؟',
        options: [
          'أن تكون دالة نقية (Pure Function) لا تعدّل الحالة القديمة بل تُنتج نسخة Immutable جديدة',
          'أن تتصل مباشرة بقاعدة البيانات وتفتح Sockets',
          'أن تغيّر عناصر HTML مباشرة بالـ DOM',
          'أن تسمح بتدفق البيانات في الاتجاهين العشوائيين',
        ],
        correctIndex: 0,
        explanation: 'نقاء الـ Reducer وثبات الحالة (Immutability) هما سر الحتمية والاختبار السهل والـ Time-Travel Debugging في MVI.',
      },
    ],
  },
  {
    id: 'clean',
    name: 'Clean Architecture',
    fullName: 'Clean / Hexagonal Architecture',
    nameAr: 'المعمارية النظيفة (الطبقات المتحدة المركز)',
    layer: 'ui',
    tagline: 'عزل منطق العمل الجوهري في القلب وعكس التبعيات نحو الداخل (Dependency Rule)',
    overview:
      'ابتكرها Robert C. Martin (Uncle Bob) وتتشابه جوهرياً مع المعمارية السداسية (Hexagonal / Ports & Adapters). قاعدتها الذهبية: جميع الأسهم والتبعيات تتجه نحو الداخل فقط؛ فالقلب (Entities & Use Cases) لا يعرف شيئاً عن نوع قاعدة البيانات أو إطار الويب أو الواجهة.',
    howItWorks: [
      'يصل الطلب الخارجي إلى طبقة Frameworks & Drivers (مثل HTTP Controller أو شاشة React).',
      'يحوّل المحوّل (Interface Adapter) بيانات الطلب إلى مدخل نقي ويستدعي حالة الاستخدام (Use Case).',
      'ينفذ الـ Use Case قواعد العمل بالتعاون مع الـ Entities، ويطلب التخزين عبر واجهة مجردة (Repository Interface) معرّفة بالداخل.',
      'يقوم تطبيق خارجي (PostgreSQL Adapter) بتنفيذ تلك الواجهة عبر مبدأ عكس التبعية (Dependency Inversion).',
    ],
    anatomy: [
      {
        name: 'Entities (Core)',
        nameAr: 'الكيانات الجوهرية',
        description: 'قواعد العمل الأساسية للمؤسسة؛ تبقى صالحة حتى لو غيرت التطبيق كله من ويب إلى CLI.',
      },
      {
        name: 'Use Cases',
        nameAr: 'حالات الاستخدام',
        description: 'منطق التطبيق الخاص بكل عملية (مثل TransferMoneyUseCase)؛ ينسّق الكيانات عبر Interfaces.',
      },
      {
        name: 'Interface Adapters',
        nameAr: 'المحوّلات والمنافذ',
        description: 'Controllers و Presenters و Repository Implementations التي تترجم بين صيغة الداخل والعالم الخارجي.',
      },
      {
        name: 'Frameworks & DB',
        nameAr: 'الأطر والتفاصيل الخارجية',
        description: 'تفاصيل قابلة للاستبدال (PostgreSQL, Express, React, gRPC) تعيش في الحلقة الأبعد.',
      },
    ],
    cameraPreset: [0, 6.2, 10.6],
    nodes: [
      {
        id: 'outer_ring',
        label: 'Frameworks & DB',
        labelAr: 'الإطار وقاعدة البيانات',
        shape: 'ring',
        position: [0, -0.5, 0],
        color: '#64748b',
        ringRadius: 4.1,
        role: 'الحلقة الخارجية (تفاصيل قابلة للاستبدال)',
        responsibilities: ['HTTP Server / UI Framework', 'PostgreSQL / Redis Drivers'],
      },
      {
        id: 'adapters_ring',
        label: 'Interface Adapters',
        labelAr: 'المحوّلات (Adapters)',
        shape: 'ring',
        position: [0, 0.1, 0],
        color: '#f59e0b',
        ringRadius: 2.9,
        role: 'طبقة الترجمة بين الداخل والخارج',
        responsibilities: ['تحويل HTTP DTO إلى Domain Input', 'تنفيذ Repository Ports'],
      },
      {
        id: 'usecase_ring',
        label: 'Use Cases',
        labelAr: 'حالات الاستخدام',
        shape: 'ring',
        position: [0, 0.7, 0],
        color: '#38bdf8',
        ringRadius: 1.8,
        role: 'منطق التطبيق وتدفق العمليات',
        responsibilities: ['تنسيق قواعد العمل', 'تعريف Port Interfaces للخارج'],
      },
      {
        id: 'entities',
        label: 'Domain Entities',
        labelAr: 'قلب الدومين',
        shape: 'logic',
        position: [0, 1.4, 0],
        color: '#10b981',
        role: 'القلب المعزول 100%',
        responsibilities: ['قواعد العمل الجوهرية', 'صفر تبعيات خارجية (Zero Imports)'],
      },
      {
        id: 'http_in',
        label: 'HTTP / UI',
        labelAr: 'واجهة خارجية',
        shape: 'client',
        position: [-4.9, 0.4, 1.0],
        color: '#38bdf8',
        role: 'بوابة الدخول الخارجية',
        responsibilities: ['استقبال الطلبات من العالم الخارجي'],
      },
      {
        id: 'pg_out',
        label: 'Postgres Adapter',
        labelAr: 'منفذ التخزين',
        shape: 'database',
        position: [4.9, -0.2, 1.0],
        color: '#f59e0b',
        role: 'تنفيذ فعلي لـ Repository Port',
        responsibilities: ['حفظ واسترجاع البيانات دون تسريب SQL للداخل'],
      },
    ],
    edges: [
      { id: 'e1', from: 'http_in', to: 'adapters_ring', label: 'Raw Request' },
      { id: 'e2', from: 'adapters_ring', to: 'usecase_ring', label: 'Input DTO' },
      { id: 'e3', from: 'usecase_ring', to: 'entities', label: 'Domain Rules', bidirectional: true },
      { id: 'e4', from: 'usecase_ring', to: 'pg_out', label: 'Port Interface (DIP)', dashed: true, bidirectional: true },
    ],
    scenarios: [
      {
        id: 'happy',
        label: 'قاعدة التبعية نحو الداخل',
        kind: 'happy',
        summary: 'شاهد رحلة عملية تحويل مالي من الخارج إلى قلب الدومين المعزول ثم عبر Port إلى قاعدة البيانات.',
        steps: [
          {
            id: 's1',
            from: 'http_in',
            to: 'adapters_ring',
            title: '1. دخول الطلب للـ Adapter الخارجي',
            description: 'يستلم Controller طلب HTTP ويحوله إلى كائن بسيط لا يعرف شيئاً عن Express أو HTTP.',
            packetLabel: 'POST /transfer -> DTO',
            packetVisual: 'json',
            durationMs: 900,
            payload: {
              format: 'HTTP -> Clean DTO',
              protocol: 'Adapter Translation',
              sizeBytes: 152,
              latencyMs: 2,
              content: 'TransferInput {\n  fromId: "acc_1",\n  toId: "acc_2",\n  amount: 500\n}',
            },
          },
          {
            id: 's2',
            from: 'adapters_ring',
            to: 'usecase_ring',
            title: '2. تشغيل TransferMoneyUseCase',
            description: 'تتحكم حالة الاستخدام في خطوات التحويل وتعتمد فقط على واجهة IAccountRepo.',
            packetLabel: 'execute(TransferInput)',
            packetVisual: 'state',
            durationMs: 900,
            payload: {
              format: 'Use Case Boundary',
              protocol: 'Inward Dependency',
              sizeBytes: 116,
              latencyMs: 1,
              content: 'transferUseCase.execute(input) // Zero framework imports!',
            },
          },
          {
            id: 's3',
            from: 'usecase_ring',
            to: 'entities',
            title: '3. تطبيق قواعد العمل داخل Entity',
            description: 'يتحقق كيان Account من كفاية الرصيد وقانونية التحويل بلغة برمجة صافية.',
            packetLabel: 'account.debit(500)',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'Domain Entity Invariant',
              protocol: 'Core Logic',
              sizeBytes: 88,
              latencyMs: 0.3,
              content: 'if (this.balance < amount) throw new InsufficientFundsError();\nthis.balance -= amount;',
            },
          },
          {
            id: 's4',
            from: 'usecase_ring',
            to: 'pg_out',
            title: '4. الحفظ عبر عكس التبعية (DIP Port)',
            description: 'ينادي Use Case واجهة IAccountRepo.save() فيُنفّذ PostgresAdapter الاستعلام الفعلي.',
            packetLabel: 'IAccountRepo.save()',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'Dependency Inversion',
              protocol: 'Port -> Postgres Adapter',
              sizeBytes: 164,
              latencyMs: 9,
              content: '// UseCase depends on Interface\n// PostgresRepo implements Interface\nUPDATE accounts SET balance = 1500 WHERE id = \'acc_1\';',
            },
          },
          {
            id: 's5',
            from: 'pg_out',
            to: 'usecase_ring',
            title: '5. تأكيد الحفظ وعودة النتيجة لحالة الاستخدام',
            description: 'يعيد منفذ التخزين تأكيد التحديث عبر نفس الواجهة دون كشف تفاصيل SQL للداخل.',
            packetLabel: 'Repo Saved ACK',
            packetVisual: 'state',
            durationMs: 800,
            payload: {
              format: 'Port Return',
              protocol: 'Clean Boundary',
              sizeBytes: 76,
              latencyMs: 1.2,
              content: 'AccountSaved { id: "acc_1", newBalance: 1500 }',
            },
          },
          {
            id: 's6',
            from: 'usecase_ring',
            to: 'adapters_ring',
            title: '6. تحويل النتيجة لرد HTTP عبر Adapter',
            description: 'تسلّم حالة الاستخدام مخرجاً نقياً (Output DTO) ليحوله الـ Adapter إلى JSON.',
            packetLabel: 'Output DTO -> JSON',
            packetVisual: 'state',
            durationMs: 800,
            payload: {
              format: 'Output Boundary',
              protocol: 'Adapter Presenter',
              sizeBytes: 98,
              latencyMs: 0.6,
              content: 'TransferOutput { status: "OK", remainingBalance: 1500 }',
            },
          },
          {
            id: 's7',
            from: 'adapters_ring',
            to: 'http_in',
            title: '7. وصول إيصال التحويل للمستخدم ✓',
            description: 'تصل استجابة 200 OK للواجهة الخارجية بعد رحلة نظيفة معزولة بالكامل!',
            packetLabel: '200 OK (Balance: $1,500) ✓',
            packetVisual: 'json',
            durationMs: 850,
            payload: {
              format: 'HTTP 200 JSON',
              protocol: 'Clean Response',
              sizeBytes: 124,
              latencyMs: 2,
              content: '{ "transferred": 500, "remainingBalance": 1500, "status": "SUCCESS" }',
            },
          },
        ],
      },
      {
        id: 'error',
        label: 'خرق قاعدة التبعية (Violation)',
        kind: 'error',
        summary: 'ما يحدث عند استيراد مكتبة قاعدة البيانات داخل Domain Entity: ينهار العزل فوراً.',
        steps: [
          {
            id: 'e1',
            from: 'entities',
            to: 'pg_out',
            title: '1. خطأ: استيراد ORM داخل القلب!',
            description: 'استيراد Prisma/TypeORM داخل Entity يربط قواعد العمل بالقاعدة ويستحيل معه الاختبار السريع.',
            packetLabel: 'ILLEGAL: import prisma',
            packetVisual: 'error',
            durationMs: 1000,
            isError: true,
            payload: {
              format: 'Architecture Violation',
              protocol: 'Dependency Rule Broken',
              sizeBytes: 130,
              latencyMs: 0,
              content: '❌ VIOLATION: Domain Entity imported outer-layer driver "@prisma/client"',
            },
          },
          {
            id: 'e2',
            from: 'pg_out',
            to: 'usecase_ring',
            title: '2. التصحيح: قلب السهم بـ Interface',
            description: 'نعرف واجهة AccountRepository في الداخل ونحقن تطبيق Prisma من الخارج.',
            packetLabel: 'FIX: Inversion via Port',
            packetVisual: 'state',
            durationMs: 950,
            payload: {
              format: 'Clean Fix',
              protocol: 'DIP Restored',
              sizeBytes: 120,
              latencyMs: 0.4,
              content: '✅ Core defines interface AccountRepo;\n✅ Outer layer implements PrismaAccountRepo implements AccountRepo;',
            },
          },
        ],
      },
      {
        id: 'advanced',
        label: 'تبديل قاعدة البيانات بلا تعديل بالقلب',
        kind: 'advanced',
        summary: 'قوة Clean Architecture الحقيقية: استبدال PostgreSQL بـ MongoDB أو InMemory للاختبار دون لمس سطر واحد في الدومين.',
        steps: [
          {
            id: 'a1',
            from: 'usecase_ring',
            to: 'pg_out',
            title: '1. استبدال المحوّل الخارجي فقط',
            description: 'نبدّل PostgresAdapter بـ DynamoDbAdapter أو InMemoryRepo عند التهيئة (Composition Root).',
            packetLabel: 'Swap Adapter: InMemory',
            packetVisual: 'stream',
            durationMs: 950,
            payload: {
              format: 'Plugin Architecture',
              protocol: 'Composition Root',
              sizeBytes: 142,
              latencyMs: 0.5,
              content: '// Zero lines changed in Entities or UseCases!\nconst useCase = new TransferMoneyUseCase(new InMemoryAccountRepo());',
            },
          },
          {
            id: 'a2',
            from: 'usecase_ring',
            to: 'entities',
            title: '2. تشغيل 500 اختبار دومين في 40ms',
            description: 'لأن القلب لا يحتاج شبكة أو قاعدة بيانات، تعمل كل اختبارات قواعد العمل بسرعة البرق.',
            packetLabel: '500 Tests PASS (40ms)',
            packetVisual: 'binary',
            durationMs: 900,
            payload: {
              format: 'Test Suite Speed',
              protocol: 'Pure Unit Tests',
              sizeBytes: 98,
              latencyMs: 40,
              content: '✓ 500 domain & use-case specs passed in 40ms (0 DB connections)',
            },
          },
        ],
      },
    ],
    codeExamples: [
      {
        lang: 'TypeScript',
        filename: 'TransferMoneyUseCase.ts',
        summary: 'القلب (Entity + Port + UseCase) خالٍ تماماً من أي مكتبة خارجية.',
        code: `// 1. Entity (الطبقة الداخلية — صفر تبعيات خارجية)
export class BankAccount {
  constructor(public readonly id: string, private balance: number) {}
  debit(amount: number) {
    if (amount <= 0 || amount > this.balance) throw new Error('رصيد غير كافٍ');
    this.balance -= amount;
  }
  getBalance() { return this.balance; }
}

// 2. Port Interface (معرّفة في الداخل)
export interface AccountRepository {
  findById(id: string): Promise<BankAccount>;
  save(account: BankAccount): Promise<void>;
}

// 3. Use Case (يعتمد فقط على الـ Interface)
export class TransferMoneyUseCase {
  constructor(private readonly repo: AccountRepository) {}

  async execute(fromId: string, amount: number) {
    const account = await this.repo.findById(fromId);
    account.debit(amount);
    await this.repo.save(account);
  }
}`,
      },
      {
        lang: 'Go',
        filename: 'transfer_usecase.go',
        summary: 'تطبيق Clean/Hexagonal في Go باستخدام Interfaces الضمنية.',
        code: `package domain

import "errors"

type AccountRepo interface {
    FindByID(id string) (*Account, error)
    Save(acc *Account) error
}

type TransferUseCase struct {
    repo AccountRepo // Dependency Inversion
}

func (u *TransferUseCase) Execute(fromID string, amount int64) error {
    acc, err := u.repo.FindByID(fromID)
    if err != nil {
        return err
    }
    if acc.Balance < amount {
        return errors.New("insufficient funds")
    }
    acc.Balance -= amount
    return u.repo.Save(acc)
}`,
      },
    ],
    pros: [
      'استقلالية تامة لمنطق العمل عن أطر العمل وقواعد البيانات وواجهات الاستخدام.',
      'عمر افتراضي طويل للكود وسهولة فائقة في اختبار قواعد العمل الحرجة.',
      'يمكن دمجها بسهولة مع MVVM أو Microservices.',
    ],
    cons: [
      'تعقيد وهيكلة مجلدات وملفات Mapper/DTO كثيرة في البداية (Over-engineering للمشاريع الصغيرة).',
      'تحتاج انضباطاً من الفريق حتى لا تتحول لطبقات شكلية تمرر البيانات بلا قيمة.',
    ],
    antiPatterns: [
      {
        title: 'Anemic Domain Model',
        detail: 'تحويل الـ Entities إلى مجرد هياكل بيانات فارغة ووضع كل القواعد في خدمات متناثرة.',
      },
      {
        title: 'Clean Architecture لتطبيق CRUD بسيط',
        detail: 'بناء 4 طبقات و 5 Mappers لمجرد حفظ قراءة سجل بسيط يبطئ الفريق بلا فائدة.',
      },
    ],
    whenToUse: [
      'الأنظمة البنكية والمالية والطبية والتجارية التي تعيش لسنوات طويلة وتملك قواعد عمل غنية ومعقدة.',
      'المشاريع التي قد تضطر لتغيير قاعدة البيانات أو إطار الواجهة أو دعم عدة قنوات (REST + gRPC + CLI).',
    ],
    whenToAvoid: [
      'نماذج سريعة (Hackathons / MVPs) أو خدمات CRUD صغيرة جداً بعمر قصير.',
    ],
    realWorldCompanies: [
      { name: 'Netflix', usage: 'تعتمد مبادئ Hexagonal/Clean في العديد من خدمات Java الداخلية لعزل الدومين.' },
      { name: 'Uber', usage: 'تطبق فصل الدومين والـ Adapters في خدمات التسعير والرحلات المعقدة.' },
    ],
    benchmark: {
      avgLatencyMs: 12,
      payloadBytes: 152,
      roundTrips: 1,
      couplingLabel: 'الأدنى إطلاقاً (عزل كامل للدومين)',
      scalabilityLabel: 'ممتاز للمشاريع طويلة الأمد',
      learningCurve: 'متقدم',
      bestFor: 'الأنظمة ذات قواعد العمل المعقدة وعمر التشغيل الطويل',
    },
    quizzes: [
      {
        id: 'clean-q1',
        archId: 'clean',
        question: 'ما هو نص "قاعدة التبعية" (The Dependency Rule) في Clean Architecture؟',
        options: [
          'تبعيات الكود المصدر يجب أن تتجه دائماً نحو الداخل فقط، فالطبقات الداخلية لا تعرف شيئاً عن الخارجية',
          'قاعدة البيانات يجب أن تكون في الدائرة المركزية الأعمق',
          'الواجهات يجب أن تستدعي قاعدة البيانات مباشرة لتقليل الطبقات',
          'يجب استخدام لغة برمجة مختلفة لكل طبقة',
        ],
        correctIndex: 0,
        explanation: 'الدوائر الداخلية (Entities و Use Cases) معزولة تماماً عن التفاصيل الخارجية عبر Dependency Inversion.',
      },
    ],
  },
]
