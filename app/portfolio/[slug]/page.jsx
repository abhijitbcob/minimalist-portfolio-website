import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '../../components/SiteHeader';
import { SiteFooter, ContactCallout } from '../../components/SiteFooter';
import { ProjectImage } from '../../components/ProjectImage';
import { projects, background } from '../projects';
import styles from './project.module.css';

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index], previous = projects[(index + projects.length - 1) % projects.length], next = projects[(index + 1) % projects.length];
  return <><SiteHeader /><main id="main-content" className={`site-container ${styles.main}`}>
    <ProjectImage category="detail" image={`${slug}-hero`} name={project.name} className={styles.hero} priority />
    <div className={styles.layout}><section className={styles.intro}>
      <h1 className="type-heading-2">{project.name}</h1><p>{project.description}</p>
      <div className={styles.tags}><p>Interaction Design / Front End Development</p><p>{project.technologies}</p></div>
      <span className={styles.unavailable}>Website link unavailable</span>
    </section><div className={styles.content}><section><h2 className="type-heading-3">Project Background</h2><p>{background}</p></section>
      <section className={styles.previews}><h2 className="type-heading-3">Static Previews</h2>{[1,2].map(number => <ProjectImage key={number} category="detail" image={`${slug}-preview-${number}`} name={project.name} alt={`${project.name} website preview ${number}`} />)}</section>
    </div></div>
    <nav aria-label="Project navigation" className={styles.projectNav}><Link href={`/portfolio/${previous.slug}`} className={styles.prev}><img src="/images/icons/arrow-left.svg" alt="" /><span><strong>{previous.name}</strong><small>Previous Project</small></span></Link><Link href={`/portfolio/${next.slug}`} className={styles.next}><span><strong>{next.name}</strong><small>Next Project</small></span><img src="/images/icons/arrow-right.svg" alt="" /></Link></nav>
    <ContactCallout className={styles.callout} />
  </main><SiteFooter /></>;
}
