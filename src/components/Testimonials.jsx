import { useInView } from '../hooks/useInView';
import { QuoteIcon } from './icons';

const testimonials = [
  {
    quote: 'غيّرت مسار طريقة تعاملنا مع التسويق الرقمي بالكامل. النتائج تجاوزت كل توقعاتنا خلال الشهر الأول.',
    name:  'سارة المطيري',
    role:  'مديرة التسويق — شركة نور',
    init:  'س',
    color: '#FF6B00',
  },
  {
    quote: 'ثلاثة أضعاف المبيعات خلال ثلاثة أشهر فقط. لم أكن أتوقع أن أرى هذا العائد بهذه السرعة.',
    name:  'خالد العمري',
    role:  'المؤسس والرئيس التنفيذي — تك برايم',
    init:  'خ',
    color: '#FF8C00',
  },
  {
    quote: 'أفضل استثمار في التسويق الرقمي على الإطلاق. الدعم المتميز والأدوات الذكية فارق حقيقي.',
    name:  'نورة السعيد',
    role:  'مديرة النمو — ميتا سيل',
    init:  'ن',
    color: '#FF4400',
  },
];

export default function Testimonials() {
  const [ref, inView] = useInView(0.1);
  return (
    <section className="testimonials" id="testimonials" ref={ref}>
      <div className="container">
        <div className="section-head">
          <span className="section-tag">شهادات العملاء</span>
          <h2 className="section-title">
            ماذا يقول
            <span className="text-gradient"> عملاؤنا</span>
          </h2>
          <p className="section-sub">
            أكثر من 500 شركة تثق في مسار لتحقيق أهدافها التسويقية.
          </p>
        </div>

        <div className={`testimonials__grid reveal-grid ${inView ? 'visible' : ''}`}>
          {testimonials.map(({ quote, name, role, init, color }, i) => (
            <div key={name} className="tcard" style={{ '--delay': `${i * 100}ms` }}>
              <div className="tcard__quote-icon">
                <QuoteIcon opacity={0.15} />
              </div>
              <p className="tcard__text">"{quote}"</p>
              <div className="tcard__author">
                <div className="tcard__avatar" style={{ '--acolor': color }}>{init}</div>
                <div>
                  <div className="tcard__name">{name}</div>
                  <div className="tcard__role">{role}</div>
                </div>
              </div>
              <div className="tcard__stars">
                {'★'.repeat(5)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
