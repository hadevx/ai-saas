import { useInView } from '../hooks/useInView';
import { BoltIcon, ChartIcon, TargetIcon, ReportIcon, LinkIcon, HeadsetIcon } from './icons';

const features = [
  {
    Icon: ChartIcon,
    title: 'تحليل فوري',
    desc:  'رؤى بيانات لحظية ودقيقة تساعدك على اتخاذ قرارات تسويقية أفضل وأسرع في كل وقت.',
  },
  {
    Icon: BoltIcon,
    title: 'أتمتة ذكية',
    desc:  'أتمت مهامك التسويقية المتكررة وركّز طاقتك على الإستراتيجية والإبداع.',
  },
  {
    Icon: TargetIcon,
    title: 'تخصيص متقدم',
    desc:  'حملات مخصصة بالكامل لكل شريحة عملاء بناءً على سلوكهم واهتماماتهم.',
  },
  {
    Icon: ReportIcon,
    title: 'تقارير تفصيلية',
    desc:  'تتبّع كل مقياس يهمك في لوحة تحكم واحدة واحصل على تقارير أسبوعية تلقائية.',
  },
  {
    Icon: LinkIcon,
    title: 'تكامل سهل',
    desc:  'تكامل فوري مع أكثر من 50 منصة وأداة تسويقية تستخدمها بالفعل في دقائق.',
  },
  {
    Icon: HeadsetIcon,
    title: 'دعم 24/7',
    desc:  'فريق دعم متخصص متاح على مدار الساعة لمساعدتك على تحقيق أقصى استفادة.',
  },
];

export default function Features() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="features" id="features" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-tag">الميزات</span>
          <h2 className="section-title">
            كل ما تحتاجه لتسويق
            <span className="text-gradient"> أكثر ذكاءً</span>
          </h2>
          <p className="section-sub">
            مجموعة متكاملة من الأدوات المدعومة بالذكاء الاصطناعي، مصممة لتضاعف نتائجك.
          </p>
        </div>

        <div className={`features__grid reveal-grid ${inView ? 'visible' : ''}`}>
          {features.map(({ Icon, title, desc }, i) => (
            <div key={title} className="feature-card" style={{ '--delay': `${i * 80}ms` }}>
              <div className="feature-card__icon">
                <Icon size={26} />
              </div>
              <h3 className="feature-card__title">{title}</h3>
              <p className="feature-card__desc">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
