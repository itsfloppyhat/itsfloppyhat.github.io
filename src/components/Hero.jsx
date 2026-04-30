import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Matthew Lucas</h1>
        <h2 className="hero-subtitle">AI Developer & iOS Engineer</h2>
        <p className="hero-description">
          Building practical AI/ML products across data wrangling, LLMs, agentic AI,
          and native iOS/watchOS experiences
        </p>
        <div className="hero-buttons">
          <a href="https://github.com/itsfloppyhat" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/matthew-lucas" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            LinkedIn
          </a>
        </div>
        <div className="hero-location">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0a5.53 5.53 0 0 0-3.594 1.342c-.766.66-1.321 1.52-1.464 2.383C1.266 4.095 0 5.555 0 7.318 0 9.366 1.708 11 3.781 11H7.5V5.5a.5.5 0 0 1 1 0V11h4.188C14.502 11 16 9.57 16 7.773c0-1.636-1.242-2.969-2.834-3.194C12.923 1.999 10.69 0 8 0zm-.354 15.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 14.293V11h-1v3.293l-2.146-2.147a.5.5 0 0 0-.708.708l3 3z"/>
          </svg>
          Jacksonville, FL • Remote experience • Open to relocation
        </div>
      </div>
    </section>
  );
}

export default Hero;
