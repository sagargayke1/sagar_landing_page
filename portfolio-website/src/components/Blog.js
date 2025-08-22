import React, { useState } from 'react';
import { FaCalendar, FaClock, FaUser, FaArrowRight, FaCode, FaDatabase, FaCloud, FaEnvelope } from 'react-icons/fa';
import './Blog.css';

/**
 * Blog component - Technical case studies and articles
 * Features: Data engineering insights, ML tutorials, architecture deep-dives, Substack subscription
 */
const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState(null);

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: "Building a Real-Time Data Pipeline with Apache Kafka and Spark",
      excerpt: "Deep dive into designing and implementing a scalable real-time data processing system handling millions of events per second.",
      category: "data-engineering",
      author: "Sagar Gayke",
      date: "2024-01-15",
      readTime: "12 min read",
      image: "📊",
      tags: ["Apache Kafka", "Spark Streaming", "Data Pipeline"],
      featured: true,
      substackUrl: "https://sagargayke.substack.com/p/10?r=2ftqyt",
      content: `
# Building Real-Time Data Pipelines

In this comprehensive guide, we'll explore how to build a production-ready real-time data pipeline using Apache Kafka and Spark Streaming.

## Architecture Overview

Our pipeline consists of:
- **Data Ingestion**: Apache Kafka for reliable message streaming
- **Stream Processing**: Spark Streaming for real-time analytics
- **Storage**: Redis for hot data, PostgreSQL for cold storage
- **Monitoring**: Custom dashboards for pipeline health

## Key Challenges Solved

1. **Handling High Throughput**: Processing 10M+ events/day
2. **Fault Tolerance**: Zero data loss with proper checkpointing
3. **Scalability**: Auto-scaling based on load
4. **Monitoring**: Real-time pipeline health metrics

## Performance Results

- **Latency**: <100ms end-to-end processing
- **Throughput**: 50K messages/second sustained
- **Uptime**: 99.9% availability
- **Cost Savings**: 40% reduction in infrastructure costs
      `
    },
    {
      id: 2,
      title: "MLOps Best Practices: From Model Training to Production",
      excerpt: "Complete guide to implementing MLOps pipelines with automated testing, model versioning, and deployment monitoring.",
      category: "machine-learning",
      author: "Sagar Gayke",
      date: "2024-01-08",
      readTime: "15 min read",
      image: "🤖",
      tags: ["MLOps", "Docker", "Kubernetes", "MLflow"],
      featured: true,
      substackUrl: "https://sagargayke.substack.com/p/9?r=2ftqyt",
      content: `
# MLOps Best Practices

Implementing robust MLOps practices is crucial for maintaining ML models in production environments.

## Our MLOps Stack

- **Experiment Tracking**: MLflow for model versioning
- **Containerization**: Docker for reproducible environments
- **Orchestration**: Kubernetes for scalable deployments
- **Monitoring**: Custom metrics for model performance

## Key Metrics Achieved

- **Deployment Time**: Reduced from days to hours
- **Model Accuracy**: Maintained 95%+ in production
- **Rollback Time**: <5 minutes for critical issues
- **Cost Efficiency**: 30% reduction in compute costs
      `
    },
    {
      id: 3,
      title: "Optimizing Snowflake Performance: A Data Engineer's Guide",
      excerpt: "Practical techniques for optimizing query performance, managing costs, and scaling data warehouses in Snowflake.",
      category: "data-engineering",
      author: "Sagar Gayke",
      date: "2023-12-20",
      readTime: "10 min read",
      image: "❄️",
      tags: ["Snowflake", "Data Warehouse", "Performance"],
      featured: false,
      substackUrl: "https://sagargayke.substack.com/p/8?r=2ftqyt",
      content: `
# Snowflake Performance Optimization

Learn how to optimize your Snowflake data warehouse for maximum performance and cost efficiency.

## Optimization Strategies

1. **Clustering Keys**: Proper table clustering for query performance
2. **Warehouse Sizing**: Right-sizing compute resources
3. **Query Optimization**: Writing efficient SQL
4. **Cost Management**: Auto-suspend and scaling strategies

## Results Achieved

- **Query Performance**: 60% faster average query times
- **Cost Reduction**: 45% lower monthly bills
- **Concurrency**: 10x more concurrent users supported
      `
    },
    {
      id: 4,
      title: "Serverless Data Architecture on AWS: Lessons Learned",
      excerpt: "Building a cost-effective, scalable data lake using AWS Lambda, S3, and Glue for processing IoT sensor data.",
      category: "cloud",
      author: "Sagar Gayke",
      date: "2023-12-05",
      readTime: "8 min read",
      image: "☁️",
      tags: ["AWS", "Serverless", "Data Lake"],
      featured: false,
      substackUrl: "https://sagargayke.substack.com/p/7?r=2ftqyt",
      content: `
# Serverless Data Architecture

Designing a serverless data architecture that scales automatically and minimizes operational overhead.

## Architecture Components

- **Data Ingestion**: Amazon Kinesis for streaming data
- **Processing**: AWS Lambda for event-driven processing
- **Storage**: S3 data lake with partitioning strategy
- **Analytics**: Amazon Athena for ad-hoc queries

## Business Impact

- **Scalability**: Handles 100x traffic spikes automatically
- **Cost**: 70% cheaper than traditional infrastructure
- **Maintenance**: Zero server management overhead
      `
    },
    {
      id: 5,
      title: "Feature Engineering at Scale: Techniques and Tools",
      excerpt: "Advanced feature engineering techniques using Apache Spark and automated feature stores for ML pipelines.",
      category: "machine-learning",
      author: "Sagar Gayke",
      date: "2023-11-22",
      readTime: "14 min read",
      image: "⚙️",
      tags: ["Feature Engineering", "Apache Spark", "ML Pipeline"],
      featured: false,
      substackUrl: "https://sagargayke.substack.com/p/6?r=2ftqyt",
      content: `
# Feature Engineering at Scale

Implementing scalable feature engineering pipelines that can handle billions of records efficiently.

## Tools and Techniques

- **Apache Spark**: Distributed feature computation
- **Feature Store**: Centralized feature management
- **Automation**: Automated feature validation and monitoring
- **Version Control**: Feature lineage and versioning

## Performance Metrics

- **Processing Speed**: 1TB data processed in 30 minutes
- **Feature Consistency**: 99.9% accuracy across environments
- **Developer Productivity**: 50% faster model development
      `
    }
  ];

  // Filter blog posts by category
  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  // Handle newsletter subscription
  const handleSubscription = async (e) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setSubscriptionStatus('error');
      return;
    }

    setIsSubscribing(true);
    
    try {
      // Open Substack subscription page with pre-filled email
      const substackUrl = `https://sagargayke.substack.com/subscribe?email=${encodeURIComponent(email)}`;
      window.open(substackUrl, '_blank');
      
      setSubscriptionStatus('success');
      setEmail('');
    } catch (error) {
      setSubscriptionStatus('error');
    } finally {
      setIsSubscribing(false);
      
      // Clear status after 3 seconds
      setTimeout(() => {
        setSubscriptionStatus(null);
      }, 3000);
    }
  };

  // Get category icon
  const getCategoryIcon = (category) => {
    switch(category) {
      case 'data-engineering': return <FaDatabase />;
      case 'machine-learning': return <FaCode />;
      case 'cloud': return <FaCloud />;
      default: return <FaCode />;
    }
  };

  // Format category name
  const formatCategoryName = (category) => {
    switch(category) {
      case 'data-engineering': return 'Data Engineering';
      case 'machine-learning': return 'Machine Learning';
      case 'cloud': return 'Cloud';
      case 'all': return 'All Articles';
      default: return category;
    }
  };

  return (
    <section id="blog" className="blog section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Technical <span className="text-gradient">Insights</span>
          </h2>
          <p className="section-description">
            Deep dives into data engineering, machine learning, and cloud architecture
          </p>
        </div>

        {/* Category Filter */}
        <div className="blog-filters">
          {['all', 'data-engineering', 'machine-learning', 'cloud'].map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {getCategoryIcon(category)}
              {formatCategoryName(category)}
            </button>
          ))}
        </div>

        {/* Featured Posts */}
        <div className="featured-posts">
          <h3 className="subsection-title">Featured Articles</h3>
          <div className="featured-grid">
            {blogPosts.filter(post => post.featured).map((post, index) => (
              <article 
                key={post.id} 
                className="featured-post"
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="post-image">
                  <span className="post-emoji">{post.image}</span>
                  <div className="post-category">
                    {getCategoryIcon(post.category)}
                    {formatCategoryName(post.category)}
                  </div>
                </div>
                <div className="post-content">
                  <div className="post-meta">
                    <span className="post-date">
                      <FaCalendar />
                      {new Date(post.date).toLocaleDateString()}
                    </span>
                    <span className="post-read-time">
                      <FaClock />
                      {post.readTime}
                    </span>
                  </div>
                  <h4 className="post-title">{post.title}</h4>
                  <p className="post-excerpt">{post.excerpt}</p>
                  <div className="post-tags">
                    {post.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="post-tag">{tag}</span>
                    ))}
                  </div>
                  <a 
                    href={post.substackUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="read-more-btn"
                  >
                    Read Article <FaArrowRight />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* All Posts Grid */}
        <div className="blog-posts">
          <h3 className="subsection-title">All Articles</h3>
          <div className="posts-grid">
            {filteredPosts.map((post, index) => (
              <article 
                key={post.id} 
                className="blog-post"
                style={{ '--delay': `${index * 0.1}s` }}
              >
                <div className="post-header">
                  <span className="post-emoji">{post.image}</span>
                  <div className="post-info">
                    <div className="post-category-small">
                      {getCategoryIcon(post.category)}
                      {formatCategoryName(post.category)}
                    </div>
                    <div className="post-meta-small">
                      <span><FaUser /> {post.author}</span>
                      <span><FaCalendar /> {new Date(post.date).toLocaleDateString()}</span>
                      <span><FaClock /> {post.readTime}</span>
                    </div>
                  </div>
                </div>
                <h4 className="post-title-small">{post.title}</h4>
                <p className="post-excerpt-small">{post.excerpt}</p>
                <div className="post-tags-small">
                  {post.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span key={tagIndex} className="post-tag-small">{tag}</span>
                  ))}
                </div>
                <a 
                  href={post.substackUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="read-more-btn-small"
                >
                  Read More <FaArrowRight />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Enhanced Newsletter CTA with Substack Integration */}
        <div className="newsletter-cta">
          <div className="newsletter-icon">
            <FaEnvelope />
          </div>
          <h3>Subscribe to My Newsletter</h3>
          <p>Get the latest insights on data engineering, machine learning, and tech industry trends delivered directly to your inbox</p>
          
          <form className="newsletter-form" onSubmit={handleSubscription}>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubscribing}
                required
              />
              <button 
                type="submit" 
                className={`newsletter-btn ${isSubscribing ? 'loading' : ''}`}
                disabled={isSubscribing}
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe to Substack'}
              </button>
            </div>
            
            {subscriptionStatus === 'success' && (
              <p className="subscription-message success">
                🎉 Redirecting to Substack! Complete your subscription there.
              </p>
            )}
            
            {subscriptionStatus === 'error' && (
              <p className="subscription-message error">
                ❌ Please enter a valid email address.
              </p>
            )}
          </form>
          
          <div className="newsletter-benefits">
            <div className="benefit">
              <span className="benefit-icon">📊</span>
              <span>Weekly data engineering insights</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">🤖</span>
              <span>ML model deployment strategies</span>
            </div>
            <div className="benefit">
              <span className="benefit-icon">☁️</span>
              <span>Cloud architecture best practices</span>
            </div>
          </div>
          
          <p className="newsletter-note">
            Free newsletter • No spam • Unsubscribe anytime
            <br />
            <a href="https://substack.com/@sagargayke" target="_blank" rel="noopener noreferrer" className="substack-link">
              View previous issues on Substack →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Blog; 