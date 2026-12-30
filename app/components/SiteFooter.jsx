import Link from "next/link";
import { navigation } from "./navigation";
import { ButtonLink } from "./ui/Button";
import styles from "./site.module.css";

const socialLinks = [
  { name: "GitHub", href: "https://github.com/", icon: "github.svg", width: 25, height: 24 },
  { name: "Twitter", href: "https://twitter.com/", icon: "twitter.svg", width: 24, height: 20 },
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin.svg", width: 24, height: 24 },
];

export function ContactCallout({ className }) {
  return (
    <section className={["site-container", styles.contactCallout, className].filter(Boolean).join(" ")} aria-labelledby="contact-heading">
      <h2 id="contact-heading" className={["type-heading-2", styles.contactTitle].join(" ")}>
        Interested in doing a project together?
      </h2>
      <span className={styles.contactRule} aria-hidden="true" />
      <ButtonLink href="/contact" prefetch={false} className={styles.contactButton}>Contact Me</ButtonLink>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={["site-container", styles.footerInner].join(" ")}>
        <Link href="/" className={[styles.logoLink, styles.footerLogo].join(" ")} aria-label="Alex Spencer home">
          <img src="/images/logo.svg" width="61" height="32" alt="" />
        </Link>
        <nav className={styles.footerNav} aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} className={styles.navLink}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.socialLinks} aria-label="Social links">
          {socialLinks.map((item) => (
            <a key={item.name} href={item.href} className={styles.socialLink} aria-label={item.name}>
              <img src={"/images/icons/" + item.icon} width={item.width} height={item.height} alt="" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
