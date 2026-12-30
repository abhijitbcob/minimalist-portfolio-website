import Link from "next/link";
import styles from "./Button.module.css";

function buttonClassName(variant, withArrow, className) {
  return [
    styles.button,
    styles[variant],
    withArrow && styles.withArrow,
    className,
  ].filter(Boolean).join(" ");
}

function ButtonContents({ children, withArrow }) {
  return (
    <>
      {withArrow && <span className={styles.icon} aria-hidden="true" />}
      <span className={styles.label}>{children}</span>
    </>
  );
}

export function Button({
  children,
  variant = "secondary",
  withArrow = false,
  className,
  type = "button",
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      className={buttonClassName(variant, withArrow, className)}
    >
      <ButtonContents withArrow={withArrow}>{children}</ButtonContents>
    </button>
  );
}

export function ButtonLink({
  children,
  href,
  variant = "secondary",
  withArrow = false,
  className,
  ...props
}) {
  return (
    <Link
      {...props}
      href={href}
      className={buttonClassName(variant, withArrow, className)}
    >
      <ButtonContents withArrow={withArrow}>{children}</ButtonContents>
    </Link>
  );
}
