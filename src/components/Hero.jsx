import { Logo, BarChart, PlayIcon } from './icons';
import { ParticleWave } from './canvas';
import MetallicRing      from './MetallicRing';
import GalaxyBackground  from './GalaxyBackground';

/* ── Mini dashboard preview ── */
function DashboardPreview() {
  return (
    <div className="dash">

      {/* Phone card */}
      <div className="dash__card dash__phone">
        <div className="dash__glow" />
        <div className="dash__phone-body">
          <span className="dash__notch" />
          <Logo size={24} />
        </div>
      </div>

      {/* Orange logo card */}
      <div className="dash__card dash__logo-card">
        <Logo size={40} />
      </div>

      {/* Three.js metallic ring — right column, full height */}
      <div className="dash__card dash__swirl">
        <MetallicRing />
        <div className="dash__glass">
          <p className="dash__glass-text">
            <strong>أتمتة ذكية</strong> تكيّف الحملات بناءً على البيانات والسلوك واتجاهات السوق
          </p>
        </div>
      </div>

      {/* Particle wave */}
      <div className="dash__card dash__particles">
        <ParticleWave />
        <p className="dash__particle-text">
          <strong>رؤى فورية</strong> مدعومة بالذكاء الاصطناعي لتحسين الأداء
        </p>
      </div>

      {/* Bottom bar */}
      <div className="dash__card dash__bar">
        <span className="dash__bar-icon"><BarChart size={22} /></span>
        <p className="dash__bar-text">
          <strong>تسويق مدفوع بالبيانات</strong>
          <span> مدعوم بالذكاء</span>
        </p>
      </div>

    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="hero">

      {/* Three.js galaxy — full-section background */}
      <GalaxyBackground />

      {/* Subtle radial vignette over the galaxy */}
      <div className="hero__vignette" />

      <div className="container hero__content">
        {/* Badge */}
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          مدعوم بالذكاء الاصطناعي التوليدي
        </div>

        {/* Headline */}
        <h1 className="hero__headline">
          ارتقِ بتسويقك إلى
          <br />
          <span className="text-gradient">مستوى جديد</span>
        </h1>

        {/* Sub */}
        <p className="hero__sub">
          منصة ذكاء اصطناعي متكاملة تحلل بياناتك، تُطلق حملاتك،
          <br className="hero__br" />
          وتقيس نتائجك — كل ذلك من مكان واحد.
        </p>

        {/* CTAs */}
        <div className="hero__ctas">
          <a href="#contact" className="btn btn--primary btn--lg">ابدأ مجاناً</a>
          <a href="#how" className="btn btn--ghost btn--lg">
            <PlayIcon size={16} />
            كيف يعمل
          </a>
        </div>

        {/* Trust line */}
        <div className="hero__trust">
          <span>✦ بدون بطاقة ائتمان</span>
          <span className="hero__trust-sep" />
          <span>✦ تجربة مجانية 14 يوم</span>
          <span className="hero__trust-sep" />
          <span>✦ إلغاء في أي وقت</span>
        </div>

        {/* Dashboard preview */}
        <div className="hero__preview-wrap">
          <div className="hero__preview">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
