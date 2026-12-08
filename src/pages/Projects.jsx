import { portfolioData } from '../data/portfolioData';
import ProjectArtwork from '../components/ProjectArtwork';
import Reveal from '../components/Reveal';

const projectNotes = {
  FRIMAKE: {
    highlights: [
      'Microservices architecture implementation',
      'Digital transformation solution',
      'Modern tech stack integration',
      'Enterprise-level scalability',
    ],
    contributions: ['Full-stack development', 'API design & implementation', 'Database optimization', 'Docker containerization'],
  },
  'RBN Somalev': {
    highlights: [
      'Port operations management system',
      'Real-time logistics tracking',
      'Complex data processing',
      'High-performance architecture',
    ],
    contributions: ['Full-stack development', 'API design & implementation', 'Database optimization', 'Docker containerization'],
  },
  WindShield: {
    highlights: [
      'Real-time wind turbine monitoring dashboard',
      'Advanced metrics visualization (Power Factor, Availability)',
      'Dynamic notifications system',
      'Responsive design with Mantine UI',
    ],
    contributions: ['UI/UX Development', 'Data visualization', 'Notification system', 'Responsive design'],
  },
};

function Projects({ setCurrentPage }) {
  const { projects } = portfolioData;

  return (
    <div className="page page-projects">
      <section className="page-intro site-container">
        <Reveal>
          <p className="eyebrow">Selected work&nbsp; / &nbsp;01—03</p>
          <h1 className="page-title">Projects with<br /><em>a purpose.</em></h1>
          <p className="page-lede">A closer look at systems built for enterprise workflows, port logistics and renewable energy monitoring.</p>
        </Reveal>
        <div className="page-intro-aside">
          <span>Case studies</span>
          <strong>{String(projects.length).padStart(2, '0')}</strong>
          <span>Java · Spring · Next.js · React</span>
        </div>
      </section>

      <section className="case-study-list site-container" aria-label="Project case studies">
        {projects.map((project, index) => {
          const notes = projectNotes[project.name] || { highlights: [], contributions: [] };

          return (
            <Reveal as="article" className={`case-study case-study-${index + 1}`} key={project.name} delay={index * 70}>
              <ProjectArtwork project={project} index={index} />
              <div className="case-study-copy">
                <div className="case-study-topline"><span>0{index + 1} / 0{projects.length}</span><span>{project.duration}</span></div>
                <p className="project-type">{project.type}</p>
                <h2>{project.name}</h2>
                <p className="case-study-description">{project.description}</p>

                <div className="tech-list" aria-label={`Technologies used for ${project.name}`}>
                  {project.technologies.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}
                </div>

                <details className="case-study-details">
                  <summary>Case study details <span aria-hidden="true">+</span></summary>
                  <div className="case-detail-columns">
                    <div>
                      <h3>Project focus</h3>
                      <ul>{notes.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                    </div>
                    <div>
                      <h3>Contributions</h3>
                      <ul>{notes.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}</ul>
                    </div>
                  </div>
                </details>
                <button className="inline-arrow case-contact-link" type="button" onClick={() => setCurrentPage('contact')}>
                  Discuss a similar project <span aria-hidden="true">↗</span>
                </button>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className="closing-section closing-section-compact">
        <div className="site-container closing-inner">
          <Reveal>
            <p className="eyebrow">Next up</p>
            <h2>Have a challenge<br /><em>worth solving?</em></h2>
            <button className="button button-light" type="button" onClick={() => setCurrentPage('contact')}>
              Get in touch <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
          <span className="closing-mark" aria-hidden="true">AZ.</span>
        </div>
      </section>
    </div>
  );
}

export default Projects;
