import { useEffect, useRef, useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');
  const previousPage = useRef('landing');

  useEffect(() => {
    if (previousPage.current === currentPage) return;
    previousPage.current = currentPage;
    document.getElementById('main-content')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'projects':
        return <Projects setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      default:
        return <Landing setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-shell">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main id="main-content" className="site-main" key={currentPage} tabIndex="-1">
        {renderPage()}
      </main>
      <Footer personalInfo={portfolioData.personalInfo} setCurrentPage={setCurrentPage} />
    </div>
  );
}

function App() {
  return <ThemeProvider><AppContent /></ThemeProvider>;
}

export default App;
