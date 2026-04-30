import './Contact.css';

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-intro">
          I'm actively seeking opportunities in AI/ML development and iOS engineering.
          Feel free to reach out!
        </p>

        <div className="contact-grid">
          <a href="mailto:mattlucascodes@gmail.com" className="contact-card">
            <div className="contact-icon">📧</div>
            <h3>Email</h3>
            <p>mattlucascodes@gmail.com</p>
          </a>

          <a href="tel:+19047909492" className="contact-card">
            <div className="contact-icon">📱</div>
            <h3>Phone</h3>
            <p>(904) 790-9492</p>
          </a>

          <a href="https://www.linkedin.com/in/matthew-lucas" target="_blank" rel="noopener noreferrer" className="contact-card">
            <div className="contact-icon">💼</div>
            <h3>LinkedIn</h3>
            <p>linkedin.com/in/matthew-lucas</p>
          </a>

          <a href="https://github.com/itsfloppyhat" target="_blank" rel="noopener noreferrer" className="contact-card">
            <div className="contact-icon">🐙</div>
            <h3>GitHub</h3>
            <p>github.com/itsfloppyhat</p>
          </a>
        </div>

        <div className="availability">
          <p>
            📍 Based in Jacksonville, FL<br />
            ✈️ Open to relocation<br />
            💼 Remote experience • Hybrid or in-office preferred
          </p>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; 2026 Matthew Lucas. Built with React.</p>
      </footer>
    </section>
  );
}

export default Contact;
