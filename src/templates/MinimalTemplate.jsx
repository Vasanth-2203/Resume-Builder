import {
  Mail,
  Phone,
  MapPin,
  Link as LinkIcon,
  Globe,
  GraduationCap,
  Briefcase,
  Code2,
  FolderKanban,
  Award,
} from "lucide-react";

function MinimalTemplate({ resume = {} }) {
  const personal = resume.personalInfo || {};

  const skillsData = resume.skills || {};

  return (
    <div className="minimal-template">


      <header className="minimal-header">

        <div className="header-main">
          <h1>{personal.fullName || "Your Name"}</h1>

          <p className="headline">
            {personal.title || "Professional Resume"}
          </p>
        </div>

        <div className="contact-grid">

          {personal.email && (
            <span><Mail size={14} /> {personal.email}</span>
          )}

          {personal.phone && (
            <span><Phone size={14} /> {personal.phone}</span>
          )}

          {personal.address && (
            <span><MapPin size={14} /> {personal.address}</span>
          )}

          {personal.link && (
            <span><LinkIcon size={14} /> {personal.link}</span>
          )}

          {personal.portfolio && (
            <span><Globe size={14} /> {personal.portfolio}</span>
          )}

        </div>
      </header>


      {personal.summary && (
        <section className="resume-section">
          <h2>Professional Summary</h2>
          <p>{personal.summary}</p>
        </section>
      )}


      {resume.education?.length > 0 && (
        <section className="resume-section">

          <h2><GraduationCap size={18} /> Education</h2>

          {resume.education.map((edu) => (
            <div key={edu.id} className="timeline-item">
              <div className="timeline-header">
                <strong>{edu.degree}</strong>
                <span>{edu.startDate} - {edu.endDate}</span>
              </div>

              <p>{edu.institution}</p>

              {edu.branch && <small>{edu.branch}</small>}
              {edu.cgpa && <small>CGPA: {edu.cgpa}</small>}
            </div>
          ))}
        </section>
      )}


      {resume.experience?.length > 0 && (
        <section className="resume-section">

          <h2><Briefcase size={18} /> Experience</h2>

          {resume.experience.map((exp) => (
            <div key={exp.id} className="timeline-item">

              <div className="timeline-header">
                <strong>{exp.jobTitle || exp.designation}</strong>
                <span>{exp.startDate} - {exp.endDate}</span>
              </div>

              <p>{exp.company}</p>
              <p>{exp.description || exp.responsibilities}</p>

            </div>
          ))}
        </section>
      )}


      {Object.keys(skillsData).length > 0 && (
        <section className="resume-section">

          <h2><Code2 size={18} /> Skills</h2>

          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="skill-group">

              <h4>{category}</h4>

              <div className="skill-tags">
                {(skills || []).map((skill, index) => (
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


      {resume.projects?.length > 0 && (
        <section className="resume-section">

          <h2><FolderKanban size={18} /> Projects</h2>

          {resume.projects.map((project) => (
            <div key={project.id} className="project-item">

              <strong>{project.projectName}</strong>
              <p>{project.description}</p>
              <small>{project.technologies}</small>

            </div>
          ))}
        </section>
      )}


      {resume.certificates?.length > 0 && (
        <section className="resume-section">

          <h2><Award size={18} /> Certifications</h2>

          {resume.certificates.map((cert) => (
            <div key={cert.id} className="certificate-item">

              <strong>{cert.name}</strong>
              <p>{cert.organization}</p>
              <small>{cert.issueDate}</small>

            </div>
          ))}
        </section>
      )}

    </div>
  );
}

export default MinimalTemplate;
