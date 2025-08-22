import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './DataDashboard.css';

/**
 * DataDashboard component - Interactive data visualizations
 * Features: Pipeline metrics, technology usage, project impact charts
 */
const DataDashboard = () => {
  // Sample pipeline performance data
  const pipelineMetrics = [
    { month: 'Jan', latency: 120, throughput: 1500, uptime: 99.8 },
    { month: 'Feb', latency: 110, throughput: 1800, uptime: 99.9 },
    { month: 'Mar', latency: 95, throughput: 2200, uptime: 99.95 },
    { month: 'Apr', latency: 85, throughput: 2800, uptime: 99.9 },
    { month: 'May', latency: 75, throughput: 3200, uptime: 99.98 },
    { month: 'Jun', latency: 70, throughput: 3500, uptime: 99.99 }
  ];

  // Technology usage distribution
  const techUsage = [
    { name: 'Python', value: 35, color: '#3776AB' },
    { name: 'Apache Spark', value: 25, color: '#E25A1C' },
    { name: 'AWS Services', value: 20, color: '#FF9900' },
    { name: 'SQL', value: 15, color: '#336791' },
    { name: 'Others', value: 5, color: '#667eea' }
  ];

  // Project impact metrics
  const projectImpact = [
    { project: 'Real-time Analytics', costSaving: 85, performance: 95, satisfaction: 92 },
    { project: 'ML Pipeline', costSaving: 70, performance: 88, satisfaction: 90 },
    { project: 'Data Lake', costSaving: 60, performance: 92, satisfaction: 85 },
    { project: 'ETL Automation', costSaving: 90, performance: 85, satisfaction: 88 },
    { project: 'Fraud Detection', costSaving: 75, performance: 98, satisfaction: 95 }
  ];

  // Data volume processed over time
  const dataVolume = [
    { quarter: 'Q1 2023', volume: 125, models: 3 },
    { quarter: 'Q2 2023', volume: 180, models: 5 },
    { quarter: 'Q3 2023', volume: 245, models: 8 },
    { quarter: 'Q4 2023', volume: 320, models: 12 },
    { quarter: 'Q1 2024', volume: 480, models: 15 },
    { quarter: 'Q2 2024', volume: 650, models: 18 }
  ];

  return (
    <section id="dashboard" className="data-dashboard section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">
            Data Engineering <span className="text-gradient">Metrics</span>
          </h2>
          <p className="section-description">
            Real-time insights into data pipeline performance and project impact
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-grid">
          {/* Pipeline Performance */}
          <div className="metric-card large-card">
            <div className="card-header">
              <h3>Pipeline Performance Trends</h3>
              <p>Latency reduction and throughput improvements over time</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={pipelineMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="month" stroke="#b0b0b0" />
                  <YAxis yAxisId="left" stroke="#b0b0b0" />
                  <YAxis yAxisId="right" orientation="right" stroke="#b0b0b0" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="latency" stroke="#ef4444" strokeWidth={3} name="Latency (ms)" />
                  <Line yAxisId="right" type="monotone" dataKey="throughput" stroke="#22c55e" strokeWidth={3} name="Throughput (req/s)" />
                  <Line yAxisId="right" type="monotone" dataKey="uptime" stroke="#3b82f6" strokeWidth={3} name="Uptime (%)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Technology Usage */}
          <div className="metric-card">
            <div className="card-header">
              <h3>Technology Stack Distribution</h3>
              <p>Primary technologies used across projects</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={techUsage}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={(entry) => `${entry.name}: ${entry.value}%`}
                  >
                    {techUsage.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Data Volume Growth */}
          <div className="metric-card">
            <div className="card-header">
              <h3>Data Volume & Model Growth</h3>
              <p>Quarterly data processing and ML model deployment</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dataVolume}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="quarter" stroke="#b0b0b0" />
                  <YAxis yAxisId="left" stroke="#b0b0b0" />
                  <YAxis yAxisId="right" orientation="right" stroke="#b0b0b0" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Legend />
                  <Bar yAxisId="left" dataKey="volume" fill="#667eea" name="Data Volume (TB)" />
                  <Bar yAxisId="right" dataKey="models" fill="#764ba2" name="ML Models" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Project Impact */}
          <div className="metric-card large-card">
            <div className="card-header">
              <h3>Project Impact Analysis</h3>
              <p>Cost savings, performance improvements, and user satisfaction</p>
            </div>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectImpact}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="project" stroke="#b0b0b0" />
                  <YAxis stroke="#b0b0b0" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #333',
                      borderRadius: '8px',
                      color: '#fff'
                    }} 
                  />
                  <Legend />
                  <Bar dataKey="costSaving" fill="#22c55e" name="Cost Saving %" />
                  <Bar dataKey="performance" fill="#3b82f6" name="Performance %" />
                  <Bar dataKey="satisfaction" fill="#f59e0b" name="Satisfaction %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Key Metrics Summary */}
        <div className="key-metrics">
          <div className="metric-highlight">
            <div className="metric-value">500TB+</div>
            <div className="metric-desc">Data Processed</div>
          </div>
          <div className="metric-highlight">
            <div className="metric-value">99.9%</div>
            <div className="metric-desc">Pipeline Uptime</div>
          </div>
          <div className="metric-highlight">
            <div className="metric-value">15+</div>
            <div className="metric-desc">ML Models Deployed</div>
          </div>
          <div className="metric-highlight">
            <div className="metric-value">85%</div>
            <div className="metric-desc">Avg Cost Reduction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataDashboard; 