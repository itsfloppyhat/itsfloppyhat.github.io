import './Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: 'AI/ML',
      skills: [
        'Statistical Machine Learning',
        'Deep Learning',
        'Natural Language Processing',
        'LLMs',
        'Generative AI',
        'Agentic AI',
        'SMOTE',
        'MLOps'
      ],
      icon: '🤖'
    },
    {
      category: 'Languages & Frameworks',
      skills: [
        'Python',
        'React',
        'Node.js',
        'Express',
        'Flask',
        'SwiftUI',
        'JavaScript'
      ],
      icon: '🔧'
    },
    {
      category: 'AI/ML Tools & Data',
      skills: [
        'Pandas',
        'NumPy',
        'Keras',
        'TensorFlow',
        'Gemini',
        'Google Cloud',
        'MySQL',
        'MongoDB',
        'Vertex DB'
      ],
      icon: '📊'
    },
    {
      category: 'Apple & Enterprise',
      skills: [
        'Apple Foundation Models',
        'HealthKit',
        'MusicKit',
        'WatchConnectivity',
        'SwiftData',
        'CloudKit',
        'AS400',
        'Cognos',
        'Salesforce',
        'Microsoft Excel'
      ],
      icon: '📱'
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.category}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, i) => (
                  <div key={i} className="skill-item">
                    <span className="skill-bullet">•</span>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
