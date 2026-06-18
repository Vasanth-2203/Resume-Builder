import { useState, useCallback, useMemo } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Link,
  Globe,
  FileText,
  Camera,
  CheckCircle,
} from "lucide-react";

function PersonalInfo({ resume, setResume }) {
  const personalInfo = resume?.personalInfo ?? {};
  const [errors, setErrors] = useState({});


  const fields = [
    { name: "fullName", 
      label: "Full Name", 
      icon: <User size={18} />, 
      autoComplete: "name" 
    },
    { name: "email", 
      label: "Email", 
      icon: <Mail size={18} />, 
      autoComplete: "email" 
    },
    { name: "phone",
       label: "Phone", 
       icon: <Phone size={18} />, 
       autoComplete: "tel" 
    },
    { name: "address", 
      label: "Address", 
      icon: <MapPin size={18} />, 
      autoComplete: "street-address" 
    },
    { name: "link", 
      label: "Website", 
      icon: <Link size={18} />, 
      autoComplete: "url" 
    },
    { name: "portfolio", 
      label: "Portfolio", 
      icon: <Globe size={18} />, 
      autoComplete: "url" 
    },
  ];

  const validate = (name, value) => {
    if (["fullName", "email", "phone"].includes(name) && !value.trim()) {
      return "This field is required";
    }

    if (name === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "Invalid email format";
    }

    if (name === "phone" && value) {
      const phoneRegex = /^[0-9]{10}$/;
      if (!phoneRegex.test(value)) return "Phone must be 10 digits";
    }

    return "";
  };

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setErrors((prev) => ({
      ...prev,
      [name]: validate(name, value),
    }));

    setResume((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value,
      },
    }));
  }, [setResume]);

  const handlePhoto = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, photo: "Only image files allowed" }));
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: "Image must be under 2MB" }));
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setResume((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          photo: reader.result,
        },
      }));
    };

    reader.readAsDataURL(file);
  }, [setResume]);


  const progress = useMemo(() => {
    const requiredFields = ["fullName", "email", "phone", "address", "link", "portfolio"];
    const completed = requiredFields.filter((key) => personalInfo?.[key]).length;
    return Math.round((completed / requiredFields.length) * 100);
  }, [personalInfo]);

  return (
    <section className="personal-section">

      <div className="section-top">
        <div>
          <h2>Personal Information</h2>
          <p>Build your professional identity.</p>
        </div>

        <div className="profile-completion">
          <span>{progress}%</span> Complete
        </div>
      </div>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="profile-upload-card">
        <div className="avatar-preview">
          {personalInfo.photo ? (
            <img src={personalInfo.photo} alt="Profile" />
          ) : (
            <Camera size={30} />
          )}
        </div>

        <div>
          <h4>Profile Photo</h4>

          <label htmlFor="photoUpload" className="upload-btn">
            Upload Photo
          </label>

          <input
            id="photoUpload"
            type="file"
            accept="image/*"
            onChange={handlePhoto}
            hidden
          />

          {errors.photo && (
            <span className="error-text">{errors.photo}</span>
          )}
        </div>
      </div>

      <div className="form-grid">

        {fields.map((field) => (
          <div className="input-card" key={field.name}>

            <label htmlFor={field.name} className="input-label">
              {field.icon}
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type="text"
              placeholder={field.label}
              value={personalInfo[field.name] || ""}
              autoComplete={field.autoComplete}
              onChange={handleChange}
            />

            {!errors[field.name] && personalInfo[field.name] && (
              <CheckCircle size={18} className="success-icon" />
            )}

            {errors[field.name] && (
              <small className="error-text">
                {errors[field.name]}
              </small>
            )}

          </div>
        ))}

        <div className="summary-card">

          <label htmlFor="summary" className="input-label">
            <FileText size={18} />
            Professional Summary
          </label>

          <textarea
            id="summary"
            name="summary"
            value={personalInfo.summary || ""}
            onChange={handleChange}
            placeholder="Write a professional summary..."
            maxLength={500}
          />

          <span className="char-count">
            {(personalInfo.summary || "").length}/500
          </span>

        </div>

      </div>
    </section>
  );
}

export default PersonalInfo;