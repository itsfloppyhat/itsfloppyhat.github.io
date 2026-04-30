import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p className="about-text">
            AI Developer with a <strong>Master's in Computer Science</strong> and hands-on experience across
            the full AI/ML stack, from data wrangling and classical machine learning to deep learning,
            NLP, LLMs, generative AI, and agentic AI.
          </p>
          <p className="about-text">
            I currently serve as a Teaching Assistant for <strong>FullStack Academy's AI/ML Bootcamp</strong>,
            instructing Python, data wrangling, machine learning, deep learning, NLP, generative AI, agents,
            SMOTE, MLOps, and Vibe Coding while grading projects and tutoring students through office hours.
          </p>
          <p className="about-text">
            Alongside teaching and automation work, I build native Apple products like Pancake: an iPhone
            and Apple Watch running assistant that combines SwiftUI, HealthKit, MusicKit, WatchConnectivity,
            and Apple Foundation Models into a real workout experience.
          </p>
          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🎓</div>
              <h3>AI Education</h3>
              <p>FullStack Academy AI/ML instruction, mentoring, grading, and office hours</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🤖</div>
              <h3>Applied AI/ML</h3>
              <p>Machine learning, deep learning, NLP, LLMs, generative AI, and agents</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">📱</div>
              <h3>Native Apple Apps</h3>
              <p>SwiftUI apps using HealthKit, MusicKit, WatchConnectivity, and Foundation Models</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
