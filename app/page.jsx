import { SiteHeader } from "./components/SiteHeader";
import { ContactCallout, SiteFooter } from "./components/SiteFooter";
import { ButtonLink } from "./components/ui/Button";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className={["site-container", styles.hero].join(" ")} aria-labelledby="hero-heading">
          <picture className={styles.heroPicture}>
            <source
              media="(min-width: 75rem)"
              srcSet="/images/homepage/desktop/image-homepage-hero.jpg 1x, /images/homepage/desktop/image-homepage-hero@2x.jpg 2x"
              width="1110"
              height="600"
            />
            <source
              media="(min-width: 48rem)"
              srcSet="/images/homepage/tablet/image-homepage-hero.jpg 1x, /images/homepage/tablet/image-homepage-hero@2x.jpg 2x"
              width="688"
              height="600"
            />
            <img
              src="/images/homepage/mobile/image-homepage-hero.jpg"
              srcSet="/images/homepage/mobile/image-homepage-hero.jpg 1x, /images/homepage/mobile/image-homepage-hero@2x.jpg 2x"
              width="311"
              height="271"
              alt=""
              fetchPriority="high"
            />
          </picture>
          <div className={styles.heroContent}>
            <h1 id="hero-heading" className={["type-heading-1", styles.heroTitle].join(" ")}>
              Hey, I’m Alex Spencer and I love building beautiful websites
            </h1>
            <ButtonLink href="#about" variant="primary" withArrow className={styles.heroButton}>
              About me
            </ButtonLink>
          </div>
        </section>

        <section id="about" className={["site-container", styles.about].join(" ")} aria-labelledby="about-heading">
          <picture className={styles.aboutPicture}>
            <source
              media="(min-width: 75rem)"
              srcSet="/images/homepage/desktop/image-homepage-profile.jpg 1x, /images/homepage/desktop/image-homepage-profile@2x.jpg 2x"
              width="540"
              height="600"
            />
            <source
              media="(min-width: 48rem)"
              srcSet="/images/homepage/tablet/image-homepage-profile.jpg 1x, /images/homepage/tablet/image-homepage-profile@2x.jpg 2x"
              width="281"
              height="600"
            />
            <img
              src="/images/homepage/mobile/image-homepage-profile.jpg"
              srcSet="/images/homepage/mobile/image-homepage-profile.jpg 1x, /images/homepage/mobile/image-homepage-profile@2x.jpg 2x"
              width="311"
              height="346"
              alt="Alex Spencer in profile"
            />
          </picture>
          <div className={styles.aboutContent}>
            <h2 id="about-heading" className="type-heading-2">About Me</h2>
            <p className={styles.aboutCopy}>
              I’m a junior front-end developer looking for a new role in an exciting company.
              I focus on writing accessible HTML, using modern CSS practices and writing clean
              JavaScript. When writing JavaScript code, I mostly use React, but I can adapt to
              whatever tools are required. I’m based in London, UK, but I’m happy working remotely
              and have experience in remote teams. When I’m not coding, you’ll find me outdoors.
              I love being out in nature whether that’s going for a walk, run or cycling. I’d love
              you to check out my work.
            </p>
            <ButtonLink href="/portfolio" prefetch={false} className={styles.aboutButton}>
              Go to Portfolio
            </ButtonLink>
          </div>
        </section>

        <ContactCallout className={styles.contactCallout} />
      </main>
      <SiteFooter />
    </>
  );
}
