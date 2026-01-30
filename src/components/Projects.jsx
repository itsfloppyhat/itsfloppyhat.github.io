import './Projects.css';

function Projects({ onPancakeClick }) {
  const projects = [
    {
      name: 'TalkWith',
      description: 'AI-powered conversational platform that allows users to have full conversations with historical figures using advanced LLM technology and voice synthesis.',
      tech: ['React', 'Flask', 'MongoDB', 'Vertex DB', 'Gemini', 'ElevenLabs'],
      features: [
        'Select or search historical figures',
        'Gemini AI generates responses to 95 questions per figure',
        'MongoDB storage with Vertex DB vectorization',
        'ElevenLabs voice agent for natural conversations'
      ],
      links: [
        { label: 'GitHub', url: 'https://github.com/angelatyk/speakwith' },
        { label: 'Live Demo', url: 'https://talkwith-frontend-dbckw3dura-uc.a.run.app/' }
      ]
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <div className="featured-project" onClick={onPancakeClick}>
          <div className="featured-badge">⭐ Featured iOS Project</div>
          <h3 className="project-name">Pancake - AI Running Coach</h3>
          <p className="project-tagline">iOS AI-powered running app with dynamic music curation</p>
          <p className="project-description">
            Revolutionary iOS running application that uses AI to dynamically adjust music based on your
            heart rate and running goals. Built with SwiftUI and integrates ChatGPT, Apple Health, and Apple Music.
          </p>
          <div className="project-tech">
            <span className="tech-tag">SwiftUI</span>
            <span className="tech-tag">ChatGPT API</span>
            <span className="tech-tag">HealthKit</span>
            <span className="tech-tag">MusicKit</span>
          </div>
          <button className="btn btn-primary">Learn More →</button>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3 className="project-name">{project.name}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-features">
                <h4>Key Features:</h4>
                <ul>
                  {project.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>

              {project.links && (
                <div className="project-links">
                  {project.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      {link.label} →
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
