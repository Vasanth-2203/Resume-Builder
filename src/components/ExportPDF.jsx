import { useState, useCallback } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Download, Loader2 } from "lucide-react";

function ExportPDF() {
  const [loading, setLoading] = useState(false);

  const exportPDF = useCallback(async () => {
    const resumeElement = document.getElementById("resume-preview");

    if (!resumeElement) {
      alert("Resume Preview Not Found");
      return;
    }

    try {
      setLoading(true);

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(resumeElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
        windowWidth: resumeElement.scrollWidth,
        windowHeight: resumeElement.scrollHeight,
      });

      const imgData = canvas.toDataURL("image/jpeg", 1.0);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = 210;
      const pageHeight = 297;

      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position -= pageHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const date = new Date().toISOString().slice(0, 10);
      pdf.save(`Resume-${date}.pdf`);
    } catch (error) {
      console.error("PDF Export Error:", error);
      alert("Failed to export PDF. Try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <button
      type="button"
      className={`premium-export-btn ${loading ? "loading" : ""}`}
      onClick={exportPDF}
      disabled={loading}
    >
      {loading ? (
        <>
          <Loader2 size={20} className="spin" />
          Generating PDF...
        </>
      ) : (
        <>
          <Download size={20} />
          Download Resume
        </>
      )}
    </button>
  );
}

export default ExportPDF;