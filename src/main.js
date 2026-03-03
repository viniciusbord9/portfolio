import { cvData } from './data.js';

const app = document.querySelector('#app');

function renderHeader() {
    return `
    <header class="header glass-card">
      <nav class="nav">
        <div class="logo">VB<span>.</span></div>
        <ul class="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  `;
}

function renderHero() {
    return `
    <section id="hero" class="hero section">
      <div class="hero-content">
        <span class="reveal section-label">Available for New Opportunities</span>
        <h1 class="reveal text-gradient">${cvData.name}</h1>
        <h2 class="reveal">${cvData.title}</h2>
        <p class="reveal">${cvData.summary}</p>
        <div class="reveal hero-cta">
          <a href="#experience" class="btn btn-primary">View Experience</a>
          <a href="#contact" class="btn btn-secondary">Get in Touch</a>
        </div>
      </div>
    </section>
  `;
}

function renderExperience() {
    const items = cvData.experience.map(exp => `
    <div class="reveal experience-item glass-card">
      <div class="exp-header">
        <h3>${exp.role}</h3>
        <span class="company">${exp.company}</span>
        <span class="period">${exp.period}</span>
      </div>
      <ul class="highlights">
        ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
      </ul>
    </div>
  `).join('');

    return `
    <section id="experience" class="section">
      <span class="section-label">Professional Path</span>
      <h2 class="reveal">Experience</h2>
      <div class="experience-list">
        ${items}
      </div>
    </section>
  `;
}

function renderSkills() {
    const techSkills = cvData.skills.technical.map(skill => `<span class="skill-tag">${skill}</span>`).join('');

    return `
    <section id="skills" class="section">
      <span class="section-label">Knowledge</span>
      <h2 class="reveal">Technical Mastery</h2>
      <div class="reveal skills-grid glass-card">
        <div class="skills-category">
          <h3>Core Technologies</h3>
          <div class="tags">${techSkills}</div>
        </div>
        <div class="skills-category">
          <h3>Integrations & Cloud</h3>
          <div class="tags">
            ${cvData.skills.integrations.map(s => `<span class="skill-tag accent">${s}</span>`).join('')}
            ${cvData.skills.certifications.map(c => `<span class="skill-tag cert">${c}</span>`).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
    return `
    <footer id="contact" class="section footer">
      <div class="reveal glass-card contact-card">
        <h2>Let's connect</h2>
        <p>I'm always open to discussing enterprise e-commerce solutions, architectural patterns, or new projects.</p>
        <div class="contact-links">
          <a href="mailto:${cvData.email}" class="contact-link">
            <span>Email</span> ${cvData.email}
          </a>
          <a href="${cvData.linkedin}" target="_blank" class="contact-link">
            <span>LinkedIn</span> Open Profile
          </a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} ${cvData.name}. All rights reserved.</p>
      </div>
    </footer>
  `;
}

function init() {
    app.innerHTML = `
    ${renderHeader()}
    <main>
      ${renderHero()}
      ${renderExperience()}
      ${renderSkills()}
      ${renderContact()}
    </main>
  `;

    // Intersection Observer for reveal animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

init();
