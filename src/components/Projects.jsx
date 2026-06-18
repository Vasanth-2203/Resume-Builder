import { useCallback } from "react";
import {
  FolderKanban,
  Plus,
  Trash2,
  Globe,
  Code2,
  FileText,
  GitBranch,
} from "lucide-react";

function Projects({ resume = {}, setResume = () => {} }) {
  const projects = resume?.projects || [];

  const addProject = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      projects: [
        ...(prev.projects || []),
        {
          id: crypto.randomUUID(),
          projectName: "",
          description: "",
          technologies: "",
          github: "",
          liveDemo: "",
        },
      ],
    }));
  }, [setResume]);

  const handleChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;

      setResume((prev) => ({
        ...prev,
        projects: (prev.projects || []).map((project) =>
          project.id === id ? { ...project, [name]: value } : project
        ),
      }));
    },
    [setResume]
  );

  const deleteProject = useCallback(
    (id) => {
      setResume((prev) => ({
        ...prev,
        projects: (prev.projects || []).filter(
          (project) => project.id !== id
        ),
      }));
    },
    [setResume]
  );

  return (
    <section className="projects-section">
      <div className="section-header">
        <div>
          <h2>Projects Portfolio</h2>
          <p>Showcase your best projects and technical achievements.</p>
        </div>

        <div className="project-actions">
          <div className="project-count">{projects.length} Projects</div>

          <button
            type="button"
            className="add-project-btn"
            onClick={addProject}
          >
            <Plus size={18} />
            Add Project
          </button>
        </div>
      </div>

      {projects.length === 0 && (
        <div className="empty-state">
          <FolderKanban size={60} />
          <h3>No Projects Added</h3>
          <p>Add your best work here.</p>
        </div>
      )}

      <div className="projects-grid">
        {projects.map((item, index) => {
          const technologies = (item.technologies || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

          return (
            <div key={item.id} className="project-card">
              <div className="project-title-row">
                <h3>Project #{index + 1}</h3>

                <button
                  type="button"
                  className="delete-project-btn"
                  onClick={() => deleteProject(item.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="input-wrapper">
                <FileText size={16} />
                <input
                  type="text"
                  name="projectName"
                  placeholder="Project Name"
                  value={item.projectName || ""}
                  onChange={(e) => handleChange(item.id, e)}
                />
              </div>

              <textarea
                name="description"
                placeholder="Project Description"
                value={item.description || ""}
                onChange={(e) => handleChange(item.id, e)}
              />

              <div className="input-wrapper">
                <Code2 size={16} />
                <input
                  type="text"
                  name="technologies"
                  placeholder="React, Node, MongoDB"
                  value={item.technologies || ""}
                  onChange={(e) => handleChange(item.id, e)}
                />
              </div>

              <div className="input-wrapper">
                <GitBranch size={16} />
                <input
                  type="url"
                  name="github"
                  placeholder="GitHub Link"
                  value={item.github || ""}
                  onChange={(e) => handleChange(item.id, e)}
                />
              </div>

              <div className="input-wrapper">
                <Globe size={16} />
                <input
                  type="url"
                  name="liveDemo"
                  placeholder="Live Demo Link"
                  value={item.liveDemo || ""}
                  onChange={(e) => handleChange(item.id, e)}
                />
              </div>

              <div className="tech-tags">
                {technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Projects;