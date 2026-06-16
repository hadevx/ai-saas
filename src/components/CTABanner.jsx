import { useInView } from '../hooks/useInView';
import { CheckIcon } from './icons';

const perks = ['تجربة مجانية 14 يوماً', 'بدون بطاقة ائتمان', 'إلغاء في أي وقت'];

export default function CTABanner() {
  const [ref, inView] = useInView(0.2);
  return (
    <section className="cta-banner" id="contact" ref={ref}>
      <div className="container">
        <div className={`cta-banner__card ${inView ? 'visible' : ''}`}>
          {/* Background glow */}
          <div className="cta-banner__glow cta-banner__glow--1" />
          <div className="cta-banner__glow cta-banner__glow--2" />

          <span className="section-tag">ابدأ اليوم</span>
          <h2 className="cta-banner__title">
            ابدأ رحلتك نحو
            <br />
            <span className="text-gradient">تسويق أذكى الآن</span>
          </h2>
          <p className="cta-banner__sub">
            انضم إلى أكثر من 500 شركة تستخدم مسار لمضاعفة نتائجها التسويقية.
          </p>

          <div className="cta-banner__perks">
            {perks.map(p => (
              <span key={p} className="cta-banner__perk">
                <CheckIcon />
                {p}
              </span>
            ))}
          </div>

          <div className="cta-banner__actions">
            <a href="mailto:contact@masar.ai" className="btn btn--primary btn--xl">
              ابدأ تجربتك المجانية
            </a>
            <a href="tel:+966500000000" className="btn btn--ghost btn--xl">
              تحدث مع فريقنا
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
