import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import { NavLinks } from "./NavLinks";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Ayn ع, home">
          <AynMark variant="ink" height={32} />
          <span className={styles.wordmark} aria-hidden="true">
            Ayn
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
