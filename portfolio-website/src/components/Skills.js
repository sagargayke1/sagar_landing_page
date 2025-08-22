import React from 'react';
import { 
  FaReact, 
  FaJs, 
  FaHtml5, 
  FaCss3Alt, 
  FaNode, 
  FaGitAlt,
  FaPython,
  FaFigma 
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiTailwindcss, 
  SiMongodb, 
  SiExpress,
  SiNextdotjs,
  SiVuedotjs,
  SiPostgresql,
  SiRedux
} from 'react-icons/si';
import './Skills.css';

/**
 * Skills component - Showcases technical skills and expertise
 * Features: Categorized skills, animated progress bars, tech stack icons
 */
const Skills = () => {
  // Skills data organized by categories
  const skillCategories = [
    {
      title: "Data Engineering",
      skills: [
        { name: "Apache Spark", icon: <FaPython />, level: 90, color: "#E25A1C" },
        { name: "Apache Kafka", icon: <FaNode />, level: 85, color: "#231F20" },
        { name: "Apache Airflow", icon: <FaPython />, level: 80, color: "#017CEE" },
        { name: "Snowflake", icon: <FaNode />, level: 85, color: "#29B5E8" },
        { name: "dbt", icon: <FaGitAlt />, level: 75, color: "#FF694B" },
        { name: "Pandas", icon: <FaPython />, level: 95, color: "#150458" }
      ]
    },
    {
      title: "Cloud & Big Data",
      skills: [
        { name: "AWS", icon: <FaNode />, level: 90, color: "#FF9900" },
        { name: "Google Cloud", icon: <FaNode />, level: 80, color: "#4285F4" },
        { name: "Azure", icon: <FaNode />, level: 75, color: "#0078D4" },
        { name: "Hadoop", icon: <FaPython />, level: 70, color: "#66CCFF" },
        { name: "Elasticsearch", icon: <SiExpress />, level: 80, color: "#005571" }
      ]
    },
    {
      title: "Machine Learning & Analytics",
      skills: [
        { name: "TensorFlow", icon: <FaPython />, level: 85, color: "#FF6F00" },
        { name: "PyTorch", icon: <FaPython />, level: 80, color: "#EE4C2C" },
        { name: "Scikit-learn", icon: <FaPython />, level: 90, color: "#F7931E" },
        { name: "MLflow", icon: <FaPython />, level: 75, color: "#0194E2" },
        { name: "Tableau", icon: <FaFigma />, level: 85, color: "#E97627" },
        { name: "Power BI", icon: <FaFigma />, level: 80, color: "#F2C811" }
      ]
    },
    {
      title: "Programming & Databases",
      skills: [
        { name: "Python", icon: <FaPython />, level: 95, color: "#3776AB" },
        { name: "SQL", icon: <SiPostgresql />, level: 90, color: "#336791" },
        { name: "Scala", icon: <FaJs />, level: 70, color: "#DC322F" },
        { name: "MongoDB", icon: <SiMongodb />, level: 80, color: "#47A248" },
        { name: "Redis", icon: <SiRedux />, level: 75, color: "#DC382D" },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: 85, color: "#336791" }
      ]
    }
  ];

  // Featured technologies for the hero grid
  const featuredTech = [
    { name: "Python", icon: <FaPython />, color: "#3776AB" },
    { name: "Apache Spark", icon: <FaPython />, color: "#E25A1C" },
    { name: "AWS", icon: <FaNode />, color: "#FF9900" },
    { name: "Apache Kafka", icon: <FaNode />, color: "#231F20" },
    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
    { name: "TensorFlow", icon: <FaPython />, color: "#FF6F00" }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            My <span className="text-gradient">Skills</span>
          </h2>
          <p className="section-description">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Featured Tech Grid */}
        <div className="featured-tech">
          <h3 className="featured-title">Core Technologies</h3>
          <div className="tech-grid">
            {featuredTech.map((tech, index) => (
              <div 
                key={index} 
                className="tech-card"
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div 
                  className="tech-icon"
                  style={{ color: tech.color }}
                >
                  {tech.icon}
                </div>
                <span className="tech-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Categories */}
        <div className="skills-categories">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex} 
              className="skill-category"
              style={{ '--delay': `${categoryIndex * 0.2}s` }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex} 
                    className="skill-item"
                    style={{ '--delay': `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` }}
                  >
                    <div className="skill-header">
                      <div className="skill-info">
                        <div 
                          className="skill-icon"
                          style={{ color: skill.color }}
                        >
                          {skill.icon}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ 
                          '--width': `${skill.level}%`,
                          '--color': skill.color 
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="skills-summary">
          <div className="summary-stats">
            <div className="stat-item">
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500TB+</div>
              <div className="stat-label">Data Processed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">ML Models Deployed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Pipeline Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills; 