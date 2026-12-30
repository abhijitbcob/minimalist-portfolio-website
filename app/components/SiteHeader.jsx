"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { navigation } from "./navigation";
import styles from "./site.module.css";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 48rem)");
    function handleChange(event) {
      if (event.matches) setMenuOpen(false);
    }
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <header ref={headerRef} className={["site-container", styles.header].join(" ")}>
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <Link href="/" className={styles.logoLink} aria-label="Alex Spencer home">
        <img src="/images/logo.svg" width="61" height="32" alt="" />
      </Link>

      <nav className={styles.desktopNav} aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={(item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/")) ? "page" : undefined}
            className={styles.navLink}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        ref={toggleRef}
        className={styles.menuToggle}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? (
          <img src="/images/icons/close.svg" width="18" height="19" alt="" />
        ) : (
          <img src="/images/icons/hamburger.svg" width="24" height="13" alt="" />
        )}
      </button>
      <nav id="mobile-navigation" className={styles.mobileNav} aria-label="Mobile navigation" hidden={!menuOpen}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            aria-current={(item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/")) ? "page" : undefined}
            className={styles.navLink}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
