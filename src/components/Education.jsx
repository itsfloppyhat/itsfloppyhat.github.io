import './Education.css';

function Education() {
  const education = [
    {
      degree: 'Fullstack AI/ML Certification',
      school: 'University of North Florida x Fullstack Academy',
      period: 'October 2025',
      icon: '🤖'
    },
    {
      degree: "Master's in Computer Science",
      school: 'Arizona State University',
      period: '2021 - December 2025',
      gpa: '3.36 GPA',
      icon: '🎓'
    },
    {
      degree: 'Software Engineering Certification',
      school: 'Hack Reactor',
      period: '2021',
      icon: '💻'
    },
    {
      degree: 'Bachelor of Arts in Economics',
      school: 'University of South Florida',
      icon: '📚'
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          {education.map((edu, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">{edu.icon}</div>
              <h3 className="degree">{edu.degree}</h3>
              <p className="school">{edu.school}</p>
              <div className="education-meta">
                {edu.period && <span className="period">{edu.period}</span>}
                {edu.gpa && <span className="gpa">{edu.gpa}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
