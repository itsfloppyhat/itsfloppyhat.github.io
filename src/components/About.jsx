import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <p className="about-text">
            AI Developer with a <strong>Master's in Computer Science</strong> and applied experience across
            machine learning, deep learning, and LLM-powered applications. Currently serving as a Teaching
            Assistant for <strong>Fullstack Academy's AI/ML Bootcamp</strong>, where I support real-world model
            development using Python, TensorFlow, and Keras.
          </p>
          <p className="about-text">
            I'm an active contributor to collaborative AI initiatives through the Code Alliance Incubator
            and a proven hackathon performer with a strong drive to deliver practical, high-impact AI solutions.
            My expertise spans across AI/ML development and iOS app creation using SwiftUI, combining cutting-edge
            AI technologies with sleek, native mobile experiences.
          </p>
          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">🎓</div>
              <h3>Education</h3>
              <p>Master's in Computer Science from Arizona State University</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">🤖</div>
              <h3>AI/ML Expertise</h3>
              <p>Deep Learning, NLP, LLM, and Agentic AI applications</p>
            </div>
            <div className="highlight-card">
              <div className="highlight-icon">📱</div>
              <h3>iOS Development</h3>
              <p>SwiftUI, CloudKit, and SwiftData native applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
