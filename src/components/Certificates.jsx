import { useCallback } from "react";
import {
  Award,
  Trash2,
  Plus,
} from "lucide-react";

function Certificates({ resume, setResume }) {
  const certificates = resume?.certificates ?? [];

  const addCertificate = useCallback(() => {
    setResume((prev) => ({
      ...prev,
      certificates: [
        ...(prev.certificates || []),
        {
          id: crypto.randomUUID(),
          name: "",
          organization: "",
          issueDate: "",
          credentialUrl: "",
        },
      ],
    }));
  }, [setResume]);

  const handleChange = useCallback(
    (id, e) => {
      const { name, value } = e.target;

      setResume((prev) => {
        const updated = (prev.certificates || []).map((item) =>
          item.id === id
            ? { ...item, [name]: value }
            : item
        );

        return {
          ...prev,
          certificates: updated,
        };
      });
    },
    [setResume]
  );

  const deleteCertificate = useCallback(
    (id) => {
      setResume((prev) => ({
        ...prev,
        certificates: (prev.certificates || []).filter(
          (item) => item.id !== id
        ),
      }));
    },
    [setResume]
  );

  return (
    <section className="certificates-section">
      <div className="section-header">
        <div>
          <h2>Certifications</h2>
          <p>Add professional certifications and credentials.</p>
        </div>

        <button
          type="button"
          className="add-cert-btn"
          onClick={addCertificate}
        >
          <Plus size={18} />
          Add Certificate
        </button>
      </div>

      {certificates.length === 0 && (
        <div className="empty-state">
          <Award size={50} />
          <h3>No Certifications Yet</h3>
          <p>Add certificates to strengthen your resume.</p>
        </div>
      )}

      <div className="cert-grid">
        {certificates.map((item, index) => {
          const id = item.id || index;

          return (
            <div key={id} className="certificate-card">
              <div className="card-top">
                <Award size={22} />
                <span>Certificate #{index + 1}</span>
              </div>

              <div className="input-group">
                <label htmlFor={`cert-name-${id}`}>
                  Certification Name
                </label>
                <input
                  id={`cert-name-${id}`}
                  type="text"
                  name="name"
                  value={item.name || ""}
                  placeholder="AWS Certified Developer"
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`cert-org-${id}`}>
                  Organization
                </label>
                <input
                  id={`cert-org-${id}`}
                  type="text"
                  name="organization"
                  value={item.organization || ""}
                  placeholder="Amazon Web Services"
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`cert-date-${id}`}>
                  Issue Date
                </label>
                <input
                  id={`cert-date-${id}`}
                  type="month"
                  name="issueDate"
                  value={item.issueDate || ""}
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <div className="input-group">
                <label htmlFor={`cert-url-${id}`}>
                  Credential URL
                </label>
                <input
                  id={`cert-url-${id}`}
                  type="url"
                  name="credentialUrl"
                  value={item.credentialUrl || ""}
                  placeholder="https://credential.com"
                  onChange={(e) => handleChange(id, e)}
                />
              </div>

              <button
                type="button"
                className="delete-btn"
                onClick={() => deleteCertificate(id)}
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

export default Certificates;