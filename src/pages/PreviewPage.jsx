import { useNavigate } from "react-router-dom";
import Preview from "../components/Preview";
import html2pdf from "html2pdf.js";

function PreviewPage({ resume = {}, template }) {
  const navigate = useNavigate();

  const downloadPDF = () => {
    const element = document.getElementById("resume-preview");

    if (!element) return;

    html2pdf()
      .set({
        margin: 0.5,
        filename: "resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  return (
    <div className="preview-page">

      <header className="preview-header-bar">

        <button className="nav-btn" onClick={() => navigate("/editor")}>
            ← Edit Resume
        </button>
        
        <button className="refresh-btn" onClick={() => window.location.reload()}>
            Refresh Preview
        </button>
        
        <button className="download-btn" onClick={downloadPDF}>
            Download PDF
        </button>

      </header>


      {!resume ? (
        <div className="empty-preview">
          No resume data found. Go back and create resume.
        </div>
      ) : (
        <Preview resume={resume} template={template} />
      )}

    </div>
  );
}

export default PreviewPage;