import {
  Check,
  Crown,
  ShieldCheck,
  Palette,
  LayoutTemplate,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function TemplateSelector({ template, setTemplate }) {
  const navigate = useNavigate();

  const templates = [
    {
      id: "professional",
      name: "Professional Corporate",
      category: "ATS Optimized",
      ats: 98,
      premium: false,
      desc: "Perfect for software, business and corporate jobs.",
    },
    
    {
      id: "minimal",
      name: "Minimal Clean",
      category: "Minimal",
      ats: 95,
      premium: true,
      desc: "Simple and elegant design with maximum readability.",
    },
  ];


  useEffect(() => {
    if (template) {
      localStorage.setItem("selected_template", template);
    }
  }, [template]);

  const handleSelect = (item) => {
    if (item.premium) {
      alert("This is a premium template (unlock required)");
      return;
    }

    setTemplate(item.id);
  };

  const handleContinue = () => {
    if (!template) {
      alert("Please select a template first");
      return;
    }

    navigate("/editor");
  };

  return (
    <section className="premium-template-selector">

      <div className="template-topbar">

        <div>
          <h2>Resume Templates</h2>
          <p>Select a professional template optimized for ATS and recruiters.</p>
        </div>

        <div className="template-counter">
          <LayoutTemplate size={18} />
          {templates.length} Templates
        </div>

      </div>


      <div className="template-gallery">

        {templates.map((item) => {
          const isSelected = template === item.id;

          return (
            <div
              key={item.id}
              className={`premium-template-card ${isSelected ? "selected" : ""}`}
              onClick={() => handleSelect(item)}
            >


              <div className="template-preview">

                {item.premium && (
                  <div className="premium-badge">
                    <Crown size={14} />
                    Premium
                  </div>
                )}

              </div>


              <div className="template-content">

                <div className="template-meta">

                  <span className="template-category">
                    <Palette size={14} />
                    {item.category}
                  </span>

                  <span className="ats-score">
                    <ShieldCheck size={14} />
                    ATS {item.ats}%
                  </span>

                </div>

                <h3>{item.name}</h3>
                <p>{item.desc}</p>

              </div>


              <div className="template-footer">

                <button
                  type="button"
                  className={`select-template-btn ${isSelected ? "active" : ""}`}
                  onClick={() => handleSelect(item)}
                >
                  {isSelected ? (
                    <>
                      <Check size={16} />
                      Selected
                    </>
                  ) : (
                    "Use Template"
                  )}
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default TemplateSelector;