import React from 'react';
import Skills from '../components/Skills';
import DataDashboard from '../components/DataDashboard';

/**
 * Skills Page Component
 * Showcases technical skills and data engineering metrics
 */
const SkillsPage = () => {
  return (
    <div className="page-container">
      <Skills />
      <DataDashboard />
    </div>
  );
};

export default SkillsPage; 