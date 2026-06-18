import { useNavigate } from "react-router-dom";
import TemplateSelector from "../components/TemplateSelector";
import { useEffect } from "react";

function TemplatePage({ template, setTemplate }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (template) {
      localStorage.setItem("selected_template", template);
    }
  }, [template]);

  const handleContinue = () => {
    if (!template) {
      alert("Please select a template before continuing.");
      return;
    }

    navigate("/editor");
  };

  return (
    <div className="page template-page">

      <h1>Select Your Resume Template</h1>

      <TemplateSelector
        template={template}
        setTemplate={setTemplate}
      />

      <div className="template-actions">

        <button
          className="continue-btn"
          onClick={handleContinue}
        >
          Continue →
        </button>

      </div>

    </div>
  );
}

export default TemplatePage;