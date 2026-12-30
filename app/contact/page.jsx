import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { ContactForm } from './ContactForm';
import styles from './contact.module.css';

export default function Contact() {
  return <><SiteHeader /><main id="main-content" className={`site-container ${styles.main}`}>
    <section className={styles.section} aria-labelledby="get-in-touch"><h1 id="get-in-touch" className="type-heading-2">Get in Touch</h1><div>
      <p>I’d love to hear about what you’re working on and how I could help. I’m currently looking for a new role and am open to a wide range of opportunities. My preference would be to find a position in a company in London. But I’m also happy to hear about opportunities that don’t fit that description. I’m a hard-working and positive person who will always approach each task with a sense of purpose and attention to detail. Please do feel free to check out my online profiles below and get in touch using the form.</p>
      <div className={styles.socials}>{[['GitHub','github.svg','https://github.com/'],['Twitter','twitter.svg','https://twitter.com/'],['LinkedIn','linkedin.svg','https://www.linkedin.com/']].map(([name, icon, href]) => <a key={name} href={href} aria-label={name}><img src={`/images/icons/${icon}`} alt="" /></a>)}</div>
    </div></section>
    <section className={styles.section} aria-labelledby="contact-me"><h2 id="contact-me" className="type-heading-2">Contact Me</h2><ContactForm /></section>
  </main><SiteFooter /></>;
}
