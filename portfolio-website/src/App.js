import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import CertificationsPage from './pages/CertificationsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

/**
 * Main App component with React Router for multi-page navigation
 * Features: Header, Footer, and routed pages
 */
function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Header - persistent across all pages */}
        <Header />
        
        {/* Main Content with Routes */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback route - redirect to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        
        {/* Footer - persistent across all pages */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
