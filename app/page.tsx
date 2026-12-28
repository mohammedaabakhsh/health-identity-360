"use client";

import { useState, useRef, useEffect } from "react";

type View = "overview" | "sharing" | "emergency" | "family";
type TimelineItem = {
  date: string;
  title: string;
  detail: string;
  source: string;
  tone: "teal" | "blue" | "green";
};

const navigation: Array<{ id: View; label: string; icon: string }> = [
  { id: "overview", label: "ملخص الهوية", icon: "⌂" },
  { id: "sharing", label: "المشاركة والصلاحيات", icon: "◌" },
  { id: "emergency", label: "بطاقة الطوارئ", icon: "✚" },
  { id: "family", label: "الأسرة والتطعيمات", icon: "♙" },
];

const initialTimeline: TimelineItem[] = [
  {
    date: "اليوم 10:42 ص",
    title: "متابعة في عيادة القلب",
    detail: "تم تحديث الخطة العلاجية وإضافة القياسات المعتمدة.",
    source: "مستشفى الجامعة",
    tone: "teal",
  },
  {
    date: "02 يوليو 2026",
    title: "نتيجة تحليل دم شامل",
    detail: "أضيفت النتائج إلى السجل الصحي الموحّد.",
    source: "مختبر الرعاية",
    tone: "blue",
  },
  {
    date: "15 مايو 2026",
    title: "تطعيم الإنفلونزا الموسمية",
    detail: "جرعة مكتملة ومثبتة في سجل التطعيمات.",
    source: "مركز الرعاية الأولية",
    tone: "green",
  },
];

function Logo({ small = false }: { small?: boolean }) {
  return (
    <span className={small ? "brand brand-small" : "brand"}>
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36">
          <path d="M18 29.2S6.2 22 6.2 13.3c0-4.9 5.8-7.6 9.3-4.1 1.2 1.1 1.9 2.6 2.5 4.1.7-1.5 1.4-3 2.6-4.1 3.5-3.5 9.2-.8 9.2 4.1 0 8.7-11.8 15.9-11.8 15.9Z" />
          <path d="M9.2 18h4.1l1.9-3.7 3.4 8 2.5-4.6h5.6" />
        </svg>
      </span>
      <span>
        <b>الهوية الصحية</b>
        <em>360</em>
      </span>
    </span>
  );
}

function DemoQr() {
  return (
    <svg className="demo-qr" viewBox="0 0 88 88" aria-hidden="true">
      <rect width="88" height="88" rx="10" fill="#fff" />
      <g fill="currentColor">
        <path d="M8 8h23v23H8V8Zm5 5v13h13V13H13Zm41-5h23v23H54V8Zm5 5v13h13V13H59ZM8 54h23v23H8V54Zm5 5v13h13V59H13ZM39 8h6v6h-6V8Zm0 12h6v12h-6V20Zm8 4h6v6h-6v-6Zm0 12h6v6h-6v-6Zm8 0h6v6h-6v-6Zm8 0h6v6h-6v-6Zm-24 8h6v6h-6v-6Zm8 8h6v6h-6v-6Zm8-8h6v12h-6V44Zm8 16h12v6H63v-6Zm-24 8h6v6h-6v-6Zm8 0h6v6h-6v-6Zm8 0h6v6h-6v-6Zm16 0h6v6h-6v-6Zm-8 8h6v6h-6v-6Zm8 0h12v6H63v-6Z" />
      </g>
    </svg>
  );
}

function SectionHeading({
  overline,
  title,
  text,
}: {
  overline: string;
  title: string;
  text: string;
}) {
  return (
    <div className="section-heading">
      <span>{overline}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [stage, setStage] = useState<"arrival" | "scan" | "card" | "log" | null>(null);
  const [personal, setPersonal] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const remember = () => { trigger.current = document.activeElement as HTMLElement; };
  const finish = () => {
    setStage(null);
    setPersonal(false);
    requestAnimationFrame(() => trigger.current?.focus());
  };
  const [logs, setLogs] = useState<string[]>([]);
  const openCard = () => {
    if (!stage) remember();
    setPersonal(false);
    const time = new Date().toLocaleTimeString("ar-SA");
    setLogs(items => [time, ...items]);
    setStage("card");
  };
  const [timeline, setTimeline] = useState<TimelineItem[]>(initialTimeline);
  const [toast, setToast] = useState("");

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2800);
  };

  const showPrototype = () => {
    document.getElementById("prototype")?.scrollIntoView({ behavior: "smooth" });
  };

  const addDemoRecord = () => {
    setTimeline((items) => [
      {
        date: "الآن",
        title: "مراجعة قائمة الأدوية",
        detail: "راجعت عيادة القلب الوصفات الثلاث الحالية.",
        source: "مستشفى الجامعة",
        tone: "teal",
      },
      ...items,
    ]);
    notify("أُضيفت المراجعة إلى سجل الجلسة");
  };

  return (
    <main className="site-shell" dir="rtl">
      <header className="site-header">
        <Logo />
        <nav aria-label="التنقل الرئيسي">
          <a href="#idea">الفكرة</a>
          <a href="#journey">كيف تعمل</a>
          <a href="#prototype">الهوية الصحية</a>
          <a href="#privacy">الخصوصية</a>
        </nav>
        <button className="header-action" onClick={showPrototype}>
          استكشف الهوية
          <span aria-hidden="true">←</span>
        </button>
      </header>

      <section className="origin" id="story">
        <SectionHeading overline="قصة الهوية الصحية 360" title="من واقع تجربة… بدأت الفكرة"
          text="وصل مريض إلى الطوارئ في حالة حرجة. لم يستطع الإجابة عن أسئلة الطبيب، ولم يعرف مرافقوه أسماء أدويته أو ما إذا كان يعاني من حساسية تجاه أحدها." />
        <div>
          <strong>كيف يعرف الطبيب ما يحتاجه حين يتعذّر على المريض الكلام؟</strong>
          <p>من هذا السؤال بدأتُ بتصميم هوية صحية تتيح للطبيب المخوّل الاطلاع على المعلومات الحرجة عبر رمز الطوارئ، مع الحفاظ على خصوصية بقية الملف.</p>
          <div className="identity-actions">
            <button className="primary-button" onClick={() => {remember(); setStage(null); setPersonal(true); revealPanel();}}>أنشئ هويتك الصحية <span aria-hidden="true">←</span></button>
            <button className="subtle" onClick={() => {remember(); setPersonal(false); setStage("arrival"); revealPanel();}}>جرّب سيناريو الطوارئ</button>
          </div>
        </div>
      </section>
      {stage && <EmergencyPanel stage={stage} next={() => stage === "arrival" ? setStage("scan") : stage === "scan" ? openCard() : setStage("log")} time={logs[0]} close={finish} />}
      {personal && <PersonalIdentity close={finish} />}

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><i />رعاية صحية مستمرة</span>
          <h1>
            هوية صحية واحدة.
            <em> رعاية لا تنقطع.</em>
          </h1>
          <p>
            سجل صحي موحّد يتيح للفرد التحكم في
            مشاركة بياناته بين الجهات الصحية والأهل والطوارئ.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={showPrototype}>
              استكشف الملف الصحي
              <span aria-hidden="true">←</span>
            </button>
            <a className="text-link" href="#journey">كيف تتحرك المعلومة؟</a>
          </div>
          <div className="hero-note">
            <span>الطوارئ</span>
            <p>المعلومات الحرجة في متناول الفريق الطبي.</p>
          </div>
        </div>

        <div className="hero-visual" aria-label="تصور لبطاقة الهوية الصحية">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="identity-card">
            <div className="sample-label">بطاقة الهوية</div>
            <div className="identity-top">
              <div className="avatar">ن</div>
              <div>
                <span>الهوية الصحية 360</span>
                <b>نورة العتيبي</b>
                <small>H360-04218 · ملف موحّد</small>
              </div>
              <i className="verified">✓</i>
            </div>
            <div className="identity-data">
              <div>
                <span>فصيلة الدم</span>
                <b>O+</b>
              </div>
              <div className="attention">
                <span>تنبيه مهم</span>
                <b>حساسية دوائية</b>
              </div>
              <div>
                <span>آخر تحديث</span>
                <b>اليوم</b>
              </div>
            </div>
            <div className="identity-foot">
              <div className="access-state"><i />الوصول تحت تحكم صاحب الهوية</div>
              <button onClick={openCard}>بطاقة الطوارئ</button>
            </div>
          </div>
          <div className="qr-card">
            <DemoQr />
            <div>
              <span>رمز الطوارئ</span>
              <b>المعلومة الحرجة فقط</b>
            </div>
          </div>
          <div className="permission-card">
            <span className="permission-icon">◌</span>
            <div>
              <b>موافقة واضحة</b>
              <small>كل جهة ترى ما تحتاجه فقط</small>
            </div>
          </div>
        </div>
      </section>

      <section id="idea" className="idea-section">
        <SectionHeading
          overline="01 — الفكرة"
          title="المعلومة تتبع صاحبها، لا المكان الذي زاره."
          text="بدل تشتت البيانات بين الزيارات والجهات، تصبح رحلة الرعاية في سجل واحد منظم وقابل للمشاركة بإذن."
        />
        <div className="idea-grid">
          <article>
            <span>01</span>
            <i className="icon-teal">▤</i>
            <h3>ملف موحّد</h3>
            <p>الزيارات، الوصفات، المختبرات والتطعيمات في تسلسل صحي واحد.</p>
          </article>
          <article>
            <span>02</span>
            <i className="icon-blue">◌</i>
            <h3>مشاركة بإذن</h3>
            <p>صلاحيات دقيقة تحدد لكل جهة ما يمكنها الاطلاع عليه ولمدة محددة.</p>
          </article>
          <article>
            <span>03</span>
            <i className="icon-red">✚</i>
            <h3>استجابة أسرع</h3>
            <p>بطاقة طوارئ عبر QR تعرض المعلومات الحرجة دون كشف كامل السجل.</p>
          </article>
        </div>
      </section>

      <section id="journey" className="journey-section">
        <SectionHeading
          overline="02 — رحلة المعلومات"
          title="شبكة واحدة حول الفرد."
          text="كل طرف في المنظومة له دور محدد وصلاحية واضحة، بينما تبقى الهوية الصحية هي نقطة التنظيم والرجوع."
        />
        <div className="ecosystem">
          <div className="ecosystem-core">
            <Logo small />
            <b>السجل الموحّد</b>
            <span>يُنظّم ولا يملك البيانات</span>
          </div>
          <div className="ecosystem-grid">
            <article><i>♙</i><b>المريض</b><span>يتحكم ويطّلع</span></article>
            <article><i>♧</i><b>الأهل</b><span>وصول أسري مصرح</span></article>
            <article><i>✚</i><b>المستشفى</b><span>زيارات وسجل علاجي</span></article>
            <article><i>◈</i><b>الصيدلية</b><span>وصفات وصرف فقط</span></article>
            <article><i>▱</i><b>التأمين</b><span>بيانات المطالبة اللازمة</span></article>
            <article><i>⚑</i><b>الإسعاف</b><span>بيانات حرجة عند الحاجة</span></article>
          </div>
        </div>
        <div className="journey-footer">
          <span>إضافة موثّقة من جهة صحية</span>
          <i>←</i>
          <span>سجل موحّد</span>
          <i>←</i>
          <span>وصول مصرح ومحدود</span>
        </div>
      </section>

      <section id="prototype" className="prototype-section">
        <div className="prototype-intro">
          <SectionHeading
            overline="03 — استكشف الهوية"
            title="ملفك الصحي في مكان واحد."
            text="تابع زياراتك، وراجع صلاحيات المشاركة، واطّلع على بطاقة الطوارئ."
          />
          <span className="demo-status"><i />ملفي الصحي</span>
        </div>

        <div className="app-frame">
          <aside className="app-sidebar">
            <Logo small />
            <span className="sidebar-label">القائمة</span>
            <nav aria-label="أقسام الهوية الصحية">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  className={view === item.id ? "active" : ""}
                  onClick={() => setView(item.id)}
                >
                  <i>{item.icon}</i>
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="sidebar-trust">
              <i>⌾</i>
              <p><b>خصوصية أولًا</b><span>صلاحيات وسجل وصول واضحان</span></p>
            </div>
          </aside>

          <section className="app-content">
            <div className="app-topline">
              <div>
                <span>الهوية الصحية 360 / ملفي الصحي</span>
                <h2>{navigation.find((item) => item.id === view)?.label}</h2>
              </div>
              <button className="outline-button" onClick={openCard}>
                <i>✚</i> فتح بطاقة الطوارئ
              </button>
            </div>

            {view === "overview" && (
              <Overview
                timeline={timeline}
                onAdd={addDemoRecord}
                onShare={() => setView("sharing")}
              />
            )}
            {view === "sharing" && <Sharing onNotice={notify} logs={logs} />}
            {view === "emergency" && <Emergency onOpen={openCard} />}
            {view === "family" && <Family onNotice={notify} />}
          </section>
        </div>
      </section>

      <section id="privacy" className="privacy-section">
        <div className="privacy-copy">
          <span className="eyebrow"><i />الخصوصية جزء من التصميم</span>
          <h2>ما يُشارك لا يتجاوز ما تسمح به.</h2>
          <p>
            قيمة الفكرة ليست في تجميع بيانات أكثر؛ بل في إعطاء الفرد طريقة
            واضحة وآمنة لتنظيم الوصول إلى بياناته الصحية.
          </p>
        </div>
        <div className="privacy-list">
          <article><i>01</i><div><b>موافقة قابلة للإدارة</b><span>يحدد صاحب الهوية الجهة والبيانات والمدة.</span></div></article>
          <article><i>02</i><div><b>صلاحيات حسب الحاجة</b><span>الصيدلية لا ترى ما يحتاجه المستشفى، والعكس صحيح.</span></div></article>
          <article><i>03</i><div><b>سجل وصول قابل للمراجعة</b><span>كل اطلاع يترك أثرًا واضحًا لصاحب السجل.</span></div></article>
        </div>
      </section>

      <section className="scope-section">
        <div>
          <span>خدمات الهوية</span>
          <h2>نبدأ بما يحل المشكلة فعلًا.</h2>
        </div>
        <div className="scope-chips">
          <span>ملف صحي موحّد</span>
          <span>الأطفال والتطعيمات</span>
          <span>مشاركة بصلاحيات</span>
          <span>بطاقة طوارئ QR</span>
          <span>تنبيهات مهمة</span>
        </div>
      </section>

      <footer>
        <Logo small />
        <p>هوية صحية واحدة. رعاية لا تنقطع.</p>
        <span>Health Identity 360</span>
      </footer>


      {toast && <div className="toast">✓ {toast}</div>}
    </main>
  );
}

function Overview({
  timeline,
  onAdd,
  onShare,
}: {
  timeline: TimelineItem[];
  onAdd: () => void;
  onShare: () => void;
}) {
  return (
    <>
      <section className="patient-panel">
        <div className="patient-summary">
          <div className="avatar large">ن</div>
          <div>
            <span>صاحبة الهوية</span>
            <h3>نورة العتيبي</h3>
            <p>H360-04218 · آخر تحديث اليوم 10:42 ص</p>
          </div>
          <b className="verified-chip">✓ هوية موثقة</b>
        </div>
        <div className="patient-controls">
          <button className="mini-primary" onClick={onShare}>إدارة المشاركة</button>
          <span>صاحب الهوية هو المتحكم</span>
        </div>
      </section>

      <div className="metric-grid">
        <Metric icon="♥" color="red" label="تنبيه دوائي" value="1" sub="يحتاج انتباه" />
        <Metric icon="◈" color="blue" label="الأدوية الحالية" value="3" sub="وصفات نشطة" />
        <Metric icon="✓" color="green" label="التطعيمات" value="12" sub="مكتملة حسب العمر" />
        <Metric icon="⌘" color="amber" label="الجهات المرتبطة" value="6" sub="وصول مصرح" />
      </div>

      <div className="overview-grid">
        <section className="timeline-card">
          <div className="card-heading">
            <div><h3>آخر التحديثات الصحية</h3><p>تسلسل زمني من جهات مخوّلة</p></div>
            <button onClick={onAdd}>＋ إضافة مراجعة</button>
          </div>
          {timeline.slice(0, 4).map((item, index) => (
            <article className="timeline-row" key={`${item.title}-${index}`}>
              <i className={item.tone} />
              <div><span>{item.date}</span><b>{item.title}</b><p>{item.detail}</p></div>
              <em>{item.source}</em>
            </article>
          ))}
        </section>
        <aside className="quick-card">
          <div className="card-heading"><div><h3>ماذا يرى كل طرف؟</h3><p>مشاركة حسب الحاجة</p></div></div>
          <div className="quick-row"><i className="teal">✚</i><div><b>الجهة الصحية</b><span>سجل الزيارة والمعلومات الطبية اللازمة</span></div></div>
          <div className="quick-row"><i className="blue">◈</i><div><b>الصيدلية</b><span>الوصفات الفعالة فقط</span></div></div>
          <div className="quick-row"><i className="red">⚑</i><div><b>الطوارئ</b><span>المعلومات الحرجة عند المسح</span></div></div>
        </aside>
      </div>
    </>
  );
}

function Metric({
  icon,
  color,
  label,
  value,
  sub,
}: {
  icon: string;
  color: string;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <article className="metric-card">
      <i className={color}>{icon}</i>
      <div><span>{label}</span><b>{value}</b><small>{sub}</small></div>
    </article>
  );
}

function Sharing({ onNotice, logs }: { logs: string[]; onNotice: (message: string) => void }) {
  const permissions = [
    ["مستشفى الجامعة", "الزيارات، النتائج والوصفات المرتبطة بالعلاج", "نشط حتى نهاية الزيارة", "✚"],
    ["صيدلية الشفاء", "الوصفات الفعالة وجرعاتها فقط", "وصول محدود", "◈"],
    ["جهة التأمين", "بيانات مطالبة محددة دون تفاصيل غير لازمة", "بانتظار موافقة", "▱"],
  ];

  return (
    <section className="sharing-layout">
      <div className="sharing-copy">
        <span className="page-kicker">قرار المشاركة بيد الفرد</span>
        <h3>تحكم واضح في البيانات، لا موافقات مبهمة.</h3>
        <p>كل إذن يوضح الجهة، الجزء المشارك، وحالة الوصول. ويمكن مراجعته أو إيقافه من مكان واحد.</p>
        <div className="access-log"><i>⌾</i><div><b>سجل الوصول</b><span>{logs.length ? `الطوارئ · آخر اطلاع ${logs[0]} · عدد مرات الاطلاع في الجلسة ${logs.length}` : "لم تُفتح بطاقة الطوارئ في هذه الجلسة"}</span></div></div>
      </div>
      <div className="permission-list">
        {permissions.map(([name, detail, state, icon]) => (
          <article key={name}>
            <i>{icon}</i>
            <div><b>{name}</b><p>{detail}</p><span>{state}</span></div>
            <button onClick={() => onNotice(`تفاصيل صلاحية ${name} `)}>عرض</button>
          </article>
        ))}
      </div>
    </section>
  );
}

function Emergency({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="emergency-layout">
      <div className="qr-explainer">
        <div className="large-qr"><DemoQr /></div>
        <span>QR للطوارئ</span>
        <h3>مسح سريع، ومعلومة محددة.</h3>
        <p>يعرض هذا المسار المعلومات الحرجة فقط لدعم الاستجابة الطبية، دون فتح كامل الملف الصحي.</p>
        <button className="mini-primary" onClick={onOpen}>عرض البطاقة</button>
      </div>
      <article className="emergency-preview">
        <div className="emergency-preview-head"><i>✚</i><div><span>وضع الطوارئ</span><h3>بطاقة المعلومات الحرجة</h3></div><b>محدود</b></div>
        <CriticalData />
        <p>الوصول في هذا الوضع مسجل ومقيد بالمعلومات اللازمة للحالة.</p>
      </article>
    </section>
  );
}

function Family({ onNotice }: { onNotice: (message: string) => void }) {
  return (
    <section className="family-layout">
      <div className="family-copy">
        <span className="page-kicker">من ملف الأسرة</span>
        <h3>ملفات الأطفال وتطعيماتهم في مكان واضح لولي الأمر.</h3>
        <p>يكون الوصول إلى بيانات الطفل تحت صلاحية ولي الأمر، مع تنبيهات للمواعيد والتطعيمات المهمة.</p>
        <div className="upcoming-note"><i>◷</i><div><b>تذكير تطعيم</b><span>جرعة سالم القادمة بعد 12 يومًا</span></div><button onClick={() => onNotice("موعد سالم القادم بعد 12 يومًا")}>تفعيل</button></div>
      </div>
      <div className="children-list">
        <article><div className="child-avatar">ل</div><div><b>ليان العتيبي</b><p>8 سنوات · ملف مكتمل</p><span>التطعيمات مكتملة ✓</span></div><button onClick={() => onNotice("ليان · 8 سنوات · التطعيمات مكتملة")}>فتح الملف</button></article>
        <article><div className="child-avatar blue">س</div><div><b>سالم العتيبي</b><p>4 سنوات · موعد قريب</p><span className="warning">تطعيم قادم</span></div><button onClick={() => onNotice("سالم · 4 سنوات · التطعيم القادم بعد 12 يومًا")}>فتح الملف</button></article>
      </div>
    </section>
  );
}

function CriticalData() {
  return <>
    <div className="modal-data critical">
      <div className="danger-box"><span>حساسية دوائية شديدة</span><b>البنسلين · تأق سابق</b></div>
      <div><span>فصيلة الدم</span><b dir="ltr">O+</b></div>
      <div><span>الحالات المزمنة</span><b>ارتفاع ضغط الدم وارتفاع الكوليسترول</b></div>
      <div><span>الأدوية الحالية والجرعات المسجّلة</span>
        <b>أملوديبين · ٥ ملغ يوميًا</b>
        <b>لوسارتان · ٥٠ ملغ يوميًا</b>
        <b>أتورفاستاتين · ٢٠ ملغ يوميًا</b>
      </div>
    </div>
    <div className="modal-contact"><span>جهة اتصال الطوارئ</span><b>أحمد العتيبي · أخ</b></div>
  </>;
}

function EmergencyPanel({stage, next, time, close}: {
  stage: "arrival" | "scan" | "card" | "log"; next: () => void; time?: string; close: () => void;
}) {
  useEffect(revealPanel, [stage]);
  return <section id="identity-panel" tabIndex={-1} className="emergency-modal inline-panel" aria-labelledby="case-title">
    <button className="modal-close" onClick={close} aria-label="إغلاق">×</button>
    <div aria-live="polite">
      <div className="modal-title"><i>✚</i><div><span>قسم الطوارئ · مستشفى الجامعة</span>
        <h2 id="case-title">{{arrival:"وصول نورة إلى الطوارئ",scan:"رمز الطوارئ",card:"بطاقة المعلومات الحرجة",log:"سجل الاطلاع"}[stage]}</h2>
      </div></div>
      {stage === "arrival" && <><p>وصلت نورة فاقدةً للوعي. سألتَ أخاها عن أدويتها، فأجابك:</p>
        <blockquote>«أعرف أنها تأخذ علاجًا للضغط، لكن ما أعرف اسمه، ولا أعرف إذا عندها حساسية من دواء معيّن.»</blockquote>
        <p>أنت طبيب الطوارئ. ما المعلومات التي يمكنك الوصول إليها الآن؟</p></>}
      {stage === "scan" && <><div className="scan"><DemoQr /></div>
        <p>على بطاقة نورة رمز للطوارئ. حدّدت نورة مسبقًا المعلومات التي تتيحها للفريق الطبي المخوّل إذا تعذّر عليها إعطاء الموافقة لحظة وصولها.</p>
        <p>بعد المسح تظهر المعلومات الحرجة فقط، ويُسجّل وقت الاطلاع والجهة.</p></>}
      {stage === "card" && <>
        <div className="modal-person"><div className="avatar">ن</div><div><b>نورة العتيبي</b><span>آخر تحديث من مستشفى الجامعة · اليوم 10:42 ص</span></div></div>
        <CriticalData /><p>سُجّل الاطلاع في هذه الجلسة عند {time}.</p></>}
      {stage === "log" && <><p>اطّلع طبيب الطوارئ في مستشفى الجامعة على بطاقة نورة عند {time}.</p>
        <blockquote>ظهرت حساسية البنسلين وأسماء الأدوية وجرعاتها. بقيت نتائج التحاليل وتفاصيل الزيارات خارج نطاق الاطلاع.</blockquote>
        <p>تستطيع نورة مراجعة هذا الحدث من «المشاركة والصلاحيات».</p></>}
    </div>
    <button className="primary-button" onClick={stage === "log" ? close : next}>
      {{arrival:"الانتقال إلى رمز الطوارئ",scan:"مسح الرمز وعرض البطاقة",card:"عرض سجل الاطلاع",log:"إنهاء السيناريو"}[stage]}
    </button>
  </section>;
}

function revealPanel() {
  requestAnimationFrame(() => {
    const panel = document.getElementById("identity-panel");
    panel?.focus({preventScroll:true});
    panel?.scrollIntoView({block:"start",behavior:"instant"});
  });
}

const emptyIdentity = {name:"", age:"", blood:"", allergies:"", conditions:"", meds:"", contact:""};
function PersonalIdentity({close}: {close:()=>void}) {
  const [info,setInfo] = useState(emptyIdentity);
  const [step,setStep] = useState<"form"|"identity"|"doctor">("form");
  useEffect(revealPanel,[step]);
  const bind = (key:keyof typeof info) => ({
    value:info[key],
    onChange:(event:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>{
      setInfo({...info,[key]:event.target.value});
    }
  });
  const value = (key:keyof typeof info) => info[key].trim() || "غير محدد";
  return <section className="inline-panel identity-panel" id="identity-panel" tabIndex={-1} aria-labelledby="identity-title">
    <button className="modal-close" aria-label="إغلاق ومسح البيانات" onClick={close}>×</button>
    <span className="page-kicker">الهوية الصحية 360</span>
    <h2 id="identity-title">{{form:"أنشئ هويتك الصحية",identity:"بطاقتك الصحية",doctor:"بطاقة الطوارئ من منظور الطبيب"}[step]}</h2>
    {step==="form" ? <form autoComplete="off" onSubmit={e=>{e.preventDefault();if(info.name.trim())setStep("identity")}}>
      <p>استخدم اسمًا مستعارًا وبيانات افتراضية. تبقى البيانات في الصفحة حتى إغلاق البطاقة أو تحديث الصفحة.</p>
      <div className="identity-fields">
        <label>الاسم<input {...bind("name")} required pattern=".*\S.*" maxLength={55} placeholder="مثال، سارة" /></label>
        <label>العمر بالسنوات<input {...bind("age")} type="number" inputMode="numeric" min="0" max="130" placeholder="مثل ٣٤"/></label>
        <label>فصيلة الدم<select {...bind("blood")}><option value="">غير محددة</option>{["O+","O-","A+","A-","B+","B-","AB+","AB-"].map(b=><option key={b} value={b} dir="ltr">{b}</option>)}</select></label>
        <label>رقم التواصل للطوارئ<input type="tel" {...bind("contact")} maxLength={24} placeholder="05X XXX XXXX" /></label>
        <label>الحساسية وشدتها<textarea {...bind("allergies")} maxLength={300} placeholder="المادة المسببة للحساسية وشدة التفاعل"/></label>
        <label>الأمراض المزمنة<textarea {...bind("conditions")} maxLength={300} placeholder="اذكر الحالات المعروفة"/></label>
        <label className="wide">الأدوية والجرعات<textarea {...bind("meds")} maxLength={600} placeholder="اكتب اسم كل دواء وجرعته في سطر مستقل"/></label>
      </div>
      <div className="identity-actions"><button className="primary-button">إصدار البطاقة</button>
        <button type="button" className="subtle" onClick={()=>setInfo({name:"نورة",age:"40",blood:"O+",conditions:"ارتفاع ضغط الدم وارتفاع الكوليسترول",allergies:"البنسلين · حساسية شديدة",meds:"أملوديبين · ٥ ملغ يوميًا\nلوسارتان · ٥٠ ملغ يوميًا\nأتورفاستاتين · ٢٠ ملغ يوميًا",contact:""})}>تعبئة بيانات نورة</button></div>
    </form> : <>
      {step==="identity" ? <div className="my-pass">
        <div><Logo small/><h3>{value("name")}</h3>
        <div>العمر · {value("age")}</div><div>فصيلة الدم · <bdi dir="ltr">{value("blood")}</bdi></div></div>
        <button onClick={()=>setStep("doctor")} aria-label="فتح بطاقة الطوارئ"><DemoQr/><span>اضغط للعرض</span></button>
      </div> : <h3>{value("name")} · العمر {value("age")}</h3>}
      {step==="identity" && <p>الرمز داخل البطاقة يفتح عرض الطبيب بالضغط عليه فقط.</p>}
      <div className="modal-data critical">
        <div className="danger-box"><span>الحساسية وشدتها</span><b>{value("allergies")}</b></div>
        <div><span>فصيلة الدم</span><b dir="ltr">{value("blood")}</b></div>
        <div><span>الأمراض المزمنة</span><b>{value("conditions")}</b></div>
        <div><span>رقم التواصل للطوارئ</span><b dir="ltr">{value("contact")}</b></div>
        <div><span>الأدوية والجرعات</span><b>{value("meds")}</b></div>
      </div>
      <div className="identity-actions">
        <button className="primary-button" onClick={()=>setStep(step==="identity"?"doctor":"identity")}>{step==="identity"?"عرض البطاقة من منظور الطبيب":"العودة إلى بطاقتي"}</button>
        <button className="subtle" onClick={()=>setStep("form")}>تعديل البيانات</button>
        <button className="subtle" onClick={close}>مسح وإغلاق</button>
      </div>
    </>}
  </section>;
}
