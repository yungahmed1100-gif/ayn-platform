import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import { NavLinks } from "./NavLinks";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.bar}>
      <div className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="عين · Ayn, home">
          <AynMark variant="ink" height={32} />
          <span lang="ar" className={styles.wordmark} aria-hidden="true">
            عين
          </span>
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
