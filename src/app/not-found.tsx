import Link from "next/link";
import { UI } from "@/lib/uiText";
import { Bi } from "@/components/ui/Bi";
import styles from "./page-shell.module.css";

export default function NotFound() {
  return (
    <section className={styles.centered}>
      <h1>
        <Bi t={{ ar: "الصفحة غير موجودة", en: "Page not found" }} />
      </h1>
      <Link href="/learn" data-variant="primary">
        <Bi t={UI.yourPath} layout="inline" />
      </Link>
    </section>
  );
}
