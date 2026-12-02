"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UI } from "@/lib/uiText";
import { Bi } from "./Bi";
import styles from "./SiteHeader.module.css";

const LINKS = [
  { href: "/learn", label: UI.learn },
  { href: "/review", label: UI.review },
  { href: "/progress", label: UI.progress },
] as const;

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main navigation">
      <ul className={styles.nav}>
        {LINKS.map((link) => {
          const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link href={link.href} aria-current={active ? "page" : undefined}>
                <Bi t={link.label} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
