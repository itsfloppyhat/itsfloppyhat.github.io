import './Experience.css';

function Experience() {
  const experiences = [
    {
      title: 'AI/ML Development Teaching Assistant',
      company: 'FullStack Academy',
      period: 'November 2025 - Present',
      achievements: [
        'Instruct core bootcamp curriculum across Python, data wrangling, machine learning, deep learning, NLP, LLMs, generative AI, and agentic AI',
        'Teach advanced topics including SMOTE for class imbalance, MLOps pipelines, deployment practices, and Vibe Coding',
        'Grade assignments and projects with detailed written feedback that reinforces technical concepts and implementation quality',
        'Run office hours and one-on-one tutoring for debugging, model development, and conceptual questions'
      ],
      skills: ['Python', 'Machine Learning', 'Deep Learning', 'NLP', 'Generative AI', 'MLOps']
    },
    {
      title: 'Technology Advisor',
      company: 'Landstar Systems',
      period: 'August 2021 - Present',
      achievements: [
        'Saved a $40 million customer by overhauling a broken reporting process with automations in Cognos, AS400, Salesforce, and Microsoft Excel',
        'Created automations that saved hundreds of man-hours and reports that guided C-Suite level decisions',
        'Pioneered the company\'s transition to the new Transportation Management System by connecting first EDI customer',
        'Employee of the Month, November 2023'
      ],
      skills: ['Automation', 'Cognos', 'AS400', 'Salesforce', 'EDI', 'Excel']
    },
    {
      title: 'Software Systems Analyst',
      company: 'First Down Mortgage',
      period: 'March 2021 - August 2021',
      achievements: [
        'Built Salesforce Lightning and BombBomb automations to trigger stage-based loan-process video emails',
        'Developed TellTheStory, a React and Express app with MailChimp integration that transferred loan details from loan officer to processor',
        'Helped speed the loan process to 9-14 days while improving Google reviews and referral momentum'
      ],
      skills: ['React', 'Express', 'Salesforce', 'MailChimp', 'BombBomb']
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
