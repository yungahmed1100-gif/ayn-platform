import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import { buttonClass } from "@/components/ui/button";
import styles from "./page-shell.module.css";

export default function NotFound() {
  return (
    <section className={styles.centered}>
      <AynMark variant="ink" height={96} />
      <h1 className={styles.title}>This page isn&rsquo;t here</h1>
      <p className={styles.lead}>The link may be out of date. Your progress is safe.</p>
      <Link href="/learn" className={buttonClass("primary")}>
        Go to your path
      </Link>
    </section>
  );
}
