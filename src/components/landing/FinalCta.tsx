import CtaButton from "./CtaButton";
import GiftCard from "./GiftCard";
import MobileActivate from "./MobileActivate";
import { reveal } from "./reveal";
import StorePicker from "./StorePicker";
import StoreQr from "./StoreQr";
import section from "./section.module.css";
import styles from "./FinalCta.module.css";

export default function FinalCta() {
  return (
    <section id="download" className={`${section.section} ${section.sheet} ${styles.final}`}>
      <div className={styles.banner} {...reveal(0, "scale")}>

        <div className={styles.text}>
          {/* Not in the Figma frame: the WhatsApp message's own thank-you, closing the loop */}
          <p className={styles.thanks}>كل مشوار اخترتنا فيه كان ثقةً نعتزّ بها. شكرًا لأنك معنا.</p>
          <h2 className={styles.title}>هديتك بانتظارك.</h2>
          <p className={`${styles.body} desktop-only`}>
            شهرٌ كامل من <span dir="ltr">YallaGo! One</span> على حسابنا. حمّل التطبيق الآن، فعّل هديتك خلال دقيقة، وابدأ
            التوفير من أول مشوار.
          </p>
          <p className={`${styles.body} mobile-only`}>
            شهرٌ كامل من <span dir="ltr">YallaGo! One</span> على حسابنا. اسحب لتفعيل هديتك، وابدأ التوفير من أول مشوار.
          </p>
          <div className={`${styles.desktopActions} desktop-only`}>
            <CtaButton tone="light" />
            <StorePicker />
            <StoreQr className={styles.qr} size={96} caption="أو صوّر الرمز بكاميرا موبايلك، ويفتح لك المتجر مباشرة." />
          </div>
          <div className="mobile-only">
            <MobileActivate />
          </div>
        </div>

        <div className={styles.visual}>
          <GiftCard />
        </div>
      </div>
    </section>
  );
}
