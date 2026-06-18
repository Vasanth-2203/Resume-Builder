import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Sparkles,
  Crown,
  Download,
  Menu,
  X,
} from "lucide-react";

function Header({ atsScore = 0, onExport }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="premium-header">

      <div className="header-container">

        <div
          className="logo-section"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <div className="logo-icon">
            <FileText size={24} />
          </div>

          <div>
            <h1 className="logo-text">
              Resume<span>Pro</span>
            </h1>
            <p className="logo-subtitle">
              AI Powered Resume Builder
            </p>
          </div>
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <button 
          onClick={() => navigate("/")}>Templates</button>
          <button 
          onClick={() => navigate("/editor")}>Editor</button>
          <button 
          onClick={() => navigate("/preview")}>Preview</button>

        </nav>

        <div className="header-actions">

          <div className="resume-score">
            <Sparkles size={16} />
            ATS Score {atsScore}%
          </div>

          <button
            className="premium-btn secondary"
            onClick={onExport}
          >
            <Download size={18} />
            Export
          </button>

          <button className="premium-btn primary">
            <Crown size={18} />
            Upgrade Pro
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Header;