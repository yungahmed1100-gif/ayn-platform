import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import { ArabicAccent } from "./ArabicAccent";
import styles from "./home.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.heroWatermark} aria-hidden="true">
        <AynMark variant="ivory" height={1100} />
      </div>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Arabic for adults · First words to real conversations</p>
          <h1 id="hero-heading" className={styles.heroTitle}>
            Arabic, one meaningful moment at a&nbsp;time.
          </h1>
          <p className={styles.heroLead}>
            Learn to understand, speak, read and use Arabic with confidence, through short lessons built around real
            situations.
          </p>
          <div className={styles.heroActions}>
            <Link href="/learn" className={buttonClass("primary")}>
              Start learning <Icon name="arrow-right" size={18} />
            </Link>
            <Link href="#method" className={buttonClass("ghostLight")}>
              See how it works
            </Link>
          </div>
          <ArabicAccent />
        </div>
        <div className={styles.heroMark}>
          <AynMark variant="gold" height={520} priority label="The Arabic letter ʿayn, the mark of Ayn" />
        </div>
      </div>
    </section>
  );
}
