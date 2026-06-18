import { useMemo } from "react";
import {
  CheckCircle2,
 Sparkles,
} from "lucide-react";

import SectionManager from "./SectionManager";

function ResumeForm({
  resume = {},
  setResume = () => {},
  sectionOrder = [
    "personalinfo",
    "education",
    "experience",
    "skills",
    "projects",
    "certificates",
  ],
  setSectionOrder = () => {},
}) {
  const completion = useMemo(() => {
    let score = 0;

    const p = resume?.personalInfo || {};

    if (p.fullName) score += 20;
    if (p.email) score += 10;
    if (p.phone) score += 5;

    if ((resume?.education || []).length > 0) score += 15;
    if ((resume?.experience || []).length > 0) score += 20;
    if ((resume?.projects || []).length > 0) score += 15;
    if ((resume?.certificates || []).length > 0) score += 10;

    const skillCount = Object.values(resume?.skills || {})
      .flat()
      .length;

    score += Math.min(skillCount * 2, 20);

    return Math.min(score, 100);
  }, [resume]);

  return (
    <div className="premium-editor-layout">
      <aside className="editor-sidebar">
        <div className="sidebar-logo">
          <Sparkles size={22} />
          Resume Studio
        </div>

        <div className="resume-progress-card">
          <div className="progress-header">
            <span>Resume Score</span>
            <strong>{completion}%</strong>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${completion}%` }}
            />
          </div>

          <small>
            Complete all sections to improve ATS performance.
          </small>
        </div>

        <div className="autosave-card">
          <CheckCircle2 size={18} />
          Auto Saved
        </div>
      </aside>

      <main className="editor-content">
        <SectionManager
          resume={resume}
          setResume={setResume}
          sectionOrder={sectionOrder}
          setSectionOrder={setSectionOrder}
        />
      </main>
    </div>
  );
}

export default ResumeForm;