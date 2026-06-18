import { useNavigate } from "react-router-dom";
import {
  FileText,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

function FrontPage() {
  const navigate = useNavigate();

  const handleCreateResume = () => {
    navigate("/templates"); 
  };

  return (
    <div className="frontpage">

      <header className="front-navbar">
        <div className="brand">
          <div className="logo-box">
            <FileText size={24} />
          </div>
          <div>
            <h2>Resume Builder Pro</h2>
            <p>Build Smarter. Get Hired Faster.</p>
          </div>
        </div>

        <button className="create-btn" onClick={handleCreateResume}>
          Create Resume
        </button>
      </header>


      <section className="hero-section">
        <div className="hero-badge">
          <Sparkles size={16} />
          Premium Resume Platform
        </div>

        <h1>
          Create Professional <span>ATS-Friendly Resumes</span> in Minutes
        </h1>

        <p>
          Build modern, elegant and recruiter-approved resumes with our premium
          resume builder. Choose templates, customize sections, and export
          professional resumes instantly.
        </p>

        <div className="hero-buttons">
          <button className="hero-btn" onClick={handleCreateResume}>
            Create Resume
            <ArrowRight size={18} />
          </button>
        </div>
      </section>


      <section className="features">
        <div className="feature-card">
          <CheckCircle2 size={24} />
          <h3>Premium Templates</h3>
          <p>Choose from modern professional templates.</p>
        </div>

        <div className="feature-card">
          <CheckCircle2 size={24} />
          <h3>ATS Optimized</h3>
          <p>Designed to pass Applicant Tracking Systems.</p>
        </div>

        <div className="feature-card">
          <CheckCircle2 size={24} />
          <h3>Instant Export</h3>
          <p>Download high-quality resumes instantly.</p>
        </div>
      </section>


      <section className="bottom-cta">
        <h2>Ready to Build Your Dream Resume?</h2>
        <button className="hero-btn" onClick={handleCreateResume}>
          Create Resume
        </button>
      </section>
    </div>
  );
}

export default FrontPage;