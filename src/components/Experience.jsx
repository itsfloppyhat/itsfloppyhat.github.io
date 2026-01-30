import './Experience.css';

function Experience() {
  const experiences = [
    {
      title: 'AI/ML Development Teaching Assistant',
      company: 'FullStack Academy',
      period: 'November 2025 - Present',
      description: 'Delivering advanced instruction and mentorship in Python-based machine learning and deep learning (TensorFlow, Keras), guiding students through real-world model development, evaluation, and deployment while translating complex AI concepts into practical, industry-relevant applications.',
      skills: ['Python', 'TensorFlow', 'Keras', 'Machine Learning', 'Deep Learning']
    },
    {
      title: 'Technology Advisor',
      company: 'Landstar Systems',
      period: 'August 2021 - Present',
      achievements: [
        'Saved a $40 million customer by overhauling a broken reporting process with automations in Cognos, AS400, Salesforce, and Microsoft Excel',
        'Created automations that saved hundreds of man-hours and reports that guided C-Suite level decisions',
        'Pioneered the company\'s transition to the new Transportation Management System by connecting first EDI customer',
        'Employee of the Month November 2023, 4 nominations in 2025'
      ],
      skills: ['Automation', 'Cognos', 'Salesforce', 'Process Optimization']
    },
    {
      title: 'Software Systems Analyst',
      company: 'First Down Mortgage',
      period: 'March 2021 - August 2021',
      skills: ['Systems Analysis', 'Software Development']
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="job-title">{exp.title}</h3>
                <div className="company-period">
                  <span className="company">{exp.company}</span>
                  <span className="period">{exp.period}</span>
                </div>
                {exp.description && <p className="job-description">{exp.description}</p>}
                {exp.achievements && (
                  <ul className="achievements">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i}>{achievement}</li>
                    ))}
                  </ul>
                )}
                <div className="job-skills">
                  {exp.skills.map((skill, i) => (
                    <span key={i} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
