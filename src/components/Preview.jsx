import { useState, useMemo } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Eye,
  Sparkles,
} from "lucide-react";

import ProfessionalTemplate from "../templates/ProfessionalTemplate";
import MinimalTemplate from "../templates/MinimalTemplate";

function Preview({ resume = {}, template }) {
  const [zoom, setZoom] = useState(100);

  const templates = {
    professional: ProfessionalTemplate,
    minimal: MinimalTemplate,
  };

  const SelectedTemplate = useMemo(
    () => templates[template] || ProfessionalTemplate,
    [template]
  );

  const increaseZoom = () =>
    setZoom((z) => Math.min(z + 10, 150));

  const decreaseZoom = () =>
    setZoom((z) => Math.max(z - 10, 70));

  const openFullscreen = () => {
    const preview = document.getElementById("resume-preview");
    preview?.requestFullscreen?.();
  };

  const atsScore = useMemo(() => {
    let score = 0;

    const p = resume?.personalInfo || {};

    if (p.fullName) score += 15;
    if (p.email) score += 10;
    if (p.phone) score += 5;
    if (p.summary) score += 10;

    if ((resume?.education || []).length > 0) score += 10;
    if ((resume?.experience || []).length > 0) score += 15;
    if ((resume?.projects || []).length > 0) score += 15;

    const skillCount = Object.values(resume?.skills || {})
      .flat()
      .length;

    score += Math.min(skillCount * 2, 20);

    return Math.min(score, 100);
  }, [resume]);

  return (
    <section className="preview-dashboard">

      <div className="preview-toolbar">

        <div className="toolbar-left">
          <div className="preview-badge">
            <Eye size={16} />
            Live Preview
          </div>

          <div className="template-tag">
            {(template || "professional").toUpperCase()} TEMPLATE
          </div>
        </div>

        <div className="toolbar-right">

          <div className="ats-score">
            <Sparkles size={16} />
            ATS {atsScore}%
          </div>

          <button type="button" onClick={decreaseZoom}>
            <ZoomOut size={16} />
          </button>

          <span>{zoom}%</span>

          <button type="button" onClick={increaseZoom}>
            <ZoomIn size={16} />
          </button>

          <button type="button" onClick={openFullscreen}>
            <Maximize2 size={18} />
          </button>

        </div>
      </div>

      <div className="preview-wrapper">
        <div
          id="resume-preview"
          className="resume-preview"
          style={{ transform: `scale(${zoom / 100})` }}
        >
          <SelectedTemplate resume={resume} />
        </div>
      </div>

    </section>
  );
}

export default Preview;