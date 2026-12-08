function Footer({ personalInfo, setCurrentPage }) {
  const githubUrl = `https://github.com/${personalInfo.github}`;
  const linkedInUrl = `https://www.linkedin.com/in/${personalInfo.linkedin.replace(/^\/+|\/+$/g, '')}`;

  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div>
          <button className="footer-brand" type="button" onClick={() => setCurrentPage('landing')}>
            {personalInfo.fullName}<span>.</span>
          </button>
          <p>Full stack developer · Casablanca, Maroc</p>
        </div>
        <div className="footer-links" aria-label="Social links">
          <a href={githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span><span className="sr-only">Opens in a new tab</span></a>
          <a href={linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span><span className="sr-only">Opens in a new tab</span></a>
          <a href={`mailto:${personalInfo.email}`}>Email <span aria-hidden="true">↗</span></a>
        </div>
        <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} {personalInfo.fullName}</span>
        <button type="button" onClick={() => setCurrentPage('contact')}>Available for a conversation <span aria-hidden="true">↗</span></button>
      </div>
    </footer>
  );
}

export default Footer;
