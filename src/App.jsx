import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import FrontPage from "./pages/FrontPage";
import TemplatePage from "./pages/TemplatePage";
import EditorPage from "./pages/EditorPage";
import PreviewPage from "./pages/PreviewPage";

import "./App.css";

const defaultResume = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    address: "",
    link: "",
    portfolio: "",
    summary: "",
    photo: "",
  },
  education: [],
  experience: [],
  projects: [],
  certificates: [],
  skills: {
    frontend: [],
    backend: [],
    database: [],
    tools: [],
  },
};

function Loader() {
  return (
    <div className="app-loader">
      <div className="loader-card">
        <div className="loader-logo">R</div>
        <h2>Resume Builder Pro</h2>
        <p>Creating your workspace...</p>
        <div className="loader-bar">
          <div className="loader-progress" />
        </div>
      </div>
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  const [template, setTemplate] = useState(() => {
    return localStorage.getItem("template") || "professional";
  });

  const [resume, setResume] = useState(() => {
    try {
      const saved = localStorage.getItem("resume");
      return saved ? JSON.parse(saved) : defaultResume;
    } catch (err) {
      console.warn("Invalid resume data in localStorage");
      return defaultResume;
    }
  });

  useEffect(() => {
    localStorage.setItem("resume", JSON.stringify(resume));
  }, [resume]);

  useEffect(() => {
    localStorage.setItem("template", template);
  }, [template]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <BrowserRouter>
      <div className="app-shell">

        <div className="bg-orb orb-1" />
        <div className="bg-orb orb-2" />
        <div className="bg-orb orb-3" />

        <main className="app-main">
          <Routes>


            <Route path="/" element={<FrontPage />} />

            <Route
              path="/templates"
              element={
                <TemplatePage
                  template={template}
                  setTemplate={setTemplate}
                />
              }
            />

            <Route
              path="/editor"
              element={
                <EditorPage
                  resume={resume}
                  setResume={setResume}
                  template={template}
                />
              }
            />

            <Route
              path="/preview"
              element={
                <PreviewPage
                  resume={resume}
                  template={template}
                  setResume={setResume}
                />
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;