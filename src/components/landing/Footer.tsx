import Lockup from "./Lockup";
import StoreBadges from "./StoreBadges";
import styles from "./Footer.module.css";

// Same columns and links as the yallago.net footer, so the page ends the way the site does.
// Paths are relative: the page is served from the same domain.
const COLUMNS = [
  {
    title: "يلا غو",
    links: [
      { label: "الرئيسية", href: "/ar#home" },
      { label: "خدماتنا", href: "/ar#services" },
      { label: "السفراء (الكباتن)", href: "/ar#safeer" },
      { label: "الشركاء التجاريين", href: "/ar#merchants" },
    ],
  },
  {
    title: "الدعم والمساعدة",
    links: [
      { label: "مركز المساعدة", href: "https://t.me/yallagoobot", external: true },
      { label: "تواصل معنا", href: "/ar#contact" },
      { label: "الأسئلة الشائعة", href: "/ar#faq" },
      { label: "أخبارنا", href: "https://www.instagram.com/yallago_/", external: true },
    ],
  },
  {
    title: "قانوني",
    links: [
      { label: "شروط الاستخدام", href: "/ar/elementor-landing-page-1720" },
      { label: "سياسة الخصوصية", href: "/ar/privacy" },
      { label: "شروط وأحكام التاجر", href: "/ar/merchant-terms" },
      { label: "سياسة خصوصية التاجر", href: "/ar/merchant-privacy" },
    ],
  },
];

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/yallago_/",
    // Lucide instagram
    icon: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/YALLAGO.SYRIA",
    // Lucide facebook
    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/yallago",
    // Lucide linkedin
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <Lockup size="sm" />
          <p className={styles.tagline}>يلا غو تطبيق واحد لطلب تكسي، وتوصيل الأكل والبقالة لباب بيتك.</p>
        </div>

        {COLUMNS.map((column) => (
          <nav key={column.title} className={styles.column} aria-label={column.title}>
            <p className={styles.columnTitle}>{column.title}</p>
            {column.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ))}

        <div className={styles.download}>
          <p className={styles.columnTitle}>حمّل التطبيق الآن</p>
          <p className={styles.tagline}>هديتك بانتظارك: شهرٌ كامل من YallaGo! One على حسابنا.</p>
          <StoreBadges />
        </div>
      </div>

      <div className={styles.bottom}>
        <p className={styles.copy}>© 2026 يلا غو. جميع الحقوق محفوظة لشركة يلا غو المحدودة للتوصيل والخدمات الرقمية.</p>
        <div className={styles.social}>
          {SOCIAL.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {item.icon}
              </svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
