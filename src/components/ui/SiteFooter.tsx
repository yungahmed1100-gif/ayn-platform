import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <AynMark variant="ivory" height={44} />
          <p className={styles.promise}>Learn Arabic you can understand, remember and use.</p>
        </div>
        <nav aria-label="Footer">
          <ul className={styles.links}>
            <li>
              <Link href="/learn">Start learning</Link>
            </li>
            <li>
              <Link href="/review">Review</Link>
            </li>
            <li>
              <Link href="/progress">Your progress</Link>
            </li>
          </ul>
        </nav>
        <p className={styles.note}>
          Lessons use Modern Standard Arabic unless labelled otherwise. Audio uses your browser&rsquo;s voice
          for now; recorded native-speaker audio is on the way. Your progress is saved in this browser only.
        </p>
      </div>
    </footer>
  );
}
