import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaPlay } from 'react-icons/fa';
import './Projects.css';

/**
 * Projects component - Showcases portfolio projects
 * Features: Project cards, filtering, live demos, source code links
 */
const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

    // Project data
  const projects = [
    {
      id: 1,
      title: "Real-Time Stock Analytics Pipeline",
      description: "A comprehensive data pipeline processing millions of stock market events in real-time with Apache Kafka, Spark Streaming, and ML-based anomaly detection.",
      image: "📈",
      technologies: ["Apache Kafka", "Spark Streaming", "Python", "Redis", "PostgreSQL"],
      category: "data-engineering",
      githubUrl: "https://github.com/sagargayke1/10",
      liveUrl: "https://stock-analytics-demo.vercel.app",
      featured: true
    },
    {
      id: 2,
      title: "E-Commerce Recommendation Engine",
      description: "ML-powered recommendation system using collaborative filtering and content-based algorithms, processing 10M+ user interactions daily.",
      image: "🛒",
      technologies: ["Apache Spark", "MLlib", "MongoDB", "Flask API", "Docker"],
      category: "machine-learning",
      githubUrl: "https://github.com/sagargayke1/9",
      liveUrl: "https://recommendation-demo.herokuapp.com",
      featured: true
    },
    {
      id: 3,
      title: "Customer Churn Prediction System",
      description: "End-to-end ML pipeline with automated feature engineering, model training, and deployment using MLflow and Apache Airflow.",
      image: "📊",
      technologies: ["Apache Spark", "MLflow", "Airflow", "AWS S3", "Snowflake"],
      category: "machine-learning",
      githubUrl: "https://github.com/sagargayke1/8",
      liveUrl: "https://churn-prediction-demo.streamlit.app",
      featured: true
    },
    {
      id: 4,
      title: "Serverless Data Lake on AWS",
      description: "Scalable data lake architecture processing IoT sensor data with auto-scaling, cost optimization, and real-time analytics.",
            image: "☁️",
      technologies: ["AWS Lambda", "S3", "Glue", "Athena", "QuickSight"],
      category: "cloud",
      githubUrl: "https://github.com/sagargayke1/7",
      liveUrl: "https://aws-data-lake-demo.com",
      featured: false
    },
    {
      id: 5,
      title: "Supply Chain Analytics Platform",
      description: "Comprehensive analytics platform with data warehouse design, ETL automation, and executive dashboards for supply chain optimization.",
      image: "🚛",
      technologies: ["Snowflake", "dbt", "Tableau", "Python", "Docker"],
      category: "data-engineering",
      githubUrl: "https://github.com/sagargayke1/6",
      liveUrl: "https://supply-chain-demo.tableau.com",
      featured: false
    },
    {
      id: 6,
      title: "Fraud Detection System",
      description: "Real-time fraud detection for financial transactions using ensemble ML models with model explainability and monitoring.",
      image: "🛡️",
      technologies: ["Kafka", "Spark Streaming", "Redis", "PostgreSQL", "TensorFlow"],
      category: "machine-learning",
      githubUrl: "https://github.com/sagargayke1/5",
      liveUrl: "https://fraud-detection-demo.vercel.app",
      featured: false
    },
    {
      id: 7,
      title: "MLOps Pipeline for Image Classification",
      description: "Complete ML lifecycle management with automated testing, model versioning, deployment monitoring, and A/B testing framework.",
      image: "🤖",
      technologies: ["MLflow", "Docker", "Kubernetes", "TensorFlow", "CI/CD"],
      category: "machine-learning",
      githubUrl: "https://github.com/sagargayke1/mlops-pipeline",
      liveUrl: "https://mlops-demo.kubernetes.io",
      featured: false
    },
    {
      id: 8,
      title: "Multi-Cloud Data Integration",
      description: "Unified data integration platform connecting AWS, GCP, and Azure with automated data quality checks and monitoring.",
      image: "🔗",
      technologies: ["Apache Nifi", "Docker", "Kubernetes", "Terraform"],
      category: "cloud",
      githubUrl: "https://github.com/sagargayke1/multi-cloud-integration",
      liveUrl: "https://multi-cloud-demo.com",
      featured: false
    },
    {
      id: 9,
      title: "Sales Performance Analytics Dashboard",
      description: "Interactive dashboard analyzing sales trends, forecasting revenue, and identifying growth opportunities with advanced visualizations.",
      image: "📊",
      technologies: ["Tableau", "Python", "SQL", "Power BI", "Excel"],
      category: "analytics",
      githubUrl: "https://github.com/sagargayke1/sales-analytics-dashboard",
      liveUrl: "https://sales-dashboard-demo.tableau.com",
      featured: true
    },
    {
      id: 10,
      title: "Customer Behavior Analytics",
      description: "Comprehensive customer journey analysis with segmentation, cohort analysis, and predictive insights for e-commerce optimization.",
      image: "👥",
      technologies: ["Google Analytics", "R", "Python", "Looker", "BigQuery"],
      category: "analytics",
      githubUrl: "https://github.com/sagargayke1/customer-behavior-analytics",
      liveUrl: "https://customer-analytics-demo.looker.com",
      featured: false
    },
    {
      id: 11,
      title: "Financial Risk Analytics Platform",
      description: "Risk assessment and portfolio optimization platform with Monte Carlo simulations and stress testing capabilities.",
      image: "💰",
      technologies: ["Python", "R", "MATLAB", "Plotly", "Streamlit"],
      category: "analytics",
      githubUrl: "https://github.com/sagargayke1/financial-risk-analytics",
      liveUrl: "https://risk-analytics-demo.streamlit.app",
      featured: false
    },
    {
      id: 12,
      title: "Social Media Analytics Engine",
      description: "Real-time social media sentiment analysis and trend detection platform with automated reporting and insights generation.",
      image: "📱",
      technologies: ["Twitter API", "NLP", "Kafka", "Elasticsearch", "Kibana"],
      category: "analytics",
      githubUrl: "https://github.com/sagargayke1/social-media-analytics",
      liveUrl: "https://social-analytics-demo.herokuapp.com",
      featured: false
    }
  ];

  // Filter categories
  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'data-engineering', name: 'Data Engineering' },
    { id: 'machine-learning', name: 'Machine Learning' },
    { id: 'cloud', name: 'Cloud' },
    { id: 'analytics', name: 'Analytics' }
  ];

  // Filter projects based on selected category
  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  // Get featured projects
  const featuredProjects = projects.filter(project => project.featured);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            My <span className="text-gradient">Projects</span>
          </h2>
          <p className="section-description">
            A showcase of my recent work and personal projects
          </p>
        </div>

        {/* Featured Projects */}
        <div className="featured-section">
          <h3 className="featured-title">Featured Projects</h3>
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="project-card featured-card clickable-card"
                style={{ '--delay': `${index * 0.2}s` }}
                onClick={() => window.open(project.githubUrl, '_blank')}
              >
                <div className="project-image">
                  <div className="image-placeholder">
                    <span className="project-emoji">{project.image}</span>
                  </div>
                  <div className="project-overlay">
                    <div className="project-links">
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="View Live Demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaPlay />
                      </a>
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="View Source Code"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaGithub />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Filter */}
        <div className="project-filter">
          <h3 className="filter-title">All Projects</h3>
          <div className="filter-buttons">
            {categories.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* All Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card clickable-card"
              style={{ '--delay': `${index * 0.1}s` }}
              onClick={() => window.open(project.githubUrl, '_blank')}
            >
              <div className="project-image">
                <div className="image-placeholder">
                  <span className="project-emoji">{project.image}</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="View Live Demo"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt />
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label="View Source Code"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More CTA */}
        <div className="projects-cta">
          <p>Want to see more of my work?</p>
          <a 
            href="https://github.com/sagargayke1" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaGithub className="btn-icon" />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects; 