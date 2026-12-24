import { type ComponentProps, useId } from "react";
import styles from "./EmailField.module.css";
import { Problem } from "./Text";

export function EmailField({
  problem,
  ...input
}: { problem: string | undefined } & Omit<
  ComponentProps<"input">,
  "className" | "id" | "type"
>) {
  const id = useId();
  return (
    <>
      <div className={styles.field}>
        <label htmlFor={id}>Email</label>
        <input
          {...input}
          id={id}
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="you@example.com"
          aria-invalid={problem ? true : undefined}
          aria-describedby={problem ? `${id}-problem` : undefined}
        />
      </div>
      {problem && (
        <Problem id={`${id}-problem`} icon="error">
          {problem}
        </Problem>
      )}
    </>
  );
}
