import { useInView, useCounter } from '../hooks/useInView';

const stats = [
  { value: 500,  suffix: '+',  label: 'عميل راضٍ',         note: 'من الشركات الرائدة' },
  { value: 2,    suffix: 'M+', label: 'حملة مُدارة',       note: 'خلال العام الماضي' },
  { value: 98,   suffix: '%',  label: 'معدل رضا العملاء',  note: 'وفق آخر استبيان' },
  { value: 3,    suffix: 'x',  label: 'متوسط العائد',      note: 'مقارنةً بالطرق التقليدية' },
];

function StatCard({ value, suffix, label, note, active }) {
  const count = useCounter(value, active);
  return (
    <div className="stat-card">
      <div className="stat-card__number">
        {count}
        <span className="stat-card__suffix">{suffix}</span>
      </div>
      <div className="stat-card__label">{label}</div>
      <div className="stat-card__note">{note}</div>
    </div>
  );
}

export default function Stats() {
  const [ref, inView] = useInView();
  return (
    <section className="stats" ref={ref}>
      <div className="container">
        <div className="stats__grid">
          {stats.map(s => (
            <StatCard key={s.label} {...s} active={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
