import braindigitLogo from '../assets/braindigit-logo.png';

const experiences = [
  {
    role: 'UI/UX Intern',
    company: 'Braindigit IT Solutions',
    logo: braindigitLogo,
    startDate: 'August 2026',
    endDate: 'December 2026',
    bullets: [
      'Researched users through interviews, competitive analysis, personas, and journey maps.',
      'Designed wireframes, prototypes, and responsive UI, backed by a reusable design system',
      'Built the front end of the Demo School Website from my own designs.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <p className="section-label fade-up">02 · Experience</p>
      <h2 className="section-title fade-up">
        <em>Experience</em>
      </h2>

      <div className="experience-list fade-up">
        {experiences.map((experience) => (
          <article
            className="experience-row"
            key={`${experience.company}-${experience.role}-${experience.startDate}`}
          >
            <h3 className="experience-role">{experience.role}</h3>
            <div className="experience-company">
              <img
                src={experience.logo}
                alt=""
                className="experience-company-logo"
              />
              <p>{experience.company}</p>
            </div>
            <p className="experience-date">
              {experience.startDate} – {experience.endDate}
            </p>
            <ul className="experience-bullets">
              {experience.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
