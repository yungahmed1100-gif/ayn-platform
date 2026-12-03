import { AynMark } from "@/components/brand/AynMark";
import { MotionToggle } from "./MotionToggle";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <AynMark variant="ivory" height={36} />
      <p lang="ar">تعلّم عربيةً تفهمها وتتذكّرها وتستخدمها.</p>
      <p lang="en" className={styles.en}>
        Modern Standard Arabic unless labelled. Progress is saved in this browser only.
      </p>
      <MotionToggle className={styles.motion} />
    </footer>
  );
}
