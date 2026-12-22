import type { QuizQuestion } from '../types'

export const UI_QUIZZES: Record<string, QuizQuestion[]> = {
  mvc: [
    // EASY (3)
    {
      id: 'mvc-e1',
      archId: 'mvc',
      difficulty: 'easy',
      category: 'concept',
      question: 'في تشبيه المطعم لمعمارية MVC، أي طبقة تمثل «المطبخ» المسؤول عن البيانات وقواعد العمل؟',
      hint: 'تذكّر: النادل ينقل الطلب، الصحن للعرض، والمطبخ هو مكان المكونات والطبخ الفعلي.',
      options: ['View (طبقة العرض)', 'Controller (المتحكم)', 'Model (النموذج)', 'Browser (المتصفح)'],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: الـ View تمثل «الصحن وطريقة التقديم» التي يراها المستخدم فقط، ولا تحضّر البيانات.',
        'خطأ: الـ Controller يمثل «النادل» الذي يستلم الطلب ويوجهه فقط.',
        'صحيح! الـ Model هو قلب البيانات وقواعد العمل والتعامل مع قاعدة البيانات، تماماً كالمطبخ.',
        'خطأ: المتصفح هو العميل (الزبون) الذي يرسل الطلب ويرى النتيجة النهائية.',
      ],
      explanation: 'في MVC، الـ Model يملك البيانات وقواعد العمل، و Controller ينسّق الطلبات، و View تعرض النتيجة.',
    },
    {
      id: 'mvc-e2',
      archId: 'mvc',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما هي الوظيفة الأساسية لطبقة View في معمارية MVC؟',
      hint: 'فكّر في الكلمة الإنجليزية View (مشاهدة/عرض).',
      options: [
        'عرض البيانات للمستخدم وتصيير الشاشة (HTML/UI) فقط دون منطق عمل معقد',
        'تنفيذ استعلامات SQL وحذف الجداول مباشرة',
        'إدارة اتصالات الشبكة وتشفير كلمات المرور',
        'استقبال طلبات HTTP وتوجيهها لبقية الطبقات',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! وظيفة View هي إظهار البيانات بشكل واضح ومرتب للمستخدم فحسب.',
        'خطأ: استعلامات SQL من اختصاص طبقة Model/Repository وليست من اختصاص الشاشة.',
        'خطأ: الأمان والتشفير يعيشان في طبقات الخدمات والمصادقة بالخلفية.',
        'خطأ: استقبال طلبات HTTP وتوجيهها هو دور Controller.',
      ],
      explanation: 'إبقاء طبقة View مخصصة للعرض فقط يجعل تعديل التصميم سهلاً دون كسر منطق العمل.',
    },
    {
      id: 'mvc-e3',
      archId: 'mvc',
      difficulty: 'easy',
      category: 'concept',
      question: 'أين تنتشر معمارية MVC بشكل أساسي وكبير حتى اليوم؟',
      hint: 'فكّر في أطر عمل الويب الشهيرة مثل Laravel و Django و Ruby on Rails.',
      options: [
        'في تصميم شرائح المعالجات الفيزيائية فقط',
        'في تطبيقات الويب التقليدية وأطر العمل مثل Laravel و Ruby on Rails و ASP.NET MVC',
        'في شبكات البلوكشين بدلاً من JSON-RPC',
        'في قواعد البيانات العلائقية فقط',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: MVC نمط معماري برمجي للواجهات وتطبيقات الويب وليس للعتاد.',
        'صحيح! ما زالت MVC العمود الفقري لأكبر أطر تطبيقات الويب مثل Laravel و Rails و ASP.NET MVC.',
        'خطأ: البلوكشين تستخدم JSON-RPC للتواصل مع العقد، وهي طبقة تواصل مختلفة تماماً.',
        'خطأ: قواعد البيانات طبقة تخزين وليست إطار واجهات.',
      ],
      explanation: 'MVC بسيطة ومنظمة ومثالية لتطبيقات الويب متعددة الصفحات (Server-Side Rendered).',
    },
    // MEDIUM (2)
    {
      id: 'mvc-m1',
      archId: 'mvc',
      difficulty: 'medium',
      category: 'trace',
      question: 'أرسل مستخدم طلب إنشاء طلبية بكمية سالبة (-3) في تطبيق MVC. ما التصرف الصحيح هندسياً؟',
      hint: 'هل نحتاج إزعاج قاعدة البيانات إذا كان المدخل خاطئاً بوضوح من البداية؟',
      options: [
        'حفظها في قاعدة البيانات أولاً ثم حذفها لاحقاً',
        'رفض الطلب مبكراً داخل Controller وإرجاع 422 Validation Error للـ View دون لمس قاعدة البيانات',
        'ترك الـ View تعدّل جدول قاعدة البيانات مباشرة',
        'إغلاق الخادم وإعادة تشغيله',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: حفظ بيانات فاسدة في قاعدة البيانات يفسد سلامة السجلات ويهدر الموارد.',
        'صحيح! التحقق الأولي في Controller يحمي Model وقاعدة البيانات ويعيد خطأ 422 واضحاً للشاشة فوراً.',
        'خطأ: الـ View لا تتصل بقاعدة البيانات نهائياً في MVC.',
        'خطأ: أخطاء مدخلات المستخدم (4xx) حالة طبيعية تعالج برسالة واضحة.',
      ],
      explanation: 'التحقق المبكر عند بوابة الـ Controller يحمي طبقة Model وقاعدة البيانات ويعطي استجابة فورية.',
    },
    {
      id: 'mvc-m2',
      archId: 'mvc',
      difficulty: 'medium',
      category: 'trace',
      question: 'ما الترتيب الصحيح لرحلة عرض صفحة تفاصيل الطلب #42 في تطبيق ويب MVC؟',
      hint: 'تتبع الخطوات من نقرة المستخدم حتى عودة HTML جاهزاً للشاشة.',
      options: [
        'User → View → Database → Controller → User',
        'Database → User → Controller → View',
        'User → Controller → Model → Database → Model → View → User',
        'User → Model → Controller → View',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: في MVC الويب يستقبل Controller الطلب أولاً وليس View، ولا تتصل View بقاعدة البيانات.',
        'خطأ: قاعدة البيانات لا تبدأ الطلب؛ المستخدم هو من يطلق الطلب.',
        'صحيح! يستلم Controller الطلب ← يسأل Model ← يستعلم من DB ويعيد السجل ← يمرر للـ View ← تعود الصفحة للمستخدم.',
        'خطأ: نقطة الدخول في MVC هي Controller وليس Model مباشرة.',
      ],
      explanation: 'في تطبيقات الويب MVC يدخل الطلب عبر Controller الذي ينسّق بين Model و View ويعيد الرد الكامل.',
    },
    // HARD (2)
    {
      id: 'mvc-h1',
      archId: 'mvc',
      difficulty: 'hard',
      category: 'code',
      question: 'افحص مقتطف الكود التالي داخل OrderController. ما المشكلة المعمارية الصارخة فيه؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `class OrderController {
  async checkout(req, res) {
    const items = await db.raw('SELECT * FROM cart WHERE uid=' + req.user.id);
    let total = 0;
    for (const i of items) total += i.price * 1.15 - (i.vip ? 10 : 0);
    await stripe.charges.create({ amount: total * 100 });
    await mailer.send(req.user.email, 'Receipt: ' + total);
    res.render('done', { total });
  }
}`,
      },
      hint: 'عدّ المسؤوليات المحشورة داخل دالة واحدة في Controller، ولاحظ الاستعلام المباشر لقاعدة البيانات!',
      options: [
        'مشكلة Massive/Fat Controller: خلط استعلامات DB وحسابات الضريبة والدفع والإيميل داخل Controller بدلاً من Model/Services',
        'استخدام كلمة async/await ممنوع داخل MVC',
        'عدم استخدام GraphQL بدلاً من render',
        'الكود مثالي تماماً ولا يحتوي على أي مشكلة معمارية',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! بالإضافة لثغرة SQL Injection، حشر حسابات الضريبة والدفع والإيميل في Controller يجعل إعادة استخدامها واختبارها مستحيلاً.',
        'خطأ: async/await قياسية وممتازة للتعامل مع العمليات غير المتزامنة.',
        'خطأ: res.render طريقة طبيعية في MVC الويب وليست المشكلة هنا.',
        'خطأ: الكود يجمع 5 مسؤوليات مختلفة مع ثغرة SQL، وهو مثال نموذجي لـ Fat Controller.',
      ],
      explanation: 'القاعدة الذهبية: Thin Controller, Fat Model/Service — انقل قواعد العمل والتكاملات لطبقة خدمات منفصلة.',
    },
    {
      id: 'mvc-h2',
      archId: 'mvc',
      difficulty: 'hard',
      category: 'scenario',
      question: 'لماذا عانى مطورو تطبيقات الهواتف (Android/iOS) تاريخياً عند تطبيق MVC التقليدية على الشاشات التفاعلية الغنية؟',
      hint: 'فكّر في دور Activity أو UIViewController عندما يعمل كـ View و Controller في نفس الملف!',
      options: [
        'لأن الهواتف لا تدعم البرمجة كائنية التوجه (OOP)',
        'لأن View و Controller اندمجا عملياً في ملف واحد (Massive ViewController) وصعب اختبار المنطق بدون محاكي',
        'لأن MVC تتطلب اتصال إنترنت دائم 5G',
        'لأن شاشات الهواتف لا يمكنها عرض نصوص',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: Swift و Kotlin و Java لغات كائنية بالكامل.',
        'صحيح! ارتباط Activity/UIViewController بدورة حياة النظام جعل الـ Controller ضخماً وغير قابل لاختبار الوحدة السريع، مما دفع لظهور MVP و MVVM.',
        'خطأ: MVC معمارية كود محلية لا تشترط اتصال إنترنت.',
        'خطأ: لا علاقة له بحجم أو قدرات الشاشة.',
      ],
      explanation: 'ظاهرة Massive View Controller في الهواتف كانت السبب التاريخي المباشر لابتكار واعتماد MVP ثم MVVM.',
    },
    // EXPERT (2)
    {
      id: 'mvc-x1',
      archId: 'mvc',
      difficulty: 'expert',
      category: 'concept',
      question: 'في MVC الكلاسيكية (Smalltalk-80 الأصلية) مقارنة بـ Web MVC الحديثة (مثل Rails/Laravel)، ما الاختلاف الدقيق في علاقة View بـ Model؟',
      hint: 'في الويب HTTP لا يوجد اتصال دائم للخادم ليدفع التحديث، أما في سطح المكتب الكلاسيكي فكانت View تراقب Model.',
      options: [
        'في الويب MVC تتصل View بـ Model عبر Observer دائم في المتصفح',
        'لا يوجد أي فرق بينهما إطلاقاً',
        'في MVC الكلاسيكية تراقب View الـ Model مباشرة عبر Observer Pattern، بينما في Web MVC يكون Controller وسيطاً كاملاً يمرر البيانات للقالب في كل طلب HTTP',
        'في Smalltalk لم يكن هناك Controller أصلاً',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: في Web MVC الخادمية (Stateless HTTP)، يُصيّر القالب مرة واحدة عند الطلب ولا يوجد Observer حي بين View و Model.',
        'خطأ: هناك فرق جوهري بسبب طبيعة Request/Response في HTTP مقارنة ببرامج سطح المكتب.',
        'صحيح! هذا سؤال مقابلات رفيع المستوى: في Smalltalk الكلاسيكية كانت View تشترك في Model مباشرة، أما Web MVC فجعلت Controller يغذي View بالبيانات.',
        'خطأ: Smalltalk-80 هي التي اخترعت الثلاثي Model-View-Controller أصلاً.',
      ],
      explanation: 'التمييز بين Desktop MVC الكلاسيكية و Web MVC يفسّر سبب اختلاف الرسوم التوضيحية للـ MVC بين المراجع!',
    },
    {
      id: 'mvc-x2',
      archId: 'mvc',
      difficulty: 'expert',
      category: 'code',
      question: 'في قالب Blade/EJS (طبقة View)، كتب مطور الاستعلام التالي داخل حلقة العرض. ما الأثر الإنتاجي الخفي لهذا الكود؟',
      codeSnippet: {
        lang: 'HTML / Template',
        code: `<% for (const order of orders) { %>
  <li><%= order.id %> — <%= await db.users.find(order.userId).name %></li>
<% } %>`,
      },
      hint: 'كم استعلام قاعدة بيانات سينفذ لو عرضت الصفحة 100 طلب؟ وهل يجوز للـ View مخاطبة DB؟',
      options: [
        'لا يوجد أي أثر لأن القوالب تعمل في المتصفح',
        'يُسرّع الصفحة بفضل التحميل الكسول (Lazy Loading)',
        'يمنع ثغرات XSS تلقائياً',
        'خرقان معاً: تسريب الوصول لقاعدة البيانات داخل View + تفجير مشكلة N+1 (101 استعلام SQL لصفحة واحدة!)',
      ],
      correctIndex: 3,
      optionExplanations: [
        'خطأ: قوالب SSR تُنفذ على الخادم وتضرب قاعدة البيانات مباشرة.',
        'خطأ: التحميل الكسول داخل حلقة يدمّر الأداء تماماً (100 رحلة SQL إضافية!).',
        'خطأ: لا علاقة للاستعلامات بـ XSS.',
        'صحيح! يجب تجهيز البيانات بـ JOIN أو Eager Loading في طبقة Model/Service قبل تمريرها للـ View.',
      ],
      explanation: 'الـ View يجب أن تستلم بيانات جاهزة بالكامل (Eager Loaded) ولا تفتح أي استعلامات DB أثناء التصيير.',
    },
  ],

  mvp: [
    // EASY (3)
    {
      id: 'mvp-e1',
      archId: 'mvp',
      difficulty: 'easy',
      category: 'concept',
      question: 'لماذا تُوصف طبقة View في معمارية MVP بأنها «Passive View» (واجهة سلبية/غبية)؟',
      hint: 'تذكّر تشبيه مذيع الأخبار وجهاز التلقين.',
      options: [
        'لأنها لا تعرض أي ألوان أو أزرار للمستخدم',
        'لأنها لا تحوي منطقاً ولا تعرف الـ Model، بل تفوّض نقرات المستخدم للـ Presenter وتنفّذ أوامر العرض الحرفية فقط',
        'لأنها لا تعمل إلا بدون إنترنت',
        'لأنها تكتب الكود تلقائياً عن المبرمج',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: الـ View تعرض كل الأزرار والتصميم الجميل، لكنها خالية من قرارات المنطق البرمجي.',
        'صحيح! الـ View تنقل الحدث للـ Presenter وتنفذ دوال بسيطة مثل showLoading() و renderBalance() فقط.',
        'خطأ: لا علاقة لمفهوم Passive View بالإنترنت.',
        'خطأ: المبرمج هو من يكتبها لتنفيذ عقد الواجهة (Interface).',
      ],
      explanation: 'كلما كانت الـ View أبسط وأخلى من المنطق، ارتفعت قابلية اختبار تطبيقك في MVP.',
    },
    {
      id: 'mvp-e2',
      archId: 'mvp',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما هو الجسر الذي يفصل الـ Presenter عن تفاصيل الشاشة الحقيقية في MVP؟',
      hint: 'عقد برمجي يحدد أسماء الدوال مثل showLoading و showError دون تنفيذها.',
      options: ['Contract Interface (عقد الواجهة)', 'ملف CSS', 'خادم Kafka', 'مفتاح SQL'],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! الـ Presenter يتعامل مع Interface مجرد (مثل IWalletView) مما يسمح بحقن MockView عند الاختبار.',
        'خطأ: CSS للتنسيق البصري فقط.',
        'خطأ: Kafka ناقل أحداث بين الخوادم.',
        'خطأ: SQL خاص بقاعدة البيانات.',
      ],
      explanation: 'الـ Contract Interface هو سر العزل وقابلية الاختبار العالية في MVP.',
    },
    {
      id: 'mvp-e3',
      archId: 'mvp',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما الفرق الصحيح بين مصطلح MVP في هندسة معمارية الكود و MVP في ريادة الأعمال؟',
      hint: 'أحدهما يخص تنظيم الشاشات والآخر يخص إطلاق منتج أولي للسوق.',
      options: [
        'هما نفس الشيء بالضبط',
        'في البرمجة تعني Model-View-Presenter لتنظيم الواجهات، وفي ريادة الأعمال تعني Minimum Viable Product (المنتج الأولي)',
        'في البرمجة تعني بروتوكول شبكة بديل لـ HTTP',
        'في ريادة الأعمال تعني لغة برمجة جديدة',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: تشابه الاختصار فقط، لكن المعنى مختلف كلياً.',
        'صحيح! التمييز بينهما يمنع ارتباكاً شائعاً جداً بين طلاب الحاسب.',
        'خطأ: MVP معمارية تنظيم واجهات وليست بروتوكول شبكة.',
        'خطأ: ليست لغة برمجة.',
      ],
      explanation: 'احذر تشابه الاختصارات: Model-View-Presenter معمارية واجهات، بينما Minimum Viable Product مفهوم منتجات.',
    },
    // MEDIUM (2)
    {
      id: 'mvp-m1',
      archId: 'mvp',
      difficulty: 'medium',
      category: 'trace',
      question: 'في محاكاة محفظة MVP، من المسؤول عن تحويل الرقم 245000 سنت إلى النص "$2,450.00"؟',
      hint: 'أين نريد أن نختبر دقة تنسيق العملة بـ Unit Test سريع بدون شاشة؟',
      options: [
        'قاعدة البيانات داخل جدول SQL',
        'الـ View عبر كتابة معادلات حسابية بداخلها',
        'الـ Presenter قبل استدعاء view.renderBalance("$2,450.00")',
        'بوابة API Gateway',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: قواعد البيانات تخزن القيم المالية كأعداد صحيحة (سنتات) بلا تنسيق بصري.',
        'خطأ: وضع تنسيق العملة داخل الـ View يكسر قاعدة Passive View ويصعّب اختباره.',
        'صحيح! يجهّز الـ Presenter النص النهائي ويسلمه جاهزاً للـ View عبر العقد.',
        'خطأ: API Gateway طبقة شبكة خلفية ولا تنسق واجهات المستخدم.',
      ],
      explanation: 'الـ Presenter يحوّل البيانات الخام إلى صيغة عرض جاهزة فتبقى الـ View بسيطة وقابلة للاستبدال.',
    },
    {
      id: 'mvp-m2',
      archId: 'mvp',
      difficulty: 'medium',
      category: 'trace',
      question: 'في MVP، هل يجوز للـ View أن تتواصل مباشرة مع الـ Model لجلب اسم المستخدم؟',
      hint: 'راجع خطوط الاتصال في المشهد ثلاثي الأبعاد لـ MVP!',
      options: [
        'نعم، لتسريع الكود',
        'فقط في يوم الجمعة',
        'لا أبداً؛ الـ View معزولة تماماً عن الـ Model ويمر كل تواصل عبر الـ Presenter',
        'نعم، لكن باستخدام gRPC فقط',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: الاتصال المباشر بين View و Model يهدم معمارية MVP ويعيدك لمشاكل التشابك.',
        'خطأ: القواعد المعمارية لا تتغير حسب الأيام!',
        'صحيح! العزل التام بين View و Model هو الخط الفاصل الأبرز بين MVP و MVC الكلاسيكية.',
        'خطأ: نوع البروتوكول لا يبرر خرق حدود الطبقات.',
      ],
      explanation: 'في MVP لا يوجد أي سهم بين View و Model؛ الـ Presenter هو الوسيط الحصري بينهما.',
    },
    // HARD (2)
    {
      id: 'mvp-h1',
      archId: 'mvp',
      difficulty: 'hard',
      category: 'code',
      question: 'افحص كود WalletPresenter التالي. لماذا سيفشل تشغيله في اختبار Unit Test سريع على Node.js/JVM بدون متصفح؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `class WalletPresenter {
  constructor(private repo: WalletRepo) {}
  async onRefresh() {
    const el = document.getElementById('balance-text')!;
    const data = await this.repo.getBalance();
    el.textContent = '$' + (data.cents / 100);
  }
}`,
      },
      hint: 'ابحث عن الاعتماد المباشر على كائن المتصفح (DOM) بدلاً من حقن Interface!',
      options: [
        'لأن document.getElementById ربط Presenter مباشرة بالـ DOM بدلاً من حقن IWalletView Interface',
        'لأن دالة onRefresh يجب أن ترجع رقماً',
        'لأن قسمة cents على 100 خطأ رياضي',
        'لأن TypeScript لا تدعم الكلاسات',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! تسريب تفاصيل المنصة (DOM / Android Context) داخل Presenter يدمّر أكبر ميزة في MVP وهي الاختبار المعزول.',
        'خطأ: الدالة غير متزامنة ويمكن أن تكون void بلا مشكلة.',
        'خطأ: تحويل السنتات لدولار يتم بالقسمة على 100.',
        'خطأ: TypeScript تدعم الكلاسات والواجهات بالكامل.',
      ],
      explanation: 'لا تستورد أبداً أنواع الـ UI أو DOM داخل الـ Presenter؛ حقن IView Interface هو الشرط الأساسي.',
    },
    {
      id: 'mvp-h2',
      archId: 'mvp',
      difficulty: 'hard',
      category: 'scenario',
      question: 'أغلق المستخدم الشاشة بينما كان Presenter ينتظر رد الشبكة (5 ثوانٍ)، ثم وصل الرد فانهار التطبيق! ما السبب والحل؟',
      hint: 'تذكّر دالة detachView() وخطر الاحتفاظ بمرجع قوي للشاشة.',
      options: [
        'السبب سرعة الشبكة، والحل تقليل عدد السنتات',
        'السبب بقاء مرجع قوي للشاشة المدمرة داخل Presenter؛ والحل استدعاء detachView() وإلغاء الطلبات المعلّقة عند إغلاق الشاشة',
        'السبب أن MVP لا تدعم طلبات الشبكة',
        'الحل حذف Interface Contract',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: المشكلة تتعلق بدورة حياة الشاشة (Lifecycle) لا بحجم الأرقام.',
        'صحيح! في MVP يجب فصل الـ View عند onDestroy/unmount وفحص isAttached() منعاً للانهيار وتسرب الذاكرة.',
        'خطأ: MVP تدعم طلبات الشبكة بشكل كامل عبر طبقة Model.',
        'خطأ: حذف العقد يزيد المشكلة سوءاً ولا يحل تسرب الذاكرة.',
      ],
      explanation: 'إدارة Lifecycle (attachView / detachView) تحدٍ جوهري في MVP، وهو ما جعل MVVM أكثر أماناً لاحقاً.',
    },
    // EXPERT (2)
    {
      id: 'mvp-x1',
      archId: 'mvp',
      difficulty: 'expert',
      category: 'code',
      question: 'أثناء مراجعة كود اختبار وحدة لـ WalletPresenter، ماذا يختبر هذا المقطع بدقة؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `const mockView: IWalletView = {
  showLoading: vi.fn(),
  renderBalance: vi.fn(),
  showError: vi.fn(),
};
const presenter = new WalletPresenter(mockView, failingRepo);
await presenter.onRefreshClicked('acc_77');
expect(mockView.showLoading).toHaveBeenNthCalledWith(1, true);
expect(mockView.showError).toHaveBeenCalledTimes(1);
expect(mockView.showLoading).toHaveBeenLastCalledWith(false);`,
      },
      hint: 'لاحظ ترتيب الاستدعاءات مع failingRepo: ماذا يجب أن يحدث لمؤشر التحميل عند حدوث خطأ؟',
      options: [
        'يختبر أن التطبيق يعرض الرصيد حتى عند فشل الشبكة',
        'يختبر سرعة قاعدة بيانات PostgreSQL الفعلية',
        'يختبر سلوك Presenter بالكامل عند الفشل: إظهار التحميل، ثم عرض الخطأ، ثم التأكد من إخفاء التحميل (finally) بدون متصفح',
        'يختبر أن الواجهة تغيّر لون الخلفية للأزرق',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: الاختبار يستخدم failingRepo ويتحقق من استدعاء showError وليس renderBalance.',
        'خطأ: الاختبار يحقن failingRepo وهمياً ولا يتصل بأي قاعدة بيانات حقيقية.',
        'صحيح! هذا نموذج احترافي لـ Behavioral Unit Testing في MVP يضمن عدم بقاء دائرة التحميل عالقة للأبد عند الفشل.',
        'خطأ: الـ Presenter لا يعرف الألوان أو تفاصيل التصميم.',
      ],
      explanation: 'اختبار مسار الخطأ والتحقق من إيقاف التحميل في كتلة finally يضمن تجربة مستخدم متينة.',
    },
    {
      id: 'mvp-x2',
      archId: 'mvp',
      difficulty: 'expert',
      category: 'scenario',
      question: 'متى يفضّل مهندس خبير الانتقال من MVP إلى MVVM أو MVI في مشروع موبايل/ويب كبير؟',
      hint: 'فكّر في عدد الشاشات التفاعلية المشتركة والحاجة لتقليل الـ Boilerplate وإدارة الحالة عبر تدوير الشاشة.',
      options: [
        'عندما تكثر الشاشات التفاعلية المشتركة في الحالة وتصبح عقود Interface اليدوية وعلاقة 1-إلى-1 وإدارة Lifecycle عبئاً متكرراً',
        'فقط عندما يريد إلغاء اختبارات الوحدة نهائياً',
        'عندما يتوقف التطبيق عن استخدام REST API',
        'لأن MVP ممنوعة في متاجر التطبيقات',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! MVVM/MVI تزيل عقود التحديث اليدوية، وتسمح بمشاركة الحالة بين عدة Views، وتتعامل بأناقة مع تدوير الشاشة.',
        'خطأ: MVVM و MVI قابلتان للاختبار العالي جداً مثل MVP وأحياناً أسهل (اختبار State مباشرة!).',
        'خطأ: نوع الـ API مستقل تماماً عن اختيار MVP أو MVVM.',
        'خطأ: متاجر التطبيقات لا تمنع أي معمارية كود.',
      ],
      explanation: 'MVP كانت جسراً هندسياً رائعاً نحو القابلية للاختبار، وتفوقت عليها MVVM/MVI في الأطر التفاعلية الحديثة.',
    },
  ],

  mvvm: [
    // EASY (3)
    {
      id: 'mvvm-e1',
      archId: 'mvvm',
      difficulty: 'easy',
      category: 'concept',
      question: 'في تشبيه «لوحة نتائج الملعب» لمعمارية MVVM، كيف تتحدث الشاشة (View) عندما تتغير النتيجة في ViewModel؟',
      hint: 'هل يتصل الحَكَم بكل شاشة ليأمرها أم أن الشاشات تراقب جهاز الحَكَم تلقائياً؟',
      options: [
        'يستدعي ViewModel دالة view.setScore() يدوياً',
        'تراقب الشاشة حالة Observable ينشرها ViewModel وتتحدث تلقائياً عبر Data Binding',
        'تعيد قاعدة البيانات تشغيل التطبيق',
        'يحدّث المستخدم الصفحة يدوياً كل ثانية',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: هذا أسلوب MVP (أوامر يدوية عبر Interface) وليس MVVM.',
        'صحيح! الـ ViewModel يحدّث الحالة المراقَبة فقط، ومحرك الربط يحدّث الشاشة تلقائياً.',
        'خطأ: قاعدة البيانات لا تعيد تشغيل التطبيق.',
        'خطأ: التحديث التلقائي اللحظي هو جوهر MVVM.',
      ],
      explanation: 'الربط التفاعلي (Reactive Data Binding) يلغي أوامر التحديث اليدوية ويبسّط كود الشاشات.',
    },
    {
      id: 'mvvm-e2',
      archId: 'mvvm',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما هو الشرط الذهبي في علاقة ViewModel بـ View داخل معمارية MVVM؟',
      hint: 'تذكّر اتجاه المعرفة: من يعرف من؟',
      options: [
        'ViewModel يجب أن يحفظ مرجعاً للـ View ويعدل أزرارها مباشرة',
        'الـ View تعرف وتراقب ViewModel، بينما ViewModel لا يعرف شيئاً عن الـ View مطلقاً',
        'كلاهما لا يتصل بالآخر إطلاقاً',
        'ViewModel يتصل بالمتصفح عبر FTP',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: وجود مرجع للـ View داخل ViewModel يخرق MVVM ويسبب تسربات ذاكرة.',
        'صحيح! هذا العزل هو ما يمنع تسربات الذاكرة ويجعل ViewModel قابلاً للمشاركة بين عدة شاشات.',
        'خطأ: الشاشة تراقب حالة ViewModel وتستدعي دوال الأوامر فيه.',
        'خطأ: FTP بروتوكول نقل ملفات ولا علاقة له بـ MVVM.',
      ],
      explanation: 'الـ View تعتمد على ViewModel، أما ViewModel فمستقل تماماً ولا يملك أي مرجع للـ View.',
    },
    {
      id: 'mvvm-e3',
      archId: 'mvvm',
      difficulty: 'easy',
      category: 'concept',
      question: 'أي من الأطر والمنصات الحديثة تعتمد نمط MVVM أو ما يكافئه بشكل أساسي اليوم؟',
      hint: 'فكّر في تطوير Android الحديث و iOS و Vue.',
      options: [
        'Android Jetpack ViewModel و SwiftUI و Vue و WPF',
        'نظام تشغيل MS-DOS فقط',
        'بروتوكول DNS للشبكات',
        'قواعد بيانات Redis فقط',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! MVVM هي المعمارية الأكثر شيوعاً في منصات الواجهات التفاعلية الحديثة.',
        'خطأ: MS-DOS نظام سطر أوامر قديم بلا واجهات تفاعلية.',
        'خطأ: DNS لترجمة أسماء النطاقات إلى IP.',
        'خطأ: Redis مخزن ذاكرة سريع بالخلفية.',
      ],
      explanation: 'اكتسبت MVVM انتشارها الهائل لتوافقها الطبيعي مع StateFlow و ObservableObject و Signals.',
    },
    // MEDIUM (2)
    {
      id: 'mvvm-m1',
      archId: 'mvvm',
      difficulty: 'medium',
      category: 'trace',
      question: 'عندما يضيف المستخدم منتجاً للسلة في تطبيق MVVM، ما الترتيب الصحيح للرحلة كاملة؟',
      hint: 'تتبع: أمر من View ← تحديث في Model ← عودة النتيجة ← بث الحالة ← تحديث تلقائي.',
      options: [
        'View → Model → ViewModel → View',
        'View → ViewModel → Model → ViewModel → Observable Binder → View',
        'Model → View → Binder → ViewModel',
        'Binder → Model → View',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: الشاشة لا تتصل بالـ Model مباشرة في MVVM.',
        'صحيح! ترسل View الأمر لـ ViewModel ← يحدّث Model ويستلم النتيجة ← يبث الحالة الجديدة ← يلتقطها Binder لتتحدث View.',
        'خطأ: الرحلة تبدأ من تفاعل المستخدم على الـ View.',
        'خطأ: الـ Binder مجرد جسر مراقبة ولا يبدأ عمليات مع Model.',
      ],
      explanation: 'الـ ViewModel ينسّق مع Model ثم يبث الحالة المحدّثة عبر الـ Stream لتتحدث الشاشة تلقائياً.',
    },
    {
      id: 'mvvm-m2',
      archId: 'mvvm',
      difficulty: 'medium',
      category: 'trace',
      question: 'لماذا تستطيع 3 مكونات (شارة السلة العلوية + ملخص السلة + شريط الدفع) التحديث معاً فوراً عند تطبيق كوبون خصم واحد في MVVM؟',
      hint: 'هل هناك قيد 1-إلى-1 بين View و ViewModel؟',
      options: [
        'لأن المبرمج ينسخ الكود 3 مرات',
        'لأن ViewModel يرسل رسالة بريد لكل مكون',
        'لأن المكونات الثلاثة تشترك في نفس الـ Observable Stream الصادر عن ViewModel واحد (علاقة Many-to-One)',
        'لأن قاعدة البيانات تعيد رسم المتصفح',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: لا ننسخ الكود؛ بل نشارك مصدر حالة واحد.',
        'خطأ: التواصل يتم في الذاكرة المحلية عبر Observer Pattern.',
        'صحيح! بمجرد بث الحالة الجديدة (Multicast Observable)، يتلقاها كل مشترك في نفس اللحظة.',
        'خطأ: قاعدة البيانات لا تتحكم في رسم الشاشة.',
      ],
      explanation: 'إمكانية مشاركة ViewModel واحد بين عدة Views ميزة كبرى لـ MVVM مقارنة بعلاقة 1-إلى-1 في MVP.',
    },
    // HARD (2)
    {
      id: 'mvvm-h1',
      archId: 'mvvm',
      difficulty: 'hard',
      category: 'code',
      question: 'انظر لهذا الـ ViewModel في Android/TypeScript. ما الخطر الحقيقي الموجود في تصميم الحالة هذا؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `class CheckoutViewModel {
  isLoading = observable(false);
  isEmpty = observable(true);
  errorMsg = observable<string | null>(null);
  items = observable<Item[]>([]);
  // 4 متغيرات منفصلة تُحدَّث في أماكن متفرقة!
}`,
      },
      hint: 'ماذا لو نسى المطور تصفير isLoading عند تعيين errorMsg؟',
      options: [
        'قد تقع الشاشة في «حالات مستحيلة» (مثل isLoading=true و errorMsg!=null معاً)؛ والحل دمجها في Single UI State',
        'استخدام 4 متغيرات يجعل الذاكرة تنفجر فوراً',
        'لا يجوز وجود مصفوفة items داخل ViewModel',
        'الـ Observable لا يدعم القيم البوليانية boolean',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! تشتّت الـ Observables يفتح الباب لحالات متناقضة؛ توحيدها في كائن uiState واحد (أو Discriminated Union) يحمي الشاشة.',
        'خطأ: 4 متغيرات لا تستهلك ذاكرة تُذكر؛ المشكلة منطقية في تناسق الحالة.',
        'خطأ: تخزين قائمة العناصر للعرض طبيعي تماماً في ViewModel.',
        'خطأ: الـ Observable يدعم أي نوع بيانات.',
      ],
      explanation: 'توحيد حالة الشاشة في Single UiState هو أفضل ممارسة حديثة في MVVM.',
    },
    {
      id: 'mvvm-h2',
      archId: 'mvvm',
      difficulty: 'hard',
      category: 'scenario',
      question: 'ما سبب مشكلة "Infinite Loop" الشهيرة عند إساءة استخدام Two-Way Data Binding في بعض مشاريع MVVM؟',
      hint: 'تخيل حقلين (السعر بالدولار والسعر بالريال) كل واحد منهما يحدّث الآخر تلقائياً عند التغيير!',
      options: [
        'تغيير حقل «أ» يطلق حدثاً يحدّث «ب»، وتحديث «ب» يطلق حدثاً يعيد تحديث «أ» بلا توقف دون حارس مساواة (Equality Check)',
        'نسيان إغلاق علامة HTML',
        'بطء اتصال الإنترنت',
        'عدم وجود قاعدة بيانات SQL',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! حلقات التحديث الدائرية في الربط ثنائي الاتجاه تتطلب فحص المساواة أو تفضيل التدفق أحادي الاتجاه (One-Way Binding).',
        'خطأ: علامات HTML لا تسبب حلقة تحديث تفاعلية لانهائية.',
        'خطأ: هذه عملية محلية داخل محرك الربط بالذاكرة.',
        'خطأ: لا علاقة لها بقاعدة البيانات.',
      ],
      explanation: 'لذلك تفضّل الأطر الحديثة (React / Jetpack Compose) الربط أحادي الاتجاه (State Down, Events Up) بدلاً من Two-Way المعقد.',
    },
    // EXPERT (2)
    {
      id: 'mvvm-x1',
      archId: 'mvvm',
      difficulty: 'expert',
      category: 'scenario',
      question: 'في Android MVVM، وضع مطور رسالة «تم الدفع بنجاح» (Toast) كخاصية نصية عادية داخل StateFlow. عند تدوير الهاتف، ظهرت الرسالة مجدداً! لماذا وما الحل؟',
      hint: 'الـ StateFlow يعيد بث آخر قيمة محفوظة لأي View تُعاد تهيئتها بعد تدوير الشاشة!',
      options: [
        'لأن الهاتف كرر عملية الدفع فعلياً على السيرفر',
        'لأن StateFlow يحتفظ بآخر حالة دائماً؛ والحل استهلاك الحدث (onToastShown لتصفيره) أو استخدام قناة أحداث لمرة واحدة (One-off Event)',
        'لأن MVVM لا تعمل في الوضع الأفقي للهاتف',
        'الحل منع المستخدم من تدوير هاتفه',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: لم يتكرر الدفع؛ الذي تكرر هو إعادة قراءة نفس الـ State عند إعادة بناء الـ Activity.',
        'صحيح! سؤال مقابلات Android كلاسيكي: الأحداث المؤقتة (Navigation/Toast) تُعالج بتصفير الحدث في الحالة بعد عرضه أو عبر Channel.',
        'خطأ: بل إن نجاة ViewModel من تدوير الشاشة من أشهر مميزات Jetpack ViewModel.',
        'خطأ: قفل التدوير التفاف سيئ ولا يحل الخلل المعماري.',
      ],
      explanation: 'التفريق بين «الحالة الدائمة للشاشة» (UI State) و«الأحداث العابرة لمرة واحدة» (One-off Effects) علامة مهندس ناضج.',
    },
    {
      id: 'mvvm-x2',
      archId: 'mvvm',
      difficulty: 'expert',
      category: 'code',
      question: 'افحص كود ViewModel التالي. ما الخلل الذي سيحدث عند استدعاء addItem من عدة نقرات سريعة جداً بالتوازي؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `async addItem(sku: string) {
  const current = this.state.itemsCount;
  const res = await this.repo.add(sku); // 200ms network delay
  this.emit({ itemsCount: current + 1, total: res.total });
}`,
      },
      hint: 'قُرِئ current قبل await؛ ماذا لو ضغط المستخدم مرتين خلال الـ 200ms؟',
      options: [
        'مشكلة Stale Read / Race Condition: كلتا النقرتين تقرآن نفس current القديم فترفعان العداد بمقدار 1 فقط بدلاً من 2!',
        'سيتضاعف السعر إلى ما لا نهاية',
        'لن يقبل TypeScript استخدام await مع this',
        'الكود خالٍ تماماً من أي مشاكل تزامن',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! يجب استخدام التحديث الوظيفي (prev => prev.itemsCount + 1) أو الاعتماد على العدد المرجَع من الخادم (res.count) لمنع Lost Update.',
        'خطأ: المشكلة هي ضياع تحديث (Lost Update) وليس تضاعفاً لانهائياً.',
        'خطأ: الكود سليم نحوياً في TypeScript.',
        'خطأ: قراءة الحالة قبل await ثم الكتابة بها بعده من أشهر أسباب Race Conditions في الواجهات.',
      ],
      explanation: 'استخدم دائماً التحديث الذري المبني على أحدث حالة (update(prev => ...)) أو مصدر الحقيقة من الاستجابة.',
    },
  ],

  mvi: [
    // EASY (3)
    {
      id: 'mvi-e1',
      archId: 'mvi',
      difficulty: 'easy',
      category: 'concept',
      question: 'ماذا تعني كلمة Intent في معمارية MVI؟',
      hint: 'لا تخلط بينها وبين Android Intent لفتح الشاشات!',
      options: [
        'نية أو إجراء يريد المستخدم تنفيذه (مثل: البحث، إضافة للسلة، إعادة المحاولة) ممثّلاً ككائن بيانات صريح',
        'رابط موقع خارجي في المتصفح',
        'قاعدة بيانات سحابية',
        'نوع من أنواع التشفير الأمني',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! كل تفاعل من المستخدم يتحول إلى Intent واضح يصف «ماذا يريد المستخدم أن يفعل».',
        'خطأ: ليست رابط ويب.',
        'خطأ: ليست قاعدة بيانات.',
        'خطأ: لا علاقة لها بالتشفير.',
      ],
      explanation: 'الـ Intent في MVI يوحّد كل مداخل التغيير في التطبيق داخل أفعال صريحة وموثّقة.',
    },
    {
      id: 'mvi-e2',
      archId: 'mvi',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما هي المعادلة الذهبية التي تلخّص علاقة الشاشة بالحالة في MVI؟',
      hint: 'الشاشة مجرد «انعكاس مباشر» للحالة الحالية.',
      options: [
        'UI = SQL(Database)',
        'UI = f(State) — أي أن الشاشة دالة مباشرة من الحالة الثابتة الوحيدة',
        'State = Random(UI)',
        'Intent = HTML + CSS',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: الشاشة لا تقرأ SQL مباشرة.',
        'صحيح! إذا أعطيتني لقطة State معينة، فأنا أضمن 100% كيف ستبدو الشاشة دون أي متغيرات مخفية.',
        'خطأ: الحالة لا تتغير عشوائياً بل بشكل حتمي عبر الـ Reducer.',
        'خطأ: Intent كائن بيانات وليس HTML/CSS.',
      ],
      explanation: 'المعادلة UI = f(State) تجعل الواجهة متوقعة وحتمية وسهلة الاختبار والتشخيص.',
    },
    {
      id: 'mvi-e3',
      archId: 'mvi',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما معنى أن الحالة في MVI «Immutable» (ثابتة لا تُعدّل في مكانها)؟',
      hint: 'تذكّر تشبيه تصوير ورقة جديدة بالتعديل بدلاً من الشطب على الورقة الأصلية.',
      options: [
        'أنه لا يمكن تغيير الشاشة أبداً بعد فتح التطبيق',
        'أنها محفوظة على قرص CD للقراءة فقط',
        'أننا عند كل تغيير نُنشئ نسخة جديدة من كائن الحالة بدلاً من تعديل الكائن القديم مباشرة',
        'أن المستخدم لا يستطيع الضغط على أي زر',
      ],
      correctIndex: 2,
      optionExplanations: [
        'خطأ: الشاشة تتغير باستمرار، لكن باستبدال لقطة الحالة بلقطة جديدة.',
        'خطأ: هي موجودة في ذاكرة التطبيق RAM.',
        'صحيح! إنشاء نسخة جديدة يمنع التعديلات الخفية وتداخل الخيوط ويسمح بحفظ تاريخ اللقطات.',
        'خطأ: المستخدم يتفاعل بشكل طبيعي عبر إطلاق Intents.',
      ],
      explanation: 'الـ Immutability أساس التوقع الحتمي وسهولة اكتشاف التغييرات في React و Compose و MVI.',
    },
    // MEDIUM (2)
    {
      id: 'mvi-m1',
      archId: 'mvi',
      difficulty: 'medium',
      category: 'trace',
      question: 'ما الترتيب الصحيح للحلقة المغلقة أحادية الاتجاه (Unidirectional Data Flow) في MVI؟',
      hint: 'البيانات تتحرك دائماً في اتجاه واحد فقط كخط إنتاج المصنع.',
      options: [
        'State → Intent → View → Reducer',
        'View → Intent → Reducer → Immutable State → View',
        'Reducer → View → State → Intent',
        'View → Database → State → View',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: المستخدم يبدأ من الـ View ويطلق Intent.',
        'صحيح! View تطلق Intent ← يعالجه Reducer النقي ← ينتج Immutable State جديدة ← تُرسم View.',
        'خطأ: لا يعمل Reducer قبل وصول Intent.',
        'خطأ: الشاشة لا تتصل بقاعدة البيانات مباشرة.',
      ],
      explanation: 'التدفق أحادي الاتجاه يجعل تتبع مصدر أي تغيير على الشاشة عملية حتمية ومباشرة.',
    },
    {
      id: 'mvi-m2',
      archId: 'mvi',
      difficulty: 'medium',
      category: 'concept',
      question: 'ما القاعدة الصارمة التي يجب أن تلتزم بها دالة Reducer في MVI؟',
      hint: 'هل يُسمح لها بعمل fetch() من الإنترنت أو قراءة Math.random()؟',
      options: [
        'أن تكون دالة نقية (Pure Function): بلا تأثيرات جانبية (Side Effects) وتعيد دائماً نفس المخرج لنفس المدخلات',
        'أن تتصل مباشرة بـ Stripe وقاعدة البيانات',
        'أن تحذف عناصر DOM يدوياً',
        'أن تغيّر قيمتها عشوائياً في كل تشغيل',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! التأثيرات الجانبية (كنداءات الشبكة) تعيش في طبقة Side-Effect/Middleware خارج الـ Reducer النقي.',
        'خطأ: نداءات الدفع والشبكة Side Effects يُمنع وضعها داخل Reducer.',
        'خطأ: تعديل الـ DOM مهمة الـ View فقط.',
        'خطأ: العشوائية تكسر الحتمية وتجعل الاختبار مستحيلاً.',
      ],
      explanation: 'فصل الـ Reducer النقي عن التأثيرات الجانبية (Side Effects) هو حجر الأساس في MVI و Redux.',
    },
    // HARD (2)
    {
      id: 'mvi-h1',
      archId: 'mvi',
      difficulty: 'hard',
      category: 'code',
      question: 'كتب طالب هذا الـ Reducer في React/MVI، فلاحظ أن الشاشة لا تتحدث عند إضافة منتج! أين الخطأ؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `function cartReducer(state: CartState, intent: CartIntent): CartState {
  if (intent.type === 'ADD_ITEM') {
    state.items.push(intent.item);
    return state;
  }
  return state;
}`,
      },
      hint: 'قارن مرجع الكائن المُرجَع بمرجع state القديم (Object.is).',
      options: [
        'استخدم state.items.push (تعديل مباشر Mutation) وأرجع نفس مرجع state، فيظن الإطار أن الحالة لم تتغير!',
        'لا يجوز استخدام جملة if داخل Reducer',
        'اسم الدالة cartReducer غير مقبول',
        'مصفوفة items لا تقبل كائنات',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! الصحيح هو إرجاع نسخة جديدة: return { ...state, items: [...state.items, intent.item] }.',
        'خطأ: جملة if أو switch كلتاهما صالحة تماماً.',
        'خطأ: اسم الدالة اختياري تماماً.',
        'خطأ: المصفوفات تقبل الكائنات بشكل طبيعي.',
      ],
      explanation: 'تعديل الحالة في مكانها (Mutation) يكسر فحص المساواة المرجعية في الأطر التصريحية ويعطل إعادة التصيير.',
    },
    {
      id: 'mvi-h2',
      archId: 'mvi',
      difficulty: 'hard',
      category: 'scenario',
      question: 'كيف تتيح معمارية MVI ميزة «التصحيح بالسفر عبر الزمن» (Time-Travel Debugging)؟',
      hint: 'لأن كل لقطة State ثابتة وكل تغيير يمر عبر Action/Intent مسجّل.',
      options: [
        'عبر حفظ نسخة كاملة من قاعدة البيانات على هاتف المستخدم',
        'عبر تسجيل تسلسل الـ Intents ولقطات الـ Immutable State، مما يسمح بإعادة تشغيل نفس التسلسل والرجوع لأي لحظة بدقة 100%',
        'عبر إرجاع ساعة نظام التشغيل للخلف',
        'عبر التقاط فيديو لشاشة المستخدم بالصوت والصورة',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: لا علاقة لها بحفظ قاعدة البيانات.',
        'صحيح! لأن Reducer دالة نقية وحتمية، إعادة تطبيق نفس الـ Intents تعيد إنتاج العلة بدقة تامة.',
        'خطأ: لا علاقة لها بساعة النظام.',
        'خطأ: هي لقطات بيانات خفيفة وليست تسجيل فيديو.',
      ],
      explanation: 'الحتمية (Determinism) في MVI تحوّل أصعب أخطاء الواجهة إلى لقطة قابلة للإعادة في ثانية.',
    },
    // EXPERT (2)
    {
      id: 'mvi-x1',
      archId: 'mvi',
      difficulty: 'expert',
      category: 'code',
      question: 'كيف تمنع Discriminated Unions (أو Sealed Interfaces) «الحالات المستحيلة» في MVI وقت الترجمة (Compile Time)؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `type SearchState =
  | { status: 'idle' }
  | { status: 'loading'; query: string }
  | { status: 'success'; query: string; items: string[] }
  | { status: 'error'; message: string };`,
      },
      hint: 'حاول أن تتخيل: هل يسمح لك المترجم بكتابة status: "loading" ومعه message خطأ في نفس الكائن؟',
      options: [
        'لا تمنع شيئاً؛ مجرد تعليقات توضيحية فقط',
        'تجبر المترجم على منع وجود items أو error داخل حالة loading، فلا يمكن تمثيل حالة متناقضة أصلاً!',
        'تقوم بتشفير نتائج البحث تلقائياً',
        'تحوّل الكود إلى لغة SQL',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: Discriminated Unions أنواع صارمة يتحقق منها مترجم TypeScript/Kotlin قبل التشغيل.',
        'صحيح! مبدأ "Make Illegal States Unrepresentable" يحوّل أخطاء تضارب الحالة إلى أخطاء ترجمة فورية.',
        'خطأ: لا علاقة لها بالتشفير.',
        'خطأ: هذه أنواع واجهة وحالة في الذاكرة.',
      ],
      explanation: 'جعل الحالات غير القانونية مستحيلة التمثيل بالأنواع (Type System) يرفع موثوقية الشاشات المعقدة بشكل هائل.',
    },
    {
      id: 'mvi-x2',
      archId: 'mvi',
      difficulty: 'expert',
      category: 'scenario',
      question: 'أطلق المستخدم بحثيْن متتاليين بسرعة: البحث A («java» استغرق 900ms) ثم البحث B («grpc» استغرق 150ms). وصلت نتائج B أولاً ثم وصلت نتائج A المتأخرة فمسحت نتائج B! كيف تحل هذه المشكلة في MVI Side-Effects؟',
      hint: 'ما الآلية التي تُلغي الطلب القديم تلقائياً عند وصول Intent بحث جديد؟',
      options: [
        'بمنع المستخدم من كتابة أكثر من حرف واحد في الدقيقة',
        'بإلغاء التأثير الجانبي السابق (AbortController / switchMap / collectLatest) أو تجاهل النتيجة التي لا يطابق query فيها الحالة الحالية',
        'بإزالة الـ Reducer من التطبيق',
        'بزيادة سرعة الإنترنت لدى المستخدم',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: هذا يدمّر تجربة البحث تماماً.',
        'صحيح! استخدام switchMap / AbortController أو فحص مطابقة query داخل الـ Reducer يمنع Out-of-Order Race Conditions.',
        'خطأ: الـ Reducer يساعدنا فعلياً على التحقق من مطابقة query قبل قبول النتيجة.',
        'خطأ: المبرمج لا يتحكم في سرعة إنترنت المستخدم.',
      ],
      explanation: 'التعامل مع الطلبات المتداخلة عبر Cancellation (switchMap/AbortController) مهارة أساسية في أنظمة MVI الإنتاجية.',
    },
  ],

  clean: [
    // EASY (3)
    {
      id: 'clean-e1',
      archId: 'clean',
      difficulty: 'easy',
      category: 'concept',
      question: 'في Clean Architecture، أين يقع قلب الدومين (Entities & Use Cases) وأين تقع قاعدة البيانات؟',
      hint: 'تذكّر تشبيه مقبس الكهرباء في الجدار: أجهزتك بالداخل ومحطة الكهرباء تفصيل خارجي.',
      options: [
        'قاعدة البيانات في المركز والـ Entities في الخارج',
        'قواعد العمل والـ Entities في المركز الداخلي المعزول، وقاعدة البيانات وإطار الويب في أبعد حلقة خارجية',
        'كلاهما في ملف واحد بدون فصل',
        'لا توجد قواعد بيانات في Clean Architecture',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ شائع! قاعدة البيانات تفصيل تقني قابل للاستبدال، وليست قلب العمل التجاري.',
        'صحيح! عزل قواعد العمل بالداخل يحمي أهم أصول المؤسسة من تغيّر التقنيات والأطر.',
        'خطأ: الهدف الأساسي من Clean Architecture هو الفصل الصارم للطبقات.',
        'خطأ: تُستخدم قواعد البيانات بشكل طبيعي لكن خلف Port Interface.',
      ],
      explanation: 'قواعد العمل هي القلب الدائم، وقاعدة البيانات والواجهة تفاصيل خارجية قابلة للتبديل.',
    },
    {
      id: 'clean-e2',
      archId: 'clean',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما هو نص «قاعدة التبعية» (The Dependency Rule) الذهبية في Clean Architecture؟',
      hint: 'انظر لاتجاه الأسهم في الدوائر المتحدة المركز.',
      options: [
        'تبعيات الكود المصدر يجب أن تشير دائماً نحو الداخل فقط؛ الطبقات الداخلية لا تعرف شيئاً عن الطبقات الخارجية',
        'الطبقات الداخلية تستورد كل مكتبات الطبقات الخارجية',
        'كل طبقة تستورد من جميع الطبقات الأخرى بحرية',
        'التبعيات تتجه للخارج فقط نحو قاعدة البيانات',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! كل طبقة خارجية تعرف ما بداخلها، بينما القلب الداخلي أعمى تماماً عما يحيط به.',
        'خطأ: هذا يخرق قاعدة التبعية مباشرة.',
        'خطأ: الاستيراد العشوائي ينتج Spaghetti Code.',
        'خطأ: اتجاه التبعية نحو الخارج يربط قواعد العمل بالتفاصيل التقنية.',
      ],
      explanation: 'الالتزام بقاعدة التبعية نحو الداخل هو ما يمنح Clean Architecture قوتها في الصيانة والاختبار.',
    },
    {
      id: 'clean-e3',
      archId: 'clean',
      difficulty: 'easy',
      category: 'concept',
      question: 'ما اسم المعمارية القريبة جداً من Clean Architecture التي تستخدم مصطلح «Ports & Adapters» (المنافذ والمحوّلات)؟',
      hint: 'اسمها مشتق من الشكل الهندسي ذي الأضلاع الستة.',
      options: [
        'Hexagonal Architecture (المعمارية السداسية)',
        'Polling Architecture',
        'Spaghetti Architecture',
        'Monolithic SQL',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! ابتكر Alistair Cockburn المعمارية السداسية (Ports & Adapters) وهي تشترك في نفس فلسفة عزل الدومين.',
        'خطأ: Polling طريقة استعلام متكرر بالشبكة.',
        'خطأ: Spaghetti وصف سلبي للكود الفوضوي.',
        'خطأ: ليس اسم معمارية Ports & Adapters.',
      ],
      explanation: 'Clean و Hexagonal و Onion Architectures تشترك جميعها في قلب واحد: عزل الدومين وعكس التبعية.',
    },
    // MEDIUM (2)
    {
      id: 'clean-m1',
      archId: 'clean',
      difficulty: 'medium',
      category: 'trace',
      question: 'كيف ينجح TransferMoneyUseCase (الطبقة الداخلية) في حفظ الرصيد داخل PostgreSQL (الطبقة الخارجية) دون استيراد مكتبة PostgreSQL؟',
      hint: 'تذكّر حرف D في مبادئ SOLID (عكس التبعية).',
      options: [
        'بكتابة استعلام SQL نصياً داخل Entity',
        'بتعريف واجهة AccountRepository (Port) في الداخل، ثم تنفيذها بـ PostgresAccountRepo في الخارج وحقنها عبر Dependency Inversion',
        'بإرسال كلمة مرور قاعدة البيانات للمتصفح',
        'لا يمكن حفظ البيانات بدون استيراد المكتبة بالداخل',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: كتابة SQL داخل Entity يكسر العزل التام.',
        'صحيح! عكس التبعية (DIP) يقلب سهم الاستيراد فيعتمد المحوّل الخارجي على الواجهة المعرّفة بالداخل.',
        'خطأ: كارثة أمنية لا علاقة لها بالمعمارية.',
        'خطأ: Interfaces + Dependency Injection تحل هذه المسألة بأناقة تامة.',
      ],
      explanation: 'عكس التبعية (Dependency Inversion) هو الآلية البرمجية التي تجعل قاعدة التبعية نحو الداخل ممكنة عملياً.',
    },
    {
      id: 'clean-m2',
      archId: 'clean',
      difficulty: 'medium',
      category: 'scenario',
      question: 'تبني موقعاً تعريفياً بسيطاً لورشة سيارات (3 صفحات CRUD بسيطة سيعمل عليها مطور واحد لأسبوع). هل يُنصح بتطبيق 4 طبقات Clean Architecture كاملة له؟',
      hint: 'اسأل نفسك: هل تكلفة الطبقات والملفات الإضافية مبررة هنا؟',
      options: [
        'نعم، دائماً وإلزامياً لأي مشروع مهما كان حجمه',
        'لا؛ للمشاريع البسيطة جداً يُعد ذلك تعقيداً مبالغاً فيه (Over-engineering) يبطئ التسليم بلا عائد حقيقي',
        'نعم، لأن المتصفح يرفض تحميل CSS بدون 4 طبقات',
        'فقط إذا كانت الورشة تبيع سيارات كهربائية',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: المهندس الجيد يوازن بين التعقيد والقيمة الفعلية.',
        'صحيح! Clean Architecture مصممة للأنظمة الغنية بقواعد العمل التي تعيش وتتطور لسنوات.',
        'خطأ: المتصفح لا يشترط أي عدد طبقات.',
        'خطأ: نوع النشاط التجاري البسيط لا يغيّر حجم تعقيد البرمجية.',
      ],
      explanation: 'تجنب Over-engineering: استخدم Clean Architecture عندما تكون قواعد العمل معقدة وعمر النظام طويلاً.',
    },
    // HARD (2)
    {
      id: 'clean-h1',
      archId: 'clean',
      difficulty: 'hard',
      category: 'code',
      question: 'راجع كود كيان BankAccount التالي. أي سطر يخرق «قاعدة التبعية» في Clean Architecture؟',
      codeSnippet: {
        lang: 'TypeScript',
        code: `import { PrismaClient } from '@prisma/client'; // سطر 1

export class BankAccount {
  constructor(public id: string, private balance: number) {}
  debit(amount: number) {
    if (amount > this.balance) throw new Error('رصيد غير كافٍ');
    this.balance -= amount;
  }
}`,
      },
      hint: 'الـ Entity يجب أن يكون خالياً من أي استيراد لأطر أو قواعد بيانات خارجية!',
      options: [
        'السطر 1: استيراد @prisma/client داخل ملف Domain Entity يربط قلب الدومين بأداة تخزين خارجية',
        'السطر 4: استخدام كلمة private مع balance',
        'السطر 6: التحقق من كفاية الرصيد عبر if',
        'لا يوجد أي خرق في الكود',
      ],
      correctIndex: 0,
      optionExplanations: [
        'صحيح! حتى استيراد ORM واحد داخل كيان الدومين يكسر استقلاليته ويجعله عرضة لتغييرات Prisma.',
        'خطأ: التغليف (private balance) ممارسة ممتازة لحماية ثوابت الكيان (Invariants).',
        'خطأ: التحقق من الرصيد داخل BankAccount.debit هو بالضبط المكان الصحيح لقواعد العمل (Rich Domain Model)!',
        'خطأ: السطر 1 خرق صريح لقاعدة التبعية.',
      ],
      explanation: 'طبقة Domain Entities يجب أن تكون كود لغة برمجة نقي (Zero External Framework/ORM Imports).',
    },
    {
      id: 'clean-h2',
      archId: 'clean',
      difficulty: 'hard',
      category: 'concept',
      question: 'ما هو الخطأ المعماري المسمى «Anemic Domain Model» (نموذج الدومين الهزيل) الذي يقع فيه كثير من المطورين؟',
      hint: 'قارن بين كيان يحتوي قواعده مثل account.debit(500) وبين كيان عبارة عن حقول getters/setters فارغة فقط.',
      options: [
        'استخدام قاعدة بيانات سريعة جداً',
        'تحويل الـ Entities إلى مجرد هياكل بيانات فارغة (Getters/Setters فقط) ونثر كل قواعد العمل في خدمات خارجية',
        'تقليل عدد ملفات CSS',
        'استخدام TypeScript بدلاً من JavaScript',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: سرعة قاعدة البيانات لا علاقة لها بنموذج الدومين.',
        'صحيح! في Rich Domain Model تحمي الكيانات قواعدها بنفسها (مثل منع الرصيد السالب داخل debit) بدلاً من تركها مكشوفة.',
        'خطأ: لا علاقة له بـ CSS.',
        'خطأ: اللغة ليست السبب بل أسلوب تصميم الكيانات.',
      ],
      explanation: 'احرص أن تحوي الـ Entities سلوكها وقواعدها (Invariants) لا أن تكون مجرد أكياس بيانات فارغة.',
    },
    // EXPERT (2)
    {
      id: 'clean-x1',
      archId: 'clean',
      difficulty: 'expert',
      category: 'scenario',
      question: 'أين يُجمّع التطبيق القطع معاً ويربط الـ Interfaces بتطبيقاتها الفعلية (مثل ربط AccountRepository بـ PostgresAccountRepo) في Clean Architecture؟',
      hint: 'نقطة واحدة عند تشغيل البرنامج (main.ts) هي الوحيدة المسموح لها بمعرفة جميع الطبقات.',
      options: [
        'داخل كل Domain Entity',
        'في نقطة التجميع العليا عند بدء التشغيل المسماة Composition Root (مثل main.ts / DI Container)',
        'داخل ملف index.html',
        'داخل قاعدة البيانات عبر Trigger',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: الـ Entities لا تعرف شيئاً عن التطبيقات الخارجية.',
        'صحيح! Composition Root هي المكان الوحيد في أبعد حلقة الذي ينشئ المحوّلات ويحقنها داخل الـ Use Cases.',
        'خطأ: index.html ليس مكان تجميع تبعيات الخادم.',
        'خطأ: الـ Triggers داخل القاعدة لا تبني كائنات التطبيق.',
      ],
      explanation: 'حصر تجميع التبعيات في Composition Root يتيح تبديل Postgres بـ InMemoryRepo للاختبار بتغيير سطر واحد!',
    },
    {
      id: 'clean-x2',
      archId: 'clean',
      difficulty: 'expert',
      category: 'scenario',
      question: 'تحتاج خدمة بنكية مبنية بـ Clean Architecture إلى دعم واجهة gRPC وواجهة REST وأداة CLI في نفس الوقت لنفس عملية التحويل المالي. ما الذي يتغير وما الذي يبقى بلا لمس؟',
      hint: 'تذكّر أي الحلقات تمثل «قنوات الدخول» وأيها يمثل «قواعد العمل».',
      options: [
        'نعيد كتابة Use Cases و Entities 3 مرات لكل قناة',
        'تبقى Entities و TransferMoneyUseCase بلا تعديل سطر واحد، ونضيف فقط 3 Adapters خفيفة (REST Controller, gRPC Handler, CLI Command) تستدعي نفس الـ Use Case',
        'نحذف قاعدة البيانات وننشئ 3 قواعد منفصلة',
        'لا يمكن دعم أكثر من قناة دخول في Clean Architecture',
      ],
      correctIndex: 1,
      optionExplanations: [
        'خطأ: تكرار قواعد العمل 3 مرات يعني فشل العزل وتضارب القواعد عند أي تعديل.',
        'صحيح! هذه هي الذروة العملية لقوة Ports & Adapters: منطق عمل واحد يُخدم عبر عشرات القنوات الخارجية بسهولة.',
        'خطأ: طبقة التخزين مستقلة عن عدد قنوات الدخول.',
        'خطأ: تعدد قنوات الدخول (Driving Adapters) هو بالضبط سبب ابتكار Hexagonal/Clean Architecture.',
      ],
      explanation: 'في Clean Architecture، الويب و gRPC والـ CLI مجرد «تفاصيل توصيل» (Delivery Mechanisms) تستدعي نفس قلب الاستخدام.',
    },
  ],
}
