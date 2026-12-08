import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { id: 'landing', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

function Navbar({ currentPage, setCurrentPage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="site-container nav-inner">
          <button className="brand" type="button" onClick={() => navigate('landing')} aria-label="Go to home">
            <span className="brand-mark">AZ<span>.</span></span>
            <span className="brand-caption">Full stack developer</span>
          </button>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                className={`nav-link${currentPage === item.id ? ' is-active' : ''}`}
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                aria-current={currentPage === item.id ? 'page' : undefined}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <button className="button button-small nav-contact" type="button" onClick={() => navigate('contact')}>
              Let’s talk <span aria-hidden="true">↗</span>
            </button>
            <button
              className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav id="mobile-navigation" className={`mobile-nav${isMenuOpen ? ' is-open' : ''}`} aria-label="Mobile navigation" aria-hidden={!isMenuOpen}>
          {navItems.map((item, index) => (
            <button
              className={`mobile-nav-link${currentPage === item.id ? ' is-active' : ''}`}
              key={item.id}
              type="button"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => navigate(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined}
            >
              <span className="mobile-nav-index">0{index + 1}</span>
              {item.label}
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </nav>
      </header>
    </>
  );
}

export default Navbar;
