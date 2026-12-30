import { useId } from "react";
import styles from "./TextField.module.css";

export function TextField({
  id,
  label,
  error,
  multiline = false,
  className,
  ...props
}) {
  const generatedId = useId();
  const controlId = id || generatedId;
  const errorId = controlId + "-error";
  const describedBy = [props["aria-describedby"], error && errorId]
    .filter(Boolean)
    .join(" ") || undefined;
  const Control = multiline ? "textarea" : "input";

  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <label className={styles.label} htmlFor={controlId}>{label}</label>
      <Control
        {...props}
        id={controlId}
        className={[styles.control, multiline && styles.textarea].filter(Boolean).join(" ")}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={describedBy}
      />
      {error && <span id={errorId} className={styles.error}>{error}</span>}
    </div>
  );
}
