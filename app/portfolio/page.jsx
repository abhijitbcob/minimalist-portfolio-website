import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter, ContactCallout } from '../components/SiteFooter';
import { ButtonLink } from '../components/ui/Button';
import { ProjectImage } from '../components/ProjectImage';
import { projects } from './projects';
import styles from './portfolio.module.css';

export default function Portfolio() {
  return <><SiteHeader /><main id="main-content"><div className={`site-container ${styles.list}`}>
    <h1 className={styles.srOnly}>Portfolio</h1>
    {projects.map((project, index) => <article className={styles.row} key={project.slug}>
      <ProjectImage category="portfolio" image={`portfolio-${project.slug}`} name={project.name} className={styles.image} priority={index === 0} />
      <div className={styles.copy}><h2 className="type-heading-2">{project.name}</h2><p>{project.description}</p><ButtonLink href={`/portfolio/${project.slug}`}>View Project</ButtonLink></div>
    </article>)}
  </div><ContactCallout className={styles.callout} /></main><SiteFooter /></>;
}
