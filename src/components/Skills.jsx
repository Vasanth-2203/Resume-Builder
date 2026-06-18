import { useState, useId } from "react";
import {
  Code2,
  Server,
 Database,
  Wrench,
  Plus,
  TrendingUp,
  Trash2,
} from "lucide-react";

function Skills({ resume = {}, setResume = () => {} }) {
  const [category, setCategory] = useState("frontend");
  const [skill, setSkill] = useState("");
  const [level, setLevel] = useState("Intermediate");

  const UID = useId();

  const skillsData = resume?.skills || {
    frontend: [],
    backend: [],
    database: [],
    tools: [],
  };

  const categories = {
    frontend: {
      label: "Frontend",
      icon: Code2,
      suggestions: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS"],
    },
    backend: {
      label: "Backend",
      icon: Server,
      suggestions: ["Node.js", "Express", "Java", "Spring Boot", "Python"],
    },
    database: {
      label: "Database",
      icon: Database,
      suggestions: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
    },
    tools: {
      label: "Tools",
      icon: Wrench,
      suggestions: ["Git", "Docker", "AWS", "Figma", "Postman"],
    },
  };

  const addSkill = () => {
    if (!skill.trim()) return;

    const exists = (skillsData[category] || []).some(
      (item) => item.name.toLowerCase() === skill.trim().toLowerCase()
    );

    if (exists) {
      setSkill("");
      return;
    }

    const newSkill = { name: skill.trim(), level };

    setResume((prev) => ({
      ...prev,
      skills: {
        ...(prev.skills || {}),
        [category]: [...(prev.skills?.[category] || []), newSkill],
      },
    }));

    setSkill("");
  };

  const deleteSkill = (categoryKey, index) => {
    setResume((prev) => ({
      ...prev,
      skills: {
        ...(prev.skills || {}),
        [categoryKey]: (prev.skills?.[categoryKey] || []).filter(
          (_, i) => i !== index
        ),
      },
    }));
  };

  const totalSkills = Object.values(skillsData).reduce(
    (acc, arr) => acc + arr.length,
    0
  );

  return (
    <section className="premium-skills">
      <div className="skills-header">
        <div>
          <h2>Skills & Expertise</h2>
          <p>Add technical skills to improve ATS ranking.</p>
        </div>

        <div className="skills-score">
          <TrendingUp size={18} />
          {totalSkills} Skills
        </div>
      </div>

      <div className="skill-builder-card">
        <div className="input-row">
          <div className="input-group">
            <label>Category</label>
            <select
              id={`category-${UID}`}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {Object.entries(categories).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Skill</label>
            <input
              type="text"
              placeholder="React, AWS..."
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
            />
          </div>

          <div className="input-group">
            <label>Level</label>
            <select value={level} onChange={(e) => setLevel(e.target.value)}>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>
            </select>
          </div>

          <button className="add-skill-btn" onClick={addSkill}>
            <Plus size={18} />
            Add Skill
          </button>
        </div>

        <div className="skill-suggestions">
          {categories[category].suggestions.map((item) => (
            <button
              key={item}
              className="suggestion-chip"
              onClick={() => setSkill(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="skills-display">
        {Object.entries(categories).map(([key, cat]) => {
          const Icon = cat.icon;
          const skills = skillsData[key] || [];
          if (!skills.length) return null;

          return (
            <div className="skill-category-card" key={key}>
              <div className="category-title">
                <Icon size={18} />
                <h3>{cat.label}</h3>
              </div>

              <div className="skill-cards-grid">
                {skills.map((item, index) => (
                  <div className="skill-card" key={index}>
                    <div>
                      <h4>{item.name}</h4>
                      <span className="skill-level">{item.level}</span>
                    </div>

                    <button
                      className="delete-skill-btn"
                      onClick={() => deleteSkill(key, index)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;