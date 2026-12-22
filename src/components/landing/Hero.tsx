import Image from "next/image";
import CtaButton from "./CtaButton";
import HeroShowcase from "./HeroShowcase";
import Lockup from "./Lockup";
import StoreMenu from "./StoreMenu";
import styles from "./Hero.module.css";

// In-page sections, in the blue nav pill the way yallago.net lists its own
const NAV = [
  { label: "المزايا", href: "#benefits" },
  { label: "التوفير", href: "#savings" },
  { label: "كيف تصلك هديتك", href: "#steps" },
  { label: "الأسئلة الشائعة", href: "#faq" },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* The site's announcement bar, carrying the offer */}
      <p className={styles.topBar}>
        هديتك بانتظارك: شهرٌ كامل من <span dir="ltr">YallaGo! One</span> مجانًا، فعّلها خلال دقيقة 🎁
      </p>

      <div className={styles.inner}>
        <header className={styles.nav}>
          <span className={`${styles.lockup} desktop-only`}>
            <Lockup tone="light" />
          </span>
          <span className={`${styles.lockup} mobile-only`}>
            <Lockup size="xs" tone="light" />
          </span>
          <nav className={styles.navPill} aria-label="أقسام الصفحة">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className={`${styles.navLink} desktop-only`}>
                {item.label}
              </a>
            ))}
            <StoreMenu className={styles.navCta} />
          </nav>
        </header>

        {/* Same words as the WhatsApp header image, so the page picks up where the message left off */}
        <p className={styles.pill}>
          هدية خاصة لزبائن <span dir="ltr">YallaGo!</span>
        </p>

        <div className={styles.text}>
          <p className={styles.eyebrow}>
            اشتراك <span dir="ltr">YallaGo! One</span> هديةٌ منّا إليك
          </p>
          <h1 className={styles.headline}>شهر مجانًا.</h1>
          <Image className={`${styles.arrow} desktop-only`} src="/landing/hero/arrow.svg" alt="" width={600} height={33} aria-hidden />
          <Image className={`${styles.arrow} mobile-only`} src="/landing/mobile/arrow.svg" alt="" width={327} height={18} aria-hidden />
          <p className={styles.sub}>
            خصمٌ فوري على مشاويرك بالتكسي، وتوصيلٌ مجاني لطعامك وبقالتك. شهرٌ كامل على حسابنا، فلا تدع هديتك تنتظر.
          </p>
          <div id="hero-cta" className={styles.ctaRow}>
            <CtaButton magnetic />
            <p className={styles.micro}>بلا أي دفع · بلا أي التزام</p>
          </div>
        </div>

        <div className="desktop-only">
          <HeroShowcase variant="desktop" />
        </div>
        <div className="mobile-only">
          <HeroShowcase variant="mobile" />
        </div>
      </div>
    </section>
  );
}
