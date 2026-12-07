import { useState } from 'react'
import './App.css'

// Navbar component
function Navbar() {
  const [navActive, setNavActive] = useState(false)

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <nav>
      <div className="nav-inner">
        <a href="#home" className="nav-logo">
          <span className="logo-initials">AS</span>
          <span className="logo-divider"></span>
          <span className="logo-name">AHMED SADIQ SHEIKH</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          onClick={() => setNavActive(!navActive)}
          aria-label="Toggle navigation menu"
        >
          <i className={navActive ? 'fas fa-times' : 'fas fa-bars'}></i>
        </button>

        <ul className={navActive ? 'nav-links open' : 'nav-links'}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setNavActive(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

// Hero section
function Hero() {
  return (
    <section className="hero" id="home">
      <video className="hero-bg" autoPlay muted loop playsInline>
        <source src="/hero-bg.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="hero-inner">
        <div className="hero-cards">
          <div className="hero-float-card">
            <div className="float-card-icon">
              <i className="fas fa-code"></i>
            </div>
            <h4>Full Stack</h4>
            <p>Frontend and backend solutions using web technologies.</p>
          </div>

          <div className="hero-float-card">
            <div className="float-card-icon">
              <i className="fas fa-mobile-screen"></i>
            </div>
            <h4>Responsive</h4>
            <p>Websites that work on mobile, tablet and desktop.</p>
          </div>
        </div>

        <div className="hero-content">
          <h1>Ahmed Sadiq Sheikh</h1>

          <div className="hero-divider">
            <span></span>
            <em>Karachi, Pakistan</em>
            <span></span>
          </div>

          <h2>Full Stack Developer</h2>
          <p>
            I am a Full Stack Developer from Karachi, Pakistan. I build responsive
            websites and web applications using React, JavaScript, PHP, Laravel,
            .NET and databases.
          </p>

          <div className="hero-btns">
            <a
              href="https://github.com/ahmedsadiqsheikh"
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github"></i> View GitHub Profile
            </a>

            <a href="#projects" className="btn btn-ghost">
              View My Work
            </a>
          </div>
        </div>

        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </div>
    </section>
  )
}

// About section
function About() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'TypeScript',
    'React',
    'Angular',
    'Bootstrap',
    'PHP',
    'Laravel',
    'Node.js',
    'C# / .NET',
    'MySQL',
    'SQL Server',
    'MongoDB',
    'Microsoft Azure',
    'VS Code',
    'Visual Studio',
    'Git & GitHub',
    'Postman',
  ]

  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <div className="section-label">About Me</div>
          <h2>My <em>Story</em></h2>
        </div>

        <div className="about-grid">
          <div className="about-img-col">
            <div className="about-img-wrap">
              <div className="about-img-inner">
                <img
                  src="https://raw.githubusercontent.com/ahmedsadiqsheikh/ahmedsadiqsheikh/main/ahmed.jpeg"
                  alt="Ahmed Sadiq Sheikh"
                />
              </div>

              <div className="about-badge">
                <div className="badge-num">Open</div>
                <div className="badge-label">To Work</div>
              </div>
            </div>

            <div className="about-social">
              <a
                href="https://www.linkedin.com/in/ahmedsheikh18/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>

              <a
                href="https://github.com/ahmedsadiqsheikh"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>

              <a
                href="https://www.instagram.com/ahmed_sadiq56/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>

              <a href="mailto:ahmedsadiq2505b@aptechsite.net" title="Email">
                <i className="fas fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="about-text">
            <p>
              I am Ahmed Sadiq Sheikh, a Full Stack Developer from Karachi,
              Pakistan. I enjoy building responsive websites and web applications.
              I am studying Computer Science at Aptech and improving my skills
              through practical projects.
            </p>

            <p>
              I work with frontend and backend technologies such as HTML, CSS,
              JavaScript, React, Angular, PHP, Laravel, C#, .NET, Node.js,
              MySQL, SQL Server, MongoDB and Microsoft Azure.
            </p>

            <div className="tagline">
              <p>
                "I turn ideas into useful digital experiences, one project at a time."
              </p>
            </div>

            <div className="skill-names">
              {skills.map((skill) => (
                <span className="skill-name-tag" key={skill}>
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Projects section
function Projects() {
  const projects = [
    {
      id: 1,
      title: 'PETBOT E-Commerce Store',
      tag: 'HTML5 · CSS3 · Bootstrap · JavaScript',
      description:
        'A responsive PET packaging store concept with product pages, search, cart, wishlist, checkout and an admin dashboard. The content is sample data.',
      live: 'https://ahmedsadiqsheikh.github.io/Petbot/',
      github: 'https://github.com/ahmedsadiqsheikh/Petbot',
      img: 'https://raw.githubusercontent.com/ahmedsadiqsheikh/Petbot/main/screenshots/home.png',
    },
    {
      id: 2,
      title: 'Healthcare Appointment System',
      tag: 'PHP · MySQL · HTML · CSS · JavaScript',
      description:
        'A healthcare website with patient registration, doctor search, appointment booking and separate patient, doctor and admin areas.',
      github: 'https://github.com/ahmedsadiqsheikh/Health-Care',
      img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 3,
      title: 'Jenny Cosmetics & Jewellery Store',
      tag: 'PHP · MySQL · HTML · CSS · JavaScript',
      description:
        'An online store for cosmetics and jewellery with product categories, product details, a shopping cart and an admin panel.',
      github: 'https://github.com/ahmedsadiqsheikh/jenny-Store',
      img: 'https://raw.githubusercontent.com/ahmedsadiqsheikh/jenny-Store/main/jenny_store/assets/Screenshot%202026-01-30%20205329.png',
    },
    {
      id: 4,
      title: 'PC Centre Website',
      tag: 'HTML · CSS · JavaScript',
      description:
        'A PC and technology website with responsive pages, product information and shopping-cart functionality.',
      github: 'https://github.com/ahmedsadiqsheikh/Pc-Center-',
      img: 'https://raw.githubusercontent.com/ahmedsadiqsheikh/Pc-Center-/main/images/Capture.PNG',
    },
    {
      id: 5,
      title: 'Galleria Paintings Website',
      tag: 'HTML · CSS · JavaScript · Bootstrap',
      description:
        'A painting and coatings website with product categories, gallery, about and contact pages.',
      github: 'https://github.com/ahmedsadiqsheikh/1st_eproject',
      img: 'https://raw.githubusercontent.com/ahmedsadiqsheikh/1st_eproject/main/1semester-eproject/images/Pearl%20Sheen.png',
    },
    {
      id: 6,
      title: 'Alfa Gym & Fitness Website',
      tag: 'React · TypeScript · Tailwind CSS',
      description:
        'A fitness website with home, shop, diet, about and contact pages, built with React and TypeScript.',
      github: 'https://github.com/ahmedsadiqsheikh/alfa-gym',
      img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 7,
      title: 'Tic-Tac-Toe Game',
      tag: 'HTML · CSS · JavaScript',
      description:
        'A simple browser game where two players take turns to play Tic-Tac-Toe.',
      github: 'https://github.com/ahmedsadiqsheikh/Tic-Tac-Toe-game',
      img: 'https://raw.githubusercontent.com/ahmedsadiqsheikh/Tic-Tac-Toe-game/main/tictactoe.webp',
    },
  ]

  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <div className="section-label">Portfolio</div>
          <h2>My <em>Work</em></h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-img">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                />

                <div className="project-overlay">
                  {project.live && (
                    <a
                      href={project.live}
                      className="btn-live"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="fas fa-external-link-alt"></i> Live
                    </a>
                  )}

                  <a
                    href={project.github}
                    className="btn-github"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github"></i> GitHub
                  </a>
                </div>

                <div className="project-number">0{project.id}</div>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-tag">{project.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Stats section
function Stats() {
  const stats = [
    { number: '18+', label: 'Public Repositories' },
    { number: '7+', label: 'Frontend Technologies' },
    { number: '5+', label: 'Technology Areas' },
    { number: '4', label: 'Ways to Connect' },
  ]

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <h3>{stat.number}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact section
function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
    alert('This contact form is a demo. Please contact me by email or LinkedIn.')
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <div className="section-label">Contact</div>
          <h2>Get In <em>Touch</em></h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's <span>Work</span><br />Together</h3>
            <p className="contact-sub">
              Have a project in mind or want to say hello? Contact me.
            </p>

            <div className="contact-detail">
              <i className="fas fa-envelope"></i>
              <div>
                <h4>Email</h4>
                <p>
                  <a href="mailto:ahmedsadiq2505b@aptechsite.net">
                    ahmedsadiq2505b@aptechsite.net
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fab fa-linkedin"></i>
              <div>
                <h4>LinkedIn</h4>
                <p>
                  <a
                    href="https://www.linkedin.com/in/ahmedsheikh18/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    linkedin.com/in/ahmedsheikh18
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h4>Location</h4>
                <p>Karachi, Pakistan</p>
              </div>
            </div>
          </div>

          <div className="contact-form">
            <div className="contact-form-wrap">
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      id="name"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      id="email"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    name="phone"
                    id="phone"
                    placeholder="Your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="feedback">Message</label>
                  <textarea
                    className="form-control"
                    name="feedback"
                    id="feedback"
                    placeholder="Write your message"
                  ></textarea>
                </div>

                <div className="form-btns">
                  <button type="submit" id="formsend">
                    <span>Send Message</span>
                  </button>
                  <button type="reset" id="formreset">
                    Clear
                  </button>
                </div>

                <p className="form-note">
                  <i className="fas fa-info-circle"></i> This is a demo form. It
                  does not send messages yet. Please contact me by email or LinkedIn.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer component
function Footer() {
  return (
    <footer className="site-ending">
      <div className="ending-content">
        <p className="ending-tagline">Built with passion and clean code</p>
        <p className="ending-copy">
          &copy; 2026 Ahmed Sadiq Sheikh - Full Stack Developer - Karachi, Pakistan
        </p>
      </div>
    </footer>
  )
}

// Main App component
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Stats />
      <Contact />
      <Footer />
    </>
  )
}

export default App
