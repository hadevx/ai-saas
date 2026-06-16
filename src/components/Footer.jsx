import { Logo, TwitterIcon, LinkedInIcon, InstagramIcon } from './icons';

const cols = [
  {
    head: 'المنتج',
    links: ['الميزات', 'الأسعار', 'الاندماجات', 'التحديثات', 'خريطة الطريق'],
  },
  {
    head: 'الشركة',
    links: ['من نحن', 'المدونة', 'الوظائف', 'الشركاء', 'اتصل بنا'],
  },
  {
    head: 'الدعم',
    links: ['مركز المساعدة', 'التوثيق', 'حالة الخدمة', 'مجتمع المستخدمين'],
  },
  {
    head: 'قانوني',
    links: ['سياسة الخصوصية', 'شروط الاستخدام', 'سياسة الكوكيز', 'الامتثال'],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        {/* Top */}
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#hero" className="footer__logo">
              <Logo size={34} color="#FF6B00" />
              <span>مسار</span>
            </a>
            <p className="footer__tagline">
              منصة تسويق رقمي متكاملة مدعومة بالذكاء الاصطناعي، تساعدك على تحقيق نتائج حقيقية وقابلة للقياس.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="تويتر"><TwitterIcon /></a>
              <a href="#" className="footer__social-link" aria-label="لينكدإن"><LinkedInIcon /></a>
              <a href="#" className="footer__social-link" aria-label="إنستغرام"><InstagramIcon /></a>
            </div>
          </div>

          <div className="footer__cols">
            {cols.map(col => (
              <div key={col.head} className="footer__col">
                <h4 className="footer__col-head">{col.head}</h4>
                <ul className="footer__col-links">
                  {col.links.map(l => (
                    <li key={l}><a href="#" className="footer__link">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="footer__divider" />

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} مسار. جميع الحقوق محفوظة.
          </p>
          <div className="footer__bottom-links">
            <a href="#" className="footer__link">سياسة الخصوصية</a>
            <a href="#" className="footer__link">شروط الاستخدام</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
