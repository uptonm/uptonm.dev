import type { ComponentProps } from "react";
import styles from "./Button.module.css";

type Look = {
  /** `primary` is for the one main action of a page. `quiet` looks like text. */
  look?: "plain" | "primary" | "quiet";
};

/** Sends the form it's in, unless `type` says otherwise. */
export function Button({
  look = "plain",
  type = "submit",
  ...rest
}: Look & Omit<ComponentProps<"button">, "className">) {
  return <button {...rest} type={type} className={styles[look]} />;
}
