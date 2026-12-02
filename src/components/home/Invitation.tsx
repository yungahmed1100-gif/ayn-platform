import Link from "next/link";
import { AynMark } from "@/components/brand/AynMark";
import { Icon } from "@/components/ui/Icon";
import { buttonClass } from "@/components/ui/button";
import styles from "./home.module.css";

export function Invitation() {
  return (
    <section className={styles.invitation} aria-labelledby="invite-heading">
      <AynMark variant="ink" height={88} />
      <h2 id="invite-heading" className={styles.inviteTitle}>
        Start with one word. You&rsquo;ll use it today.
      </h2>
      <p className={styles.sectionLead}>Ten minutes, no account, no pressure. Your progress stays in your browser.</p>
      <Link href="/learn" className={buttonClass("dark")}>
        Start learning <Icon name="arrow-right" size={18} />
      </Link>
    </section>
  );
}
