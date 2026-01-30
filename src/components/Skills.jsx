import './Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: 'AI/ML',
      skills: [
        'Statistical Machine Learning',
        'Deep Learning',
        'Data Wrangling',
        'Data Visualization',
        'Natural Language Processing',
        'LLM',
        'Agentic AI'
      ],
      icon: '🤖'
    },
    {
      category: 'AI/ML Tools',
      skills: [
        'Python',
        'Pandas',
        'NumPy',
        'Keras',
        'TensorFlow',
        'Gemini',
        'Google Cloud'
      ],
      icon: '🔧'
    },
    {
      category: 'iOS Development',
      skills: [
        'SwiftUI',
        'CloudKit',
        'SwiftData',
        'HealthKit',
        'MapKit',
        'MusicKit'
      ],
      icon: '📱'
    },
    {
      category: 'Full Stack',
      skills: [
        'React',
        'Node.js',
        'Express',
        'Flask',
        'MySQL',
        'MongoDB'
      ],
      icon: '💻'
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
