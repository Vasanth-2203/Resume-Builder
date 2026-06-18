import { useCallback } from "react";

function Experience({ resume = {}, setResume }) {
  const experience = resume?.experience || [];

  const addExperience = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...(prev.experience || []),
        {
          id: crypto.randomUUID(),
          company: "",
          designation: "",
          startDate: "",
          endDate: "",
          responsibilities: "",
          achievements: "",
        },
      ],
    }));
  }, [setResume]);

  const handleChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;

      setResume((prev) => ({
        ...prev,
        experience: (prev.experience || []).map((item) =>
          item.id === id ? { ...item, [name]: value } : item
        ),
      }));
    },
    [setResume]
  );

  const deleteExperience = useCallback(
    (id) => {
      setResume((prev) => ({
        ...prev,
        experience: (prev.experience || []).filter(
          (item) => item.id !== id
        ),
      }));
    },
    [setResume]
  );

  return (
    <div className="experience-container">
      <div className="exp-header">
        <h2>Work Experience</h2>

        <button className="add-btn" onClick={addExperience} type="button">
          + Add Experience
        </button>
      </div>

      {experience.length === 0 && (
        <p className="empty-text">No work experience added yet.</p>
      )}

      <div className="exp-grid">
        {experience.map((item) => {
          const id = item.id;

          return (
            <div key={id} className="experience-card">
              <div className="input-group">
                <label htmlFor={`company-${id}`}>Company Name</label>
                <input
                  id={`company-${id}`}
                  type="text"
                  name="company"
                  placeholder="Company Name"
                  value={item.company || ""}
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`role-${id}`}>Designation</label>
                <input
                  id={`role-${id}`}
                  type="text"
                  name="designation"
                  placeholder="Designation"
                  value={item.designation || ""}
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <div className="row">
                <div className="input-group">
                  <label htmlFor={`start-${id}`}>Start Date</label>
                  <input
                    id={`start-${id}`}
                    type="month"
                    name="startDate"
                    value={item.startDate || ""}
                    onChange={(e) => handleChange(id, e)}
                  />
                </div>

                <div className="input-group">
                  <label htmlFor={`end-${id}`}>End Date</label>
                  <input
                    id={`end-${id}`}
                    type="month"
                    name="endDate"
                    value={item.endDate || ""}
                    onChange={(e) => handleChange(id, e)}
                  />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor={`resp-${id}`}>Responsibilities</label>
                <textarea
                  id={`resp-${id}`}
                  name="responsibilities"
                  placeholder="Responsibilities"
                  value={item.responsibilities || ""}
                  onChange={(e) => handleChange(id, e)}
                  rows={3}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`achieve-${id}`}>Achievements</label>
                <textarea
                  id={`achieve-${id}`}
                  name="achievements"
                  placeholder="Achievements"
                  value={item.achievements || ""}
                  onChange={(e) => handleChange(id, e)}
                  rows={3}
                />
              </div>

              <button
                className="delete-btn"
                type="button"
                onClick={() => deleteExperience(id)}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Experience;