import type { Ref } from "react";
import styles from "./CodeField.module.css";

export const CODE_LENGTH = 6;

/**
 * One real field over six drawn boxes. So pasting, filling in from the phone
 * and screen readers work by themselves.
 */
export function CodeField({
  ref,
  value,
  onChange,
  describedBy,
}: {
  ref: Ref<HTMLInputElement>;
  value: string;
  onChange: (code: string) => void;
  /** The ID of what's wrong with the code. */
  describedBy: string | undefined;
}) {
  return (
    <div className={styles.field}>
      <input
        ref={ref}
        value={value}
        // Whatever comes with a pasted code, such as a space in the middle.
        onChange={({ target }) =>
          onChange(target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
        }
        aria-label="Code"
        aria-invalid={describedBy ? true : undefined}
        aria-describedby={describedBy}
        inputMode="numeric"
        autoComplete="one-time-code"
      />
      {Array.from({ length: CODE_LENGTH }, (_, index) => (
        <span
          key={index}
          aria-hidden
          data-next={index === Math.min(value.length, CODE_LENGTH - 1)}
        >
          {value[index]}
        </span>
      ))}
    </div>
  );
}
