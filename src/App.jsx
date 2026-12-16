import { useEffect, useState } from "react";
import foto from "./assets/foto1.png";
import foto1 from "./assets/foto2.png";
import project1 from "./assets/foto33.png";

const sections = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◎" },
  { id: "skills", label: "Skills", icon: "◇" },
  { id: "projects", label: "Projects", icon: "▣" },
  { id: "contact", label: "Contact", icon: "✉" },
];

const skills = [
  [
    "⌘",
    "Web Development",
    "Membangun antarmuka web responsif menggunakan HTML, CSS, JavaScript, React, dan PHP/Laravel.",
  ],
  [
    "▤",
    "Data & Analytics",
    "Mengolah data, membuat dashboard, dan menyajikan insight menggunakan Excel dan SAP Analytics Cloud.",
  ],
  [
    "◈",
    "UI / UX Design",
    "Merancang tampilan aplikasi dengan fokus pada struktur, konsistensi, dan kemudahan penggunaan.",
  ],
  [
    "⌁",
    "Machine Learning",
    "Mempelajari pengolahan data, pemodelan, dan penerapan machine learning untuk menemukan pola.",
  ],
  [
    "▧",
    "Database",
    "Memahami perancangan basis data relasional, query SQL, serta operasi CRUD.",
  ],
];

const projects = [
  {
    title: "Rental App",
    type: "Fullstack Development",
    desc: "Aplikasi penyewaan kendaraan dengan fitur katalog unit, pemesanan, autentikasi pengguna, serta pengelolaan transaksi rental.",
    tag: "React · Node.js · Express · MongoDB",
    link: "https://lnkd.in/p/gQBcK7KV",
  },
  {
    title: "Entertainment Hub",
    type: "Web Application",
    desc: "Platform informasi film, serial TV, dan musik dengan fitur autentikasi, rating, ulasan, dan daftar favorit.",
    tag: "React · Express · MongoDB",
    //image: project1,
    link: "https://www.linkedin.com/safety/go/?url=https%3A%2F%2Flnkd.in%2FgFVg4QSz&urlhash=7Au-&mt=e1qEMeJ8PPaCQ0lUUqNaBijBzzb03drdAdAEk1P4dRiui-QWleM6J1YQv98D5WOS5WsYE23qgNHi3134aLvob0XQ1olRARp4EcfgTFvH9CrE93tRTrgMM6GgCqEroV2RdsPACw8qK2Orqtsut0sJFTR4xHpeKn3WY9oBwQNJCTsG6IvcO4hE3ghJX4M4vl3Vi3A&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_detail_base%3Ba%2BTel11xQF%2Byw0vOIDAVkw%3D%3D",
  },
  {
    title: "Online Store",
    type: "E-Commerce",
    desc: "Aplikasi toko online dengan katalog produk, autentikasi pengguna, serta pengelolaan data produk.",
    tag: "React · Node.js · MongoDB",
  },
  {
    title: "TikTok Trend Analysis",
    type: "Data Analyst & Machine Learning",
    desc: "Menganalisis tren TikTok menggunakan machine learning untuk mengidentifikasi pola popularitas konten, memahami engagement, dan memprediksi perkembangan tren berdasarkan data.",
    tag: "Python · Machine Learning · Data Analysis · Data Visualization",
    link: "https://github.com/BimaKsatria/Dataset",
  },
  {
    title: "Data Analyst",
    type: "Data Analysis & Visualization",
    desc: "Menganalisis dan mengolah data menggunakan Microsoft Excel dan SAP Analytics Cloud, serta mempelajari machine learning untuk menemukan pola dan menghasilkan insight.",
    tag: "Python · Machine Learning · Excel · SAP Analytics Cloud",
  },
  {
    title: "Web Scraping",
    type: "Data Extraction",
    desc: "Mengembangkan aplikasi web scraping menggunakan C# untuk mengumpulkan, mengekstrak, dan mengolah data dari website secara otomatis.",
    tag: "C# · .NET · Web Scraping · Data Processing",
  },
];

function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const nodes = document.querySelectorAll(".observe");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );
    nodes.forEach((node) => revealObserver.observe(node));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 },
    );
    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) sectionObserver.observe(node);
    });
    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const goTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <header className="topbar">
        <button
          className="brand"
          onClick={() => goTo("home")}
          aria-label="Kembali ke Home"
        >
          BIMA <span>KSATRIA</span>
        </button>
        <nav aria-label="Navigasi utama">
          {sections.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${active === item.id ? "active" : ""}`}
              onClick={() => goTo(item.id)}
              aria-label={item.label}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <a className="nav-cta" href="#contact">
          Let’s talk <span>↗</span>
        </a>
      </header>

      <section className="section hero" id="home">
        <div className="hero-copy observe">
          <p className="eyebrow">HELLO, WELCOME TO MY PORTFOLIO</p>
          <h1>
            Bima Ksatria
            <br />
            <span>Wicaksono.</span>
          </h1>
          <p className="lead">
            Saya seorang <strong>Full Stack Developer</strong> yang tertarik
            pada pengembangan web, data analytics, dan teknologi digital.
          </p>
          <button className="outline-btn" onClick={() => goTo("about")}>
            Explore my profile <span>↓</span>
          </button>
        </div>
        <div className="portrait-wrap observe">
          <div className="portrait-placeholder">
            <img src={foto} alt="Foto Profil Bima" />
          </div>
        </div>
        <div className="scroll-hint">
          <span></span> SCROLL TO EXPLORE
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-kicker observe">
          <span>01</span> ABOUT ME
        </div>
        <div className="about-grid">
          <div className="about-photo observe">
            <img src={foto1} alt="Foto Profil Bima" />
          </div>

          {/* RIGHT: INTRODUCTION */}
          <div className="about-title observe">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              Introduction<span>.</span>
            </h2>
          </div>

          <div className="about-content observe">
            <p>
              Saya memiliki latar belakang Rekayasa Perangkat Lunak dan sedang
              menempuh pendidikan S1 Computer Science. Saya senang membangun
              solusi digital, mempelajari teknologi baru, serta mengubah data
              menjadi informasi yang bermanfaat.
            </p>

            <div className="career">
              <div>
                <span className="career-dot"></span>
                <div>
                  <strong>Full Stack Developer</strong>
                  <small>Web Development · 2024 — Present</small>
                </div>
              </div>

              <div className="stats">
                <div>
                  <strong>
                    15<span>+</span>
                  </strong>
                  <small>Projects & practice</small>
                </div>

                <div>
                  <strong>
                    3<span>+</span>
                  </strong>
                  <small>Core interests</small>
                </div>

                <div>
                  <strong>∞</strong>
                  <small>Curiosity to learn</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-kicker observe">
          <span>02</span> WHAT I DO
        </div>
        <div className="section-heading observe">
          <p className="eyebrow">MY EXPERTISE</p>
          <h2>
            Skills & <span>Capabilities.</span>
          </h2>
          <p>Beberapa bidang yang sedang saya kembangkan.</p>
        </div>
        <div className="skill-grid">
          {skills.map(([icon, title, desc], i) => (
            <article
              className="skill-card observe"
              style={{ "--delay": `${i * 130}ms` }}
              key={title}
            >
              <div className="skill-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-kicker observe">
          <span>03</span> SELECTED WORK
        </div>
        <div className="section-heading observe">
          <p className="eyebrow">RECENT PROJECTS</p>
          <h2>
            Things I’ve <span>Built.</span>
          </h2>
          <p>Eksplorasi dan proyek pengembangan yang pernah saya kerjakan.</p>
        </div>
        <div className="project-slider">
          <div className="project-grid">
            {projects.map((project, i) => (
              <article
                className="project-card observe"
                style={{ "--delay": `${i * 160}ms` }}
                key={project.title}
              >
                <div className={`project-art art-${i + 1}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-image"
                    />
                  ) : (
                    <>
                      <span>{String(i + 1).padStart(2, "0")}</span>

                      <div className="art-mark">
                        {project.title}
                        <b>.</b>
                      </div>

                      <small>{project.type}</small>
                    </>
                  )}
                </div>

                <div className="project-info">
                  <p className="eyebrow">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>

                  <div className="project-foot">
                    <span>{project.tag}</span>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card-arrow"
                      >
                        ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="contact-grid">
          {/* Left Content */}
          <div className="contact-intro">
            <p className="eyebrow">GET IN TOUCH</p>

            <h2>
              Let's work
              <br />
              <span>together.</span>
            </h2>

            <p className="contact-description">
              Saya selalu terbuka untuk mendiskusikan proyek baru, ide-ide
              kreatif, atau peluang untuk menjadi bagian dari visi Anda.
            </p>

            <div className="contact-actions">
              <a className="outline-btn" href="mailto:bimaksatriaw5@gmail.com">
                Email Me <span>↗</span>
              </a>

              <a
                className="outline-btn"
                href="https://www.linkedin.com/in/bima-k-w/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span>↗</span>
              </a>

              <a
                className="outline-btn"
                href="https://github.com/bimaksatria"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <span>↗</span>
              </a>
            </div>
          </div>

          {/* Right Contact List */}
          <div className="contact-list">
            <div className="contact-item">
              <span className="contact-label">EMAIL</span>
              <a href="mailto:bimaksatriaw5@gmail.com">
                bimaksatriaw5@gmail.com <span>↗</span>
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">LINKEDIN</span>
              <a
                href="https://www.linkedin.com/in/bima-k-w/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/bima-k-w/ <span>↗</span>
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">GITHUB</span>
              <a
                href="https://github.com/bimaksatria"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/bimaksatria <span>↗</span>
              </a>
            </div>

            <div className="contact-item">
              <span className="contact-label">LOCATION</span>
              <p>Pasuruan, East Java, Indonesia</p>
            </div>
          </div>
        </div>

        <footer>
          <span>© 2026 Bima Ksatria Wicaksono</span>
          <span>Designed & built with React</span>
          <button onClick={() => goTo("home")}>BACK TO TOP ↑</button>
        </footer>
      </section>
    </main>
  );
}

export default App;
