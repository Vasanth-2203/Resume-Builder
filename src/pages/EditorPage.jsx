import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import ResumeForm from "../components/ResumeForm";

function EditorPage({
  resume = {},
  setResume = () => {},
  template = "classic",
}) {
  const navigate = useNavigate();

  const [sectionOrder, setSectionOrder] = useState([
    "personalinfo",
    "education",
    "experience",
    "skills",
    "projects",
    "certificates",
  ]);

  useEffect(() => {
    if (resume === null || resume === undefined) {
      navigate("/");
    }
  }, [resume, navigate]);

  const goToPreview = () => navigate("/preview");
  const goBack = () => navigate("/");

  return (
    <div className="editor-page">
      <header className="editor-header">
        <button type="button" onClick={goBack}>
          ← Templates
        </button>

        <h2>Edit Your Resume</h2>

        <button type="button" onClick={goToPreview}>
          Preview →
        </button>
      </header>

      <ResumeForm
        resume={resume}
        setResume={setResume}
        sectionOrder={sectionOrder}
        setSectionOrder={setSectionOrder}
      />

      <div className="save-hint">Auto-saving enabled</div>
    </div>
  );
}

export default EditorPage;