import "./App.css";

export default function App() {
  return (
    <div className="app">
      {/* Hero Banner */}
      <section className="hero">
        <h1>Gee Rome Candel</h1>
        <p>Developer • Designer • Blogger</p>
        <button className="cta-btn">View My Work</button>
      </section>

      {/* Body Content */}
      <section className="body-content">
        <h2>Latest Articles</h2>
        <div className="posts">
          <article className="post">
            <h3>🌟 My Portfolio Journey</h3>
            <p>
              A quick look at how I started coding and building projects that
              shaped my career as a developer.
            </p>
            <a href="#">Continue Reading →</a>
          </article>

          <article className="post">
            <h3>🎨 2025 UI Design Trends</h3>
            <p>
              The future of UI is here! Minimalism, motion design, and more.
              Let’s explore the trends shaping the web.
            </p>
            <a href="#">Continue Reading →</a>
          </article>

          <article className="post">

            <h3>⚛️ Building React Projects</h3>
            <p>
              React has transformed my workflow. Here's a collection of my
              favorite side projects and experiments.
            </p>
            <a href="#">Continue Reading →</a>
          </article>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <h2>FAQs</h2>
        <div className="faq-item">
          <h4>❓ Who is Gee Rome Candel?</h4>
          <p>
            I’m a developer, designer, and blogger who loves crafting digital
            experiences and sharing knowledge online.
          </p>
        </div>

        <div className="faq-item">
          <h4>❓ What kind of content do you post?</h4>
          <p>
            I write about coding, design, productivity, and personal growth.
            Sometimes, I also share tutorials and case studies.
          </p>
        </div>

        <div className="faq-item">
          <h4>❓ How can I collaborate with you?</h4>
          <p>
            Feel free to reach out through my social links below! I'm open to
            freelance, collabs, and knowledge sharing.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Gee Rome Candel | Crafted with ❤️</p>
        <div className="socials">
          <a href="#">Twitter</a>
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
