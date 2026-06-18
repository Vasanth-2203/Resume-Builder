import { useCallback } from "react";
import {
  GraduationCap,
  Plus,
  Trash2,
} from "lucide-react";

function Education({ resume, setResume }) {
  const education = resume?.education || [];

  const addEducation = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        {
          id: crypto.randomUUID(),
          institution: "",
          degree: "",
          branch: "",
          startDate: "",
          endDate: "",
          cgpa: "",
        },
      ],
    }));
  }, [setResume]);

  const handleChange = useCallback(
    (index, e) => {
      const { name, value } = e.target;

      setResume((prev) => {
        const list = [...(prev.education || [])];
        if (!list[index]) return prev;

        list[index] = { ...list[index], [name]: value };

        return { ...prev, education: list };
      });
    },
    [setResume]
  );

  const deleteEducation = useCallback(
    (index) => {
      setResume((prev) => ({
        ...prev,
        education: (prev.education || []).filter((_, i) => i !== index),
      }));
    },
    [setResume]
  );

  return (
    <section className="education-section">
      <div className="section-header">
        <div>
          <h2>Education</h2>
          <p>Showcase your academic background professionally.</p>
        </div>

        <button className="add-education-btn" onClick={addEducation}>
          <Plus size={18} />
          Add Education
        </button>
      </div>

      {education.length === 0 && (
        <div className="premium-empty-state">
          <GraduationCap size={70} />
          <h3>No Education Added</h3>
          <p>Start by adding your academic history.</p>
        </div>
      )}

      <div className="education-grid">
        {education.map((item, index) => {
          const completed = [
            item.institution,
            item.degree,
            item.branch,
            item.startDate,
            item.endDate,
            item.cgpa,
          ].filter(Boolean).length;

          const progress = Math.round((completed / 6) * 100);

          return (
            <div className="premium-education-card" key={item.id}>
              <div className="card-top">
                <div className="card-title">
                  <GraduationCap size={20} />
                  Education #{index + 1}
                </div>

                <div className="completion-badge">{progress}%</div>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`institution-${index}`}>Institution</label>
                <input
                  id={`institution-${index}`}
                  type="text"
                  name="institution"
                  placeholder="Institution"
                  value={item.institution}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`degree-${index}`}>Degree</label>
                <input
                  id={`degree-${index}`}
                  type="text"
                  name="degree"
                  placeholder="Degree"
                  value={item.degree}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`branch-${index}`}>Branch</label>
                <input
                  id={`branch-${index}`}
                  type="text"
                  name="branch"
                  placeholder="Branch"
                  value={item.branch}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>

              <div className="date-row">
                <div className="input-group">
                  <label htmlFor={`startDate-${index}`}>Start Date</label>
                  <input
                    id={`startDate-${index}`}
                    type="month"
                    name="startDate"
                    value={item.startDate}
                    onChange={(e) => handleChange(index, e)}
                  />
                </div>

                <div className="input-group">
                  <label htmlFor={`endDate-${index}`}>End Date</label>
                  <input
                    id={`endDate-${index}`}
                    type="month"
                    name="endDate"
                    value={item.endDate}
                    onChange={(e) => handleChange(index, e)}
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor={`cgpa-${index}`}>CGPA</label>
                <input
                  id={`cgpa-${index}`}
                  type="text"
                  name="cgpa"
                  placeholder="CGPA"
                  value={item.cgpa}
                  onChange={(e) => handleChange(index, e)}
                />
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteEducation(index)}
              >
                <Trash2 size={16} />
                Remove
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Education;