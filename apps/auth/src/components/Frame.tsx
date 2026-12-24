import type { ReactNode } from "react";
import type { Site } from "@/lib/sites";
import styles from "./Frame.module.css";

/**
 * The icon of the site somebody came from, and what to do below it. A page
 * with a lot on it starts higher up, so its buttons fit on a phone.
 */
export function Frame({
  site,
  isFull = false,
  children,
}: {
  site: Site;
  isFull?: boolean;
  children: ReactNode;
}) {
  return (
    <main className={isFull ? styles.fullPage : styles.page}>
      <div className={styles.column}>
        {/* The name is in the text below. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- small, and already the right size */}
        <img
          src={`/sites/${site.icon}`}
          alt=""
          width={site.iconSize}
          height={site.iconSize}
        />
        {children}
      </div>
    </main>
  );
}
