import { ArrowLeft, CheckCircle2, Layers, Lightbulb, Play, Server, Smartphone } from 'lucide-react'
import { useState } from 'react'

interface FoundationsLessonProps {
  onStartPath: (archId: string) => void
}

const DEMO_STAGES = [
  {
    id: 'idle',
    title: 'قبل الضغط: التطبيق ينتظر تفاعلك',
    detail: 'هاتفك (العميل Client) يعرض الشاشة، والخادم البعيد (Server) ينتظر طلبك في السحابة.',
  },
  {
    id: 'request',
    title: '1. انطلاق الطلب (Request) من هاتفك للسيرفر',
    detail: 'عندما تضغط «أظهر درجاتي»، يغلف التطبيق طلبك (هويتك + ما تريده) ويرسله عبر الإنترنت إلى السيرفر.',
  },
  {
    id: 'process',
    title: '2. السيرفر يفحص الطلب ويقرأ قاعدة البيانات (Database)',
    detail: 'يتأكد السيرفر من هويتك، ثم يسأل قاعدة البيانات عن درجاتك ويحضرها.',
  },
  {
    id: 'response',
    title: '3. عودة الرد (Response) وتحديث حالة الشاشة (State) ✓',
    detail: 'يعيد السيرفر الدرجات إلى هاتفك، فيحدّث التطبيق حالته وتظهر النتيجة فوراً أمام عينيك!',
  },
]

export function FoundationsLesson({ onStartPath }: FoundationsLessonProps) {
  const [demoStep, setDemoStep] = useState(0)

  const advanceDemo = () => {
    setDemoStep((prev) => (prev < DEMO_STAGES.length - 1 ? prev + 1 : 0))
  }

  return (
    <article className="foundations-shell">
      <header className="lesson-header">
        <div>
          <div className="lesson-meta-row">
            <span className="tag-chip">الدرس التمهيدي 00</span>
            <span className="tag-chip" style={{ color: 'var(--status-success)' }}>
              مخصص للبدء من الصفر (دقيقتان فقط)
            </span>
          </div>
          <h1 className="lesson-title">البداية من الصفر: كيف تعمل البرامج ولماذا نحتاج «معمارية»؟</h1>
          <p className="lesson-summary">
            قبل أن نسمع كلمات مثل <span className="mono">MVP</span> أو <span className="mono">gRPC</span> أو{' '}
            <span className="mono">Microservices</span>، دعنا نبني معاً الصورة الذهنية الكاملة ببساطة شديدة
            حتى لا تتوه بين المصطلحات أبداً!
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => onStartPath('mvc')}>
          <span>ابدأ الدرس 01: MVC</span>
          <ArrowLeft size={16} />
        </button>
      </header>

      {/* Interactive Mini Demo: Client -> Server -> DB -> Client */}
      <section className="wizard-card" style={{ marginBottom: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 14,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>أولاً: جرّب بنفسك رحلة نقرة واحدة في أي تطبيق</h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              اضغط الزر بالأسفل خطوة بعد خطوة لتفهم الأبطال الأربعة في عالم البرمجة: العميل، الطلب، السيرفر، والرد.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={advanceDemo} id="foundations-demo-btn">
            <Play size={15} />
            <span>
              {demoStep === 0
                ? 'اضغط: «أظهر درجاتي الجامعية»'
                : demoStep < DEMO_STAGES.length - 1
                  ? 'المحطة التالية ←'
                  : 'أعد التجربة من البداية'}
            </span>
          </button>
        </div>

        <div className="recommendation-grid" style={{ margin: '12px 0' }}>
          <div
            className="info-block"
            style={{
              borderColor: demoStep === 1 || demoStep === 3 ? 'var(--accent-primary)' : 'var(--border-subtle)',
              background: demoStep === 3 ? 'var(--status-success-soft)' : 'var(--bg-surface-2)',
            }}
          >
            <h3>
              <Smartphone size={17} color="var(--layer-ui)" />
              1. العميل (Client)
            </h3>
            <p>
              هاتفك أو متصفحك. هنا يعيش <strong>كود الواجهة</strong> و<strong>حالة الشاشة (State)</strong>.
            </p>
            {demoStep === 3 && (
              <div style={{ marginTop: 8, fontWeight: 700, color: 'var(--status-success)', fontSize: '0.86rem' }}>
                ✓ ظهرت النتيجة على الشاشة: المعدل 96% (ممتاز)
              </div>
            )}
          </div>

          <div
            className="info-block"
            style={{
              borderColor: demoStep === 1 || demoStep === 3 ? 'var(--layer-api)' : 'var(--border-subtle)',
            }}
          >
            <h3>
              <Layers size={17} color="var(--layer-api)" />
              2. الشبكة والبروتوكول (API)
            </h3>
            <p>
              لغة التفاهم التي تنقل <strong>الطلب (Request)</strong> و<strong>الرد (Response)</strong> بين الجهازين.
            </p>
            {(demoStep === 1 || demoStep === 3) && (
              <div style={{ marginTop: 8, fontWeight: 700, color: 'var(--layer-api)', fontSize: '0.84rem' }}>
                {demoStep === 1 ? '← الطلب في الطريق للسيرفر...' : '→ الرد عاد بنجاح للشاشة!'}
              </div>
            )}
          </div>

          <div
            className="info-block"
            style={{
              borderColor: demoStep === 2 ? 'var(--layer-system)' : 'var(--border-subtle)',
            }}
          >
            <h3>
              <Server size={17} color="var(--layer-system)" />
              3. الخادم والبيانات (Server & DB)
            </h3>
            <p>
              الجهاز القوي الذي يحفظ بيانات كل الطلاب ويعالج القواعد الأمنية والمالية.
            </p>
            {demoStep === 2 && (
              <div style={{ marginTop: 8, fontWeight: 700, color: 'var(--layer-system)', fontSize: '0.84rem' }}>
                ⚙️ جاري التحقق وجلب سجل الطالب من قاعدة البيانات...
              </div>
            )}
          </div>
        </div>

        <div className="golden-rule-banner" style={{ marginBottom: 0 }}>
          <strong>{DEMO_STAGES[demoStep].title}:</strong> {DEMO_STAGES[demoStep].detail}
        </div>
      </section>

      {/* Why Architecture Matters */}
      <section className="story-grid">
        <div className="story-card">
          <h3>
            <Lightbulb size={18} color="var(--layer-api)" />
            ثانياً: لماذا تنهار المشاريع بدون «معمارية»؟
          </h3>
          <p>
            عندما تكتب برنامجاً صغيراً من 50 سطراً (مثل واجب جامعي بسيط)، يمكنك وضع كل شيء في ملف واحد.
            لكن عندما يكبر التطبيق لـ 50 ألف سطر ويعمل عليه 5 مبرمجين، يتحول الملف الواحد إلى{' '}
            <strong>«كود معكرونة» (Spaghetti Code)</strong>: تصلح زراً في الشاشة فينهار حساب الفواتير!
            المعمارية ببساطة هي <strong>«خريطة ترتيب الغرف والمسؤوليات»</strong> قبل البناء.
          </p>
        </div>

        <div className="story-card">
          <h3>
            <CheckCircle2 size={18} color="var(--status-success)" />
            كيف تتعلم من هذه المنصة وتصل لاستيعاب 100%؟
          </h3>
          <p>
            لا تحفظ المصطلحات الإنجليزية! في كل درس ابدأ بمستوى <strong>«مبسّط»</strong>: اقرأ التشبيه
            الواقعي، ثم اضغط زر <strong>«جرّب بنفسك»</strong> وشاهد الرحلة في الـ 3D خطوة بخطوة حتى تعود
            النتيجة لشاشتك. وإذا صادفك أي مصطلح إنجليزي تحته خط منقّط، <strong>انقر عليه</strong> ليظهر
            شرحه البسيط فوراً!
          </p>
        </div>
      </section>

      {/* Visual Map of the 3 Layers (Eliminating MVP vs RPC confusion forever!) */}
      <section className="wizard-card" style={{ marginBottom: 22 }}>
        <h2 style={{ margin: '0 0 6px', fontSize: '1.18rem' }}>
          ثالثاً: سرّ الفهم الكامل — المعماريات ليست كلها في سلة واحدة!
        </h2>
        <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '0.93rem' }}>
          أكبر سبب لارتباك الطلاب هو الخلط بين الأسماء (مثل مقارنة <span className="mono">MVP</span> مع{' '}
          <span className="mono">gRPC</span>). الحقيقة أنها تنقسم إلى <strong>3 طبقات متكاملة</strong> تعمل
          معاً في نفس التطبيق:
        </p>

        <div className="recommendation-grid" style={{ margin: 0 }}>
          <div className="rec-layer-card">
            <span className="tag-chip layer-ui" style={{ alignSelf: 'flex-start' }}>
              الطبقة ١ · داخل التطبيق
            </span>
            <h3 style={{ margin: 0 }}>تنظيم الكود والواجهات</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', flex: 1 }}>
              تجيب عن: <em>«كيف أرتب ملفات الشاشة والبيانات داخل التطبيق؟»</em>
              <br />
              تشبيه المطعم: ترتيب المهام بين النادل والمطبخ والصحن.
            </p>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--layer-ui)', fontWeight: 600 }}>
              MVC · MVP · MVVM · MVI · Clean
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onStartPath('mvc')}>
              ابدأ بهذه الطبقة (الدرس 01)
            </button>
          </div>

          <div className="rec-layer-card">
            <span className="tag-chip layer-api" style={{ alignSelf: 'flex-start' }}>
              الطبقة ٢ · فوق الشبكة
            </span>
            <h3 style={{ margin: 0 }}>التواصل والـ APIs</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', flex: 1 }}>
              تجيب عن: <em>«كيف يتخاطب تطبيقك مع السيرفر أو سيرفر مع سيرفر آخر؟»</em>
              <br />
              تشبيه المطعم: هل نطلب بالبريد أم بالمكالمة أم بشيفرة مضغوطة؟
            </p>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--layer-api)', fontWeight: 600 }}>
              RPC · JSON-RPC · gRPC · REST · GraphQL · WS
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onStartPath('rpc')}>
              انتقل لطبقة التواصل (الدرس 06)
            </button>
          </div>

          <div className="rec-layer-card">
            <span className="tag-chip layer-system" style={{ alignSelf: 'flex-start' }}>
              الطبقة ٣ · السحابة والنظام ككل
            </span>
            <h3 style={{ margin: 0 }}>معمارية النظام الكلي</h3>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', flex: 1 }}>
              تجيب عن: <em>«كيف نوزّع المشروع الكبير على السيرفرات ونتحمل الضغط؟»</em>
              <br />
              تشبيه المطعم: مطبخ واحد كبير أم سلسلة مطابخ متخصصة أم توصيل عند الطلب؟
            </p>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--layer-system)', fontWeight: 600 }}>
              Monolith · Microservices · Event-Driven · Serverless
            </div>
            <button type="button" className="btn btn-sm" onClick={() => onStartPath('monolith')}>
              انتقل لطبقة النظام (الدرس 12)
            </button>
          </div>
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button type="button" className="btn btn-primary" onClick={() => onStartPath('mvc')}>
          <span>ممتاز، فهمت الصورة الكاملة! لنبدأ الدرس 01: MVC</span>
          <ArrowLeft size={16} />
        </button>
      </div>
    </article>
  )
}
