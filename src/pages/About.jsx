import { portfolioData } from '../data/portfolioData';
import Reveal from '../components/Reveal';

function About({ setCurrentPage }) {
  const { personalInfo, skills, experience, education, languages, aboutMe } = portfolioData;
  const skillCategories = [
    ['Programming languages', skills.programmingLanguages],
    ['Backend', skills.backend],
    ['Frontend', skills.frontend],
    ['Architecture & APIs', skills.architecture],
    ['Methodologies', skills.methodologies],
    ['DevOps', skills.devOps],
    ['Databases', skills.databases],
    ['Testing & quality', skills.testing],
    ['Development tools', skills.tools],
  ];
  const workValues = [
    ['Clean Code', 'Writing maintainable, readable, and efficient code following best practices'],
    ['Innovation', 'Staying updated with latest technologies and implementing modern solutions'],
    ['Collaboration', 'Working effectively in teams using Agile methodologies'],
    ['Growth', 'Continuous learning and improvement to deliver high-impact projects'],
  ];

  return (
    <div className="page page-about">
      <section className="page-intro site-container">
        <Reveal>
          <p className="eyebrow">About&nbsp; / &nbsp;The person behind the work</p>
          <h1 className="page-title">Thoughtful code.<br /><em>Useful outcomes.</em></h1>
          <p className="page-lede">{personalInfo.title}</p>
        </Reveal>
        <div className="page-intro-aside"><span>Based in</span><strong>Casablanca</strong><span>Morocco</span></div>
      </section>

      <section className="section about-profile">
        <div className="site-container about-profile-grid">
          <Reveal className="about-monogram" aria-label={`Monogram for ${personalInfo.fullName}`}>
            <span>AZ</span><small>FULL STACK<br />DEVELOPER</small>
          </Reveal>
          <Reveal className="about-profile-copy" delay={100}>
            <p className="eyebrow">A little about me</p>
            <h2>{personalInfo.fullName}</h2>
            <p className="about-summary">{personalInfo.profileSummary}</p>
            <div className="about-traits">
              <div><span>Approach</span><p>{aboutMe.approach}</p></div>
              <div><span>Personality</span><p>{aboutMe.personality}</p></div>
              <div><span>Goal</span><p>{aboutMe.goal}</p></div>
            </div>
            <div className="about-socials">
              <a href={`https://github.com/${personalInfo.github}`} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span><span className="sr-only">Opens in a new tab</span></a>
              <a href={`https://www.linkedin.com/in/${personalInfo.linkedin.replace(/^\/+|\/+$/g, '')}`} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span><span className="sr-only">Opens in a new tab</span></a>
              <a href={`mailto:${personalInfo.email}`}>{personalInfo.email} <span aria-hidden="true">↗</span></a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section resume-section">
        <div className="site-container">
          <Reveal className="section-heading-row">
            <div><p className="eyebrow">The path so far</p><h2 className="section-title">Experience &amp;<br /><em>education.</em></h2></div>
            <a className="button button-outline" href="/CV_AzEddine.pdf" download="CV_AzEddine_Zahir_Elouadghiri.pdf">Download CV <span aria-hidden="true">↓</span></a>
          </Reveal>

          <div className="resume-list">
            {experience.map((item, index) => (
              <Reveal as="article" className="resume-item" key={`${item.company}-${item.duration}`} delay={index * 70}>
                <span className="resume-index">0{index + 1}</span>
                <div className="resume-primary">
                  <span className="resume-period">{item.duration}</span>
                  <h3>{item.position}</h3>
                  <p>{[item.company, item.location, item.methodology].filter(Boolean).join(' · ')}</p>
                  <p className="resume-context">{item.context}</p>
                  <details className="experience-details">
                    <summary>Responsibilities &amp; technical environment <span aria-hidden="true">+</span></summary>
                    <div className="experience-detail-grid">
                      <div><h4>Responsibilities</h4><ul>{item.mainResponsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul></div>
                      <div><h4>Technical environment</h4><div className="tech-list">{item.technicalEnvironment.map((technology) => <span className="tech-tag" key={technology}>{technology}</span>)}</div></div>
                    </div>
                  </details>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="education-language-grid">
            <Reveal className="education-block">
              <p className="eyebrow">Education</p>
              <div className="education-list">
                {education.map((item) => (
                  <article className="education-item" key={`${item.year}-${item.degree}`}>
                    <span>{item.year}</span>
                    <div><h3>{item.degree}</h3>{item.institution && <p>{item.institution}</p>}</div>
                  </article>
                ))}
              </div>
            </Reveal>
            <Reveal className="languages-block" delay={100}>
              <p className="eyebrow">Languages</p>
              <div className="language-list">
                {languages.map((item) => (
                  <div className="language-item" key={item.language}><span>{item.language}</span><strong>{item.level}</strong></div>
                ))}
              </div>
              <div className="about-download-note">
                <span>Current focus</span>
                <p>{aboutMe.passion}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="site-container">
          <Reveal className="section-heading-row">
            <div><p className="eyebrow">Tools of the trade</p><h2 className="section-title">A practical<br /><em>toolkit.</em></h2></div>
            <p className="section-aside-copy">Technologies and methods from academic projects and hands-on team experience.</p>
          </Reveal>
          <div className="skills-grid">
            {skillCategories.map(([category, items], index) => (
              <Reveal className="skill-category" key={category} delay={(index % 3) * 60}>
                <div className="skill-category-head"><span>0{index + 1}</span><h3>{category}</h3></div>
                <ul>{items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="site-container">
          <Reveal className="section-heading-row">
            <div><p className="eyebrow">Working principles</p><h2 className="section-title">How I like<br /><em>to work.</em></h2></div>
          </Reveal>
          <div className="values-grid">
            {workValues.map(([title, description], index) => (
              <Reveal className="value-item" key={title} delay={index * 60}>
                <span>0{index + 1}</span><h3>{title}</h3><p>{description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section closing-section-compact">
        <div className="site-container closing-inner">
          <Reveal>
            <p className="eyebrow">Let’s work together</p>
            <h2>Good work starts<br /><em>with a conversation.</em></h2>
            <button className="button button-light" type="button" onClick={() => setCurrentPage('contact')}>Get in touch <span aria-hidden="true">↗</span></button>
          </Reveal>
          <span className="closing-mark" aria-hidden="true">AZ.</span>
        </div>
      </section>
    </div>
  );
}

export default About;
