import {
  Mail,
  Phone,
  MapPin,
  Link,
  Globe,
  GraduationCap,
  Briefcase,
  Award,
  FolderKanban,
  Code2,
} from "lucide-react";

function ProfessionalTemplate({ resume = {} }) {
  const p = resume.personalInfo || {};
  const experience = resume.experience || [];
  const education = resume.education || [];
  const skills = resume.skills || {};
  const projects = resume.projects || [];
  const certificates = resume.certificates || [];

  return (
    <div id="resume-preview" className="premium-professional-template">


      <header className="resume-hero">

        <div className="hero-left">
          {p.photo ? (
            <img src={p.photo} alt="Profile" className="profile-image" />
          ) : (
            <div className="avatar-placeholder">
              {p.fullName?.charAt(0) || "R"}
            </div>
          )}
        </div>

        <div className="hero-content">

          <h1>{p.fullName || "Your Name"}</h1>
          <h3>{p.title || "Software Engineer"}</h3>

          <div className="contact-grid">

            {p.email && <span><Mail size={14} /> {p.email}</span>}
            {p.phone && <span><Phone size={14} /> {p.phone}</span>}
            {p.address && <span><MapPin size={14} /> {p.address}</span>}

          </div>

          <div className="social-links">


            {p.link && (
              <a href={p.link} target="_blank" rel="noreferrer">
                <Link size={16} />
                Link
              </a>
            )}

            {p.website && (
              <a href={p.website} target="_blank" rel="noreferrer">
                <Globe size={16} />
                Website
              </a>
            )}

            {p.portfolio && (
              <a href={p.portfolio} target="_blank" rel="noreferrer">
                <Globe size={16} />
                Portfolio
              </a>
            )}

          </div>
        </div>
      </header>


      {p.summary && (
        <section className="resume-block">
          <h2>Professional Summary</h2>
          <p className="summary-text">{p.summary}</p>
        </section>
      )}


      {experience.length > 0 && (
        <section className="resume-block">
          <h2><Briefcase size={18} /> Experience</h2>

          <div className="timeline">

            {experience.map((item) => (
              <div key={item.id} className="timeline-item">

                <div className="timeline-dot" />

                <div className="timeline-content">

                  <div className="timeline-top">
                    <div>
                      <h3>{item.designation}</h3>
                      <h4>{item.company}</h4>
                    </div>

                    <span>
                      {item.startDate} - {item.endDate}
                    </span>
                  </div>

                  {item.responsibilities && (
                    <p>{item.responsibilities}</p>
                  )}

                  {item.achievements && (
                    <p>{item.achievements}</p>
                  )}

                </div>
              </div>
            ))}

          </div>
        </section>
      )}


      {education.length > 0 && (
        <section className="resume-block">
          <h2><GraduationCap size={18} /> Education</h2>

          {education.map((edu) => (
            <div key={edu.id} className="education-card">

              <div>
                <h3>{edu.degree}</h3>
                <p>{edu.institution}</p>
                {edu.branch && <small>{edu.branch}</small>}
              </div>

              <div className="edu-meta">
                <span>{edu.startDate} - {edu.endDate}</span>

                {edu.cgpa && (
                  <strong>CGPA: {edu.cgpa}</strong>
                )}
              </div>

            </div>
          ))}
        </section>
      )}


      {Object.values(skills).some(arr => arr?.length > 0) && (
        <section className="resume-block">

          <h2><Code2 size={18} /> Skills</h2>

          {Object.entries(skills).map(([category, values]) => (
            <div key={category} className="skill-section">

              <h4>{category}</h4>

              <div className="skill-tags">

                {(values || []).map((skill, index) => (
                  <span key={index} className="skill-tag">
                    {typeof skill === "object"
                      ? `${skill.name}${skill.level ? ` (${skill.level})` : ""}`
                      : skill}
                  </span>
                ))}

              </div>

            </div>
          ))}

        </section>
      )}


      {projects.length > 0 && (
        <section className="resume-block">
          <h2><FolderKanban size={18} /> Projects</h2>

          <div className="project-grid">

            {projects.map((project) => (
              <div key={project.id} className="project-card">

                <h3>{project.projectName}</h3>
                <p>{project.description}</p>
                <small>{project.technologies}</small>

              </div>
            ))}

          </div>
        </section>
      )}

      {certificates.length > 0 && (
        <section className="resume-block">
          <h2><Award size={18} /> Certifications</h2>

          <div className="cert-grid">

            {certificates.map((cert) => (
              <div key={cert.id} className="cert-card">

                <h3>{cert.name}</h3>
                <p>{cert.organization}</p>
                <small>{cert.issueDate}</small>

              </div>
            ))}

          </div>
        </section>
      )}

    </div>
  );
}

export default ProfessionalTemplate;