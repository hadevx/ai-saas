import { useInView } from '../hooks/useInView';

const steps = [
  {
    num: '01',
    title: 'ربط بياناتك',
    desc:  'وصّل مصادر بياناتك — CRM، موقعك، ومنصات التواصل الاجتماعي — في بضع خطوات بسيطة.',
    tag:   'الإعداد',
  },
  {
    num: '02',
    title: 'أطلق حملاتك',
    desc:  'صمم وأطلق حملات تسويقية احترافية مدعومة بالذكاء الاصطناعي بضغطة زر واحدة.',
    tag:   'التنفيذ',
  },
  {
    num: '03',
    title: 'قِس وحسّن',
    desc:  'تابع أداء حملاتك في الوقت الفعلي واحصل على توصيات ذكية لتحسين النتائج باستمرار.',
    tag:   'النمو',
  },
];

export default function HowItWorks() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="how" id="how" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-tag">كيف يعمل</span>
          <h2 className="section-title">
            ثلاث خطوات نحو
            <span className="text-gradient"> تسويق أذكى</span>
          </h2>
          <p className="section-sub">
            من الإعداد إلى النتائج في أقل من 24 ساعة.
          </p>
        </div>

        <div className={`how__steps ${inView ? 'visible' : ''}`}>
          {steps.map(({ num, title, desc, tag }, i) => (
            <div key={num} className="how__step" style={{ '--delay': `${i * 120}ms` }}>
              <div className="how__step-top">
                <span className="how__tag">{tag}</span>
                <span className="how__num">{num}</span>
              </div>
              <h3 className="how__title">{title}</h3>
              <p className="how__desc">{desc}</p>
              {i < steps.length - 1 && <div className="how__connector" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
