import React from 'react';
import { FaCode, FaLightbulb, FaRocket, FaHeart } from 'react-icons/fa';
import './About.css';

/**
 * About component - Showcases developer background and philosophy
 * Features: Personal intro, values, experience highlights
 */
const About = () => {
  // Core values/principles
  const values = [
    {
      icon: <FaCode />,
      title: "Scalable Systems",
      description: "Building robust data infrastructure that can handle massive scale and complex processing requirements."
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation",
      description: "Leveraging cutting-edge technologies like ML, cloud platforms, and big data tools to solve complex problems."
    },
    {
      icon: <FaRocket />,
      title: "Performance",
      description: "Optimizing data pipelines for speed and efficiency, processing terabytes of data with minimal latency."
    },
    {
      icon: <FaHeart />,
      title: "Data Quality",
      description: "Ensuring data accuracy, pipeline reliability, and maintaining 99.9% uptime for critical systems."
    }
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="section-description">
            Get to know the developer behind the code
          </p>
        </div>

        <div className="about-content">
          {/* Personal Info */}
          <div className="about-text">
            <div className="about-intro">
              <h3 className="intro-title">Hello! I'm Sagar Gayke</h3>
              <p className="intro-text">
                A passionate Data Engineer with over 3 years of experience building 
                scalable data pipelines and ML systems that process terabytes of data daily. 
                I specialize in Apache Spark, cloud platforms, and creating end-to-end data solutions 
                that transform raw data into actionable business insights.
              </p>
            </div>

            <div className="about-details">
              <p>
                My journey into data engineering started with curiosity about how data flows through systems, 
                and it has evolved into a career focused on building robust data infrastructure at scale. 
                I believe that great data engineering is not just about moving data, but about creating 
                reliable systems that enable data-driven decision making.
              </p>
              
              <p>
                When I'm not coding, you'll find me exploring new technologies, contributing to 
                open-source projects, or sharing my knowledge with the developer community. 
                I'm always excited to take on new challenges and collaborate with teams that 
                share my passion for innovation.
              </p>
            </div>

            {/* Quick Facts */}
            <div className="quick-facts">
              <div className="fact-item">
                <span className="fact-label">Experience:</span>
                <span className="fact-value">3+ Years</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Specialty:</span>
                <span className="fact-value">Data Engineering & ML</span>
              </div>
              <div className="fact-item">
                <span className="fact-label">Availability:</span>
                <span className="fact-value">Open for opportunities</span>
              </div>
            </div>
          </div>

          {/* Profile Image Placeholder */}
          <div className="about-visual">
            <div className="profile-card">
              <div className="profile-image">
                <div className="image-placeholder">
                  <span>👨‍💻</span>
                </div>
                <div className="profile-ring"></div>
              </div>
              <div className="profile-info">
                <h4>Sagar Gayke</h4>
                <p>Data Engineer & ML Specialist</p>
                <div className="profile-status">
                  <div className="status-indicator"></div>
                  <span>Available for work</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div className="values-section">
          <h3 className="values-title">What I Bring to the Table</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="value-card"
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="value-icon">
                  {value.icon}
                </div>
                <h4 className="value-title">{value.title}</h4>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="about-cta">
          <h3>Let's Build Something Amazing Together</h3>
          <p>Ready to bring your ideas to life? Let's discuss your next project.</p>
          <button 
            className="btn btn-primary"
            onClick={() => {
              const subject = encodeURIComponent('Project Inquiry from Portfolio');
              const body = encodeURIComponent('Hi Sagar,\n\nI visited your portfolio and would like to discuss a potential project opportunity.\n\nBest regards,');
              const mailtoLink = `mailto:sagargayke1010@gmail.com?subject=${subject}&body=${body}`;
              window.open(mailtoLink);
            }}
          >
            Get In Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default About; 