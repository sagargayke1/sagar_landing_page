import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart, FaGithub, FaLinkedin, FaMedium, FaArrowUp } from 'react-icons/fa';
import { SiKaggle, SiSubstack, SiLeetcode } from 'react-icons/si';
import './Footer.css';

/**
 * Footer component - Final section with copyright and links
 * Features: Social links, back to top button, copyright notice
 */
const Footer = () => {
  // Handle scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Get current year
  const currentYear = new Date().getFullYear();

  // Social links
  const socialLinks = [
    {
      icon: <FaGithub />,
      name: "GitHub",
      url: "https://github.com/sagargayke1"
    },
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/sagar-gayke/"
    },
    {
      icon: <SiKaggle />,
      name: "Kaggle",
      url: "https://www.kaggle.com/sagargayke10"
    },
    {
      icon: <FaMedium />,
      name: "Medium",
      url: "https://medium.com/@sagargayke116"
    },
    {
      icon: <SiSubstack />,
      name: "Substack",
      url: "https://substack.com/@sagargayke"
    },
    {
      icon: <SiLeetcode />,
      name: "LeetCode",
      url: "https://leetcode.com/u/sagargayke116/"
    }
  ];

  // Quick navigation links
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Certifications", path: "/certifications" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <footer className="footer">
      <div className="container">
        {/* Footer Content */}
        <div className="footer-content">
          {/* Quick Links - Left */}
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-nav">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path}
                    className="footer-nav-link"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand Section - Center */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-text">Sagar Gayke</span>
            </div>
            <p className="footer-description">
              Data Engineer & ML Specialist passionate about building scalable data pipelines and intelligent systems. 
              Let's transform data into insights together.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info - Right */}
          <div className="footer-contact">
            <h4 className="footer-title">Get In Touch</h4>
            <div className="footer-contact-info">
              <p>
                <strong>Email:</strong>
                <a href="mailto:sagargayke1010@gmail.com">sagargayke1010@gmail.com</a>
              </p>
              <p>
                <strong>Status:</strong>
                <span className="status-available">Available for work</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>
              © {currentYear} Sagar Gayke. Made with <FaHeart className="heart-icon" /> using React.
            </p>
            <p className="footer-credits">
              Designed & Developed by Sagar Gayke
            </p>
          </div>
          
          {/* Back to Top Button */}
          <button 
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 