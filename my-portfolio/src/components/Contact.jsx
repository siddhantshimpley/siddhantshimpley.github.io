import React from 'react';

function Contact() {
  return (
    <section id="contact">
      <div className="content-card contact-container">
        <h2>Get in Touch</h2>
        <p>Feel free to reach out via email or connect with me on LinkedIn.</p>
        <p><strong>Email:</strong> siddhantshimpley@gmail.com</p>
        <p><strong>LinkedIn:</strong> linkedin.com/in/siddhantshimpley</p>
        <a className="resume-btn" href="/resume.pdf" download>Download Resume</a>
      </div>
    </section>
  );
}

export default Contact;