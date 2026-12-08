import { portfolioData } from '../data/portfolioData';
import ProjectArtwork from '../components/ProjectArtwork';
import Reveal from '../components/Reveal';

const formatCount = (value) => String(value).padStart(2, '0');

function Landing({ setCurrentPage }) {
  const { personalInfo, projects, experience, skills } = portfolioData;
  const nameParts = personalInfo.fullName.split(' ');
  const intro = personalInfo.profileSummary.split('. ').slice(0, 2).join('. ');
  const experienceLabel = experience.length === 1 ? 'Experience' : 'Experiences';

  return (
    <div className="page page-home">
      <section className="hero-section">
        <div className="hero-grain" aria-hidden="true" />
        <div className="site-container">
          <div className="hero-overline">
            <span>Portfolio&nbsp; / &nbsp;Full stack development</span>
            <span>{personalInfo.location}</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> Open to new opportunities</p>
              <h1 className="hero-name">
                <span>{nameParts.slice(0, 2).join(' ')}</span>
                <span className="hero-name-last">{nameParts.slice(2).join('')}<i>.</i></span>
              </h1>
              <p className="hero-role">{personalInfo.title}</p>
              <p className="hero-intro">{intro}.</p>

              <div className="hero-actions">
                <button className="button" type="button" onClick={() => setCurrentPage('projects')}>
                  Explore selected work <span aria-hidden="true">↗</span>
                </button>
                <a className="text-link" href="/CV_AzEddine.pdf" download="CV_AzEddine_Zahir_Elouadghiri.pdf">
                  Download CV <span aria-hidden="true">↓</span>
                </a>
              </div>
              <a className="hero-email" href={`mailto:${personalInfo.email}`}>{personalInfo.email}<span aria-hidden="true">↗</span></a>
            </div>

            <div className="hero-art" role="img" aria-label="Abstract diagram representing software systems">
              <div className="hero-art-topline"><span>JAVA / NEXT.JS</span><span>01 — 04</span></div>
              <svg className="hero-diagram" viewBox="0 0 520 510" aria-hidden="true">
                <circle className="hero-orbit hero-orbit-outer" cx="265" cy="253" r="184" />
                <circle className="hero-orbit hero-orbit-inner" cx="265" cy="253" r="132" />
                <path className="hero-axis" d="M55 253h420M265 43v420" />
                <path className="hero-diagonal" d="m133 121 264 264M397 121 133 385" />
                <circle className="hero-sun" cx="265" cy="253" r="88" />
                <circle className="hero-sun-core" cx="265" cy="253" r="66" />
                <text className="hero-monogram" x="265" y="274" textAnchor="middle">AZ</text>
                <circle className="hero-point" cx="265" cy="69" r="7" />
                <circle className="hero-point hero-point-secondary" cx="397" cy="385" r="6" />
                <circle className="hero-point" cx="81" cy="253" r="6" />
                <text className="hero-svg-label" x="24" y="474">BUILDING DIGITAL SYSTEMS</text>
              </svg>
              <div className="hero-art-note"><span>Based in</span><strong>Casablanca, MA</strong></div>
              <span className="hero-art-index">MASTER / {portfolioData.education[0].year}</span>
            </div>
          </div>

          <div className="hero-bottomline">
            <span>Backend to interface</span>
            <span className="scroll-cue"><span /> Scroll to explore</span>
            <span>Java&nbsp; · &nbsp;Spring&nbsp; · &nbsp;Next.js</span>
          </div>
        </div>
      </section>

      <section className="facts-strip" aria-label="Portfolio overview">
        <div className="site-container facts-grid">
          {[
            { value: projects.length, label: 'Selected projects' },
            { value: experience.length, label: experienceLabel },
            { value: Object.keys(skills).length, label: 'Skill areas' },
            { value: portfolioData.languages.length, label: 'Languages' },
          ].map((fact, index) => (
            <div className="fact-item" key={fact.label}>
              <span className="fact-index">0{index + 1}</span>
              <strong>{formatCount(fact.value)}</strong>
              <span>{fact.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section work-preview">
        <div className="site-container">
          <Reveal className="section-heading-row">
            <div>
              <p className="eyebrow">A selection of work</p>
              <h2 className="section-title">Built for the <em>real world.</em></h2>
            </div>
            <button className="text-link" type="button" onClick={() => setCurrentPage('projects')}>
              All projects <span aria-hidden="true">↗</span>
            </button>
          </Reveal>

          <div className="home-project-grid">
            {projects.map((project, index) => (
              <Reveal className={`home-project-card home-project-card-${index + 1}`} key={project.name} delay={index * 80}>
                <button className="project-art-button" type="button" onClick={() => setCurrentPage('projects')} aria-label={`View ${project.name} project details`}>
                  <ProjectArtwork project={project} index={index} />
                </button>
                <div className="home-project-meta">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-date">{project.duration}</span>
                </div>
                <p className="home-project-description">{project.description}</p>
                <button className="inline-arrow" type="button" onClick={() => setCurrentPage('projects')}>
                  View case study <span aria-hidden="true">↗</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section experience-preview">
        <div className="site-container experience-preview-grid">
          <Reveal>
            <p className="eyebrow">Experience</p>
            <h2 className="section-title">Working across<br /><em>the full stack.</em></h2>
            <button className="text-link" type="button" onClick={() => setCurrentPage('about')}>
              More about me <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
          <div className="experience-list">
            {experience.map((item, index) => (
              <Reveal className="experience-row" key={`${item.company}-${item.duration}`} delay={index * 90}>
                <span className="experience-number">0{index + 1}</span>
                <div>
                  <h3>{item.position}</h3>
                  <p>{[item.company, item.location].filter(Boolean).join(' · ')}</p>
                </div>
                <span className="experience-duration">{item.duration}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="site-container closing-inner">
          <Reveal>
            <p className="eyebrow">Have a project in mind?</p>
            <h2>Let’s make<br /><em>something useful.</em></h2>
            <button className="button button-light" type="button" onClick={() => setCurrentPage('contact')}>
              Start a conversation <span aria-hidden="true">↗</span>
            </button>
          </Reveal>
          <span className="closing-mark" aria-hidden="true">AZ.</span>
        </div>
      </section>
    </div>
  );
}

export default Landing;
