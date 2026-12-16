export default function About() {
  return (
    <section id="about">
      <p className="section-label fade-up">01 · About</p>
      <h2 className="section-title fade-up">
        About <em>Me</em>
      </h2>

      <div className="about-grid">
        <div className="fade-up">
          <div className="about-portrait-box tilt">
            <img
              src="https://i.postimg.cc/qRTVYhTv/portfolio-profile.png"
              alt="Portrait of Sabhyata Aryal"
              className="portrait-photo"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-details">
            <div className="detail-row">
              <span className="detail-label">Based in</span>
              <span className="detail-value">Kathmandu, Nepal</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Tools</span>
              <span className="detail-value">Figma · Canva · Git · MS Office</span>
            </div>
          </div>
        </div>

        <div className="about-content fade-up">
          <h3 className="about-lede">
            Designing with <em>empathy</em>,<br />
            building with <em>code</em>.
          </h3>
          <p>
            I'm a Computer Science and Information Technology student in Kathmandu,
            curious about how things are made and how they can work better for the people using them.
            I enjoy turning ideas into products people actually want to use, from the first sketch to the final build.
          </p>
          <p>
            My background in UI/UX lets me keep the real constraints in mind: performance, feasibility,
            and the small interaction details that make products feel alive. I care about typography,
            rhythm, and the quiet decisions that separate <em>good</em> from <em>considered</em>.
          </p>
        </div>
      </div>
    </section>
  );
}
