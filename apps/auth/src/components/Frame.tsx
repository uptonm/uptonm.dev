import type { ReactNode } from "react";
import type { Site } from "@/lib/sites";
import styles from "./Frame.module.css";

/** The icon of the site somebody came from, and what to do below it. */
export function Frame({ site, children }: { site: Site; children: ReactNode }) {
  return (
    <main className={styles.page}>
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
