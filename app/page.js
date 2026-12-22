import { cv } from "@/data/cv";
import PrintButton from "@/components/PrintButton";

function Section({ title, children, className = "" }) {
  return (
    <section className={`section ${className}`.trim()}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Bullets({ items, className = "" }) {
  return (
    <ul className={`bullets ${className}`.trim()}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  const { contact } = cv;
  const [paytm, sss] = cv.experience;
  const contactItems = [
    contact.phone && { key: "phone", node: <span>{contact.phone}</span> },
    contact.email && { key: "email", node: <a href={`mailto:${contact.email}`}>{contact.email}</a> },
    contact.linkedin && {
      key: "linkedin",
      node: (
        <a href={contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn Profile
        </a>
      ),
    },
    contact.github && {
      key: "github",
      node: (
        <a href={contact.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      ),
    },
    contact.portfolio && {
      key: "portfolio",
      node: (
        <a href={contact.portfolio} target="_blank" rel="noreferrer">
          Portfolio
        </a>
      ),
    },
  ].filter(Boolean);

  return (
    <div className="cv-wrapper">
      <div className="cv-pages">
        {/* Page 1 */}
        <article className="sheet page" aria-label="CV Page 1">
          <header className="head">
            <h1>{cv.name}</h1>
            <p className="contact">
              {contactItems.map((item, idx) => (
                <span className="contact-entry" key={item.key}>
                  {idx > 0 && <span className="sep" aria-hidden="true">|</span>}
                  {item.node}
                </span>
              ))}
            </p>
          </header>

          <Section title="Professional Summary" className="first-section">
            <p className="justified">{cv.summary}</p>
          </Section>

          <Section title="Technical Skills">
            <dl className="skills">
              {cv.skills.map(([label, value]) => (
                <div className="skill-item" key={label}>
                  <dt>{label}:</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Professional Experience">
            <div className="job job-company-first">
              <div className="row company-row">
                <h3 className="company-name">{paytm.company}</h3>
                <span className="location">{paytm.location}</span>
              </div>
              {paytm.type && <p className="job-meta">{paytm.type}</p>}

              <div className="timeline">
                {paytm.roles.map((role) => (
                  <div className="timeline-role" key={role.title}>
                    <div className="row role-row">
                      <h4 className="role-title">{role.title}</h4>
                      <span className="date-bold">{role.period}</span>
                    </div>
                    {role.promoted && (
                      <div className="badge-wrap">
                        <span className="badge">Promoted</span>
                      </div>
                    )}
                    <Bullets items={role.points} className="timeline-bullets" />
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </article>

        {/* Page 2 */}
        <article className="sheet page page-two" aria-label="CV Page 2">
          <section className="section continued-section">
            {sss.roles.map((role) => (
              <div className="job job-role-first" key={role.title}>
                <div className="row role-row">
                  <h3 className="role-title">{role.title}</h3>
                  <span className="date-bold">{role.period}</span>
                </div>
                <div className="row company-subrow">
                  <span className="company-italic">{sss.company}</span>
                  <span className="location">{sss.location}</span>
                </div>
                <Bullets items={role.points} className="exp-bullets" />
              </div>
            ))}
          </section>

          <Section title="Selected Projects">
            {cv.projects.map((p) => (
              <div className="project" key={p.name}>
                <h4 className="project-title">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      {p.name}
                    </a>
                  ) : (
                    p.name
                  )}
                </h4>
                <Bullets items={p.points} className="project-bullets" />
              </div>
            ))}
          </Section>

          <Section title="Core Competencies">
            <p className="justified">{cv.competencies}</p>
          </Section>

          <Section title="AI & Generative AI">
            <Bullets items={cv.ai} className="ai-bullets" />
          </Section>

          <Section title="Education">
            <div className="education-list">
              {cv.education.map((e) => (
                <div className="edu-item" key={e.degree}>
                  <div className="row edu-row">
                    <h4 className="edu-degree">{e.degree}</h4>
                    <span className="edu-date">{e.date}</span>
                  </div>
                  <p className="edu-school">{e.school}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Training">
            <div className="training-list">
              {cv.training.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </Section>
        </article>
      </div>

      <PrintButton />
    </div>
  );
}
