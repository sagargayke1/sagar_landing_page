import React from 'react';
import { FaAward, FaMedal, FaTrophy, FaCertificate, FaStar } from 'react-icons/fa';
import './Certifications.css';

/**
 * Certifications component - Showcases professional certifications and achievements
 * Features: Cloud certifications, Kaggle achievements, professional credentials
 */
const Certifications = () => {
  // Professional certifications
  const certifications = [
    {
      title: "SnowPro Core Certified",
      issuer: "Snowflake",
      date: "2024",
      status: "Active",
      icon: <FaMedal />,
      color: "#29B5E8",
      description: "Foundational knowledge of Snowflake cloud data platform",
      url: "https://achieve.snowflake.com/de9849f3-0b8a-44a0-9de8-35618ad1a203#acc.ISv5XQZN"
    },
    {
      title: "AWS Certified Data Engineer – Associate",
      issuer: "Amazon Web Services",
      date: "2024",
      status: "Active",
      icon: <FaCertificate />,
      color: "#FF9900",
      description: "Validates expertise in implementing data pipelines and data lakes on AWS",
      url: "https://www.credly.com/badges/fccc3d89-88c4-4746-a134-1b3b798f66b8/linked_in_profile"
    },
    {
      title: "AWS Certified Machine Learning – Specialty",
      issuer: "Amazon Web Services",
      date: "2024",
      status: "Active",
      icon: <FaCertificate />,
      color: "#FF9900",
      description: "Validates expertise in building, training, and deploying ML models on AWS",
      url: "https://www.credly.com/badges/bb319e28-633d-4e41-98c0-321ff462b46b/linked_in_profile"
    },
    {
      title: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "2024",
      status: "Active",
      icon: <FaAward />,
      color: "#FF9900",
      description: "Demonstrates knowledge of designing distributed systems on AWS",
      url: "https://www.credly.com/badges/345d0a81-6ed2-4968-8419-d52f3ce19fc3"
    },
    {
      title: "Microsoft Certified: Azure Data Engineer Associate",
      issuer: "Microsoft",
      date: "2024",
      status: "Active",
      icon: <FaCertificate />,
      color: "#0078D4",
      description: "Expertise in data integration and transformation on Azure platform",
      url: "https://learn.microsoft.com/en-us/users/sagargayke-6601/credentials/4625e2bd560cad5b?ref=https%3A%2F%2Fwww.linkedin.com%2F"
    },
    {
      title: "Microsoft Certified: Power BI Data Analyst Associate",
      issuer: "Microsoft",
      date: "2024",
      status: "Active",
      icon: <FaTrophy />,
      color: "#0078D4",
      description: "Skills in delivering actionable insights using Microsoft Power BI",
      url: "https://learn.microsoft.com/en-in/users/sagargayke-6601/credentials/6d88ee5d809bdff7?ref=https%3A%2F%2Fwww.linkedin.com%2F"
    }
  ];

  // Kaggle achievements
  const kaggleAchievements = [
    {
      title: "Kaggle Expert",
      category: "Competitions",
      rank: "Top 5%",
      medals: { gold: 1, silver: 2, bronze: 3 },
      icon: <FaTrophy />,
      description: "Consistently high performance in ML competitions"
    },
    {
      title: "Datasets Master",
      category: "Datasets",
      rank: "Top 1%",
      medals: { gold: 3, silver: 5, bronze: 2 },
      icon: <FaAward />,
      description: "Contributing valuable datasets to the community"
    },
    {
      title: "Notebooks Expert",
      category: "Notebooks",
      rank: "Top 3%",
      medals: { gold: 2, silver: 4, bronze: 6 },
      icon: <FaStar />,
      description: "Creating insightful and educational notebooks"
    }
  ];

  return (
    <section id="certifications" className="certifications section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <p className="section-description">
            Professional credentials and recognition in data engineering and machine learning
          </p>
        </div>

        {/* Professional Certifications */}
        <div className="certifications-section">
          <h3 className="subsection-title">Professional Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <a 
                key={index}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="certification-link"
              >
                <div 
                  className="certification-card"
                  style={{ '--delay': `${index * 0.1}s` }}
                >
                  <div className="cert-header">
                    <div 
                      className="cert-icon"
                      style={{ color: cert.color }}
                    >
                      {cert.icon}
                    </div>
                    <div className="cert-status">{cert.status}</div>
                  </div>
                  <div className="cert-content">
                    <h4 className="cert-title">{cert.title}</h4>
                    <p className="cert-issuer">{cert.issuer}</p>
                    <p className="cert-date">{cert.date}</p>
                    <p className="cert-description">{cert.description}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Kaggle Achievements */}
        <div className="kaggle-section">
          <h3 className="subsection-title">Kaggle Achievements</h3>
          <div className="kaggle-grid">
            {kaggleAchievements.map((achievement, index) => (
              <div 
                key={index} 
                className="kaggle-card"
                style={{ '--delay': `${index * 0.15}s` }}
              >
                <div className="kaggle-header">
                  <div className="kaggle-icon">
                    {achievement.icon}
                  </div>
                  <div className="kaggle-rank">{achievement.rank}</div>
                </div>
                <div className="kaggle-content">
                  <h4 className="kaggle-title">{achievement.title}</h4>
                  <p className="kaggle-category">{achievement.category}</p>
                  <div className="medals-container">
                    <div className="medal gold">
                      <FaMedal />
                      <span>{achievement.medals.gold}</span>
                    </div>
                    <div className="medal silver">
                      <FaMedal />
                      <span>{achievement.medals.silver}</span>
                    </div>
                    <div className="medal bronze">
                      <FaMedal />
                      <span>{achievement.medals.bronze}</span>
                    </div>
                  </div>
                  <p className="kaggle-description">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="certs-cta">
          <h3>Continuous Learning</h3>
          <p>Committed to staying current with the latest technologies and best practices in data engineering</p>
          <div className="learning-stats">
            <div className="learning-stat">
              <div className="stat-number">5+</div>
              <div className="stat-label">Active Certifications</div>
            </div>
            <div className="learning-stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Hours Training/Month</div>
            </div>
            <div className="learning-stat">
              <div className="stat-number">3</div>
              <div className="stat-label">Cloud Platforms</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications; 