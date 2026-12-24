import type { ReactNode } from "react";
import { Icon } from "./Icon";
import styles from "./Text.module.css";

export function Title({ children }: { children: ReactNode }) {
  return <h1 className={styles.title}>{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className={styles.lead}>{children}</p>;
}

/** What went wrong. Screen readers say it as soon as it appears. */
export function Problem({
  id,
  icon = "alert",
  children,
}: {
  id?: string;
  icon?: "alert" | "error";
  children: ReactNode;
}) {
  return (
    <p id={id} role="alert" className={styles.problem}>
      <Icon name={icon} />
      {children}
    </p>
  );
}
