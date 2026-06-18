import {useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import {
  GripVertical,
  User,
  GraduationCap,
  Briefcase,
  Code2,
  FolderKanban,
  Award,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import PersonalInfo from './PersonalInfo';
import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";
import Projects from "./Projects";
import Certificates from "./Certificates";

function SectionManager({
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
  const [collapsed, setCollapsed] = useState({});

  const safeSectionOrder = Array.isArray(sectionOrder)
    ? sectionOrder
    : [];

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const items = [...safeSectionOrder];
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setSectionOrder(items);
  };

  const toggleCollapse = (section) => {
    setCollapsed((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const sectionMap = {
    personalinfo: {component: PersonalInfo, icon: User},
    education: { component: Education, icon: GraduationCap },
    experience: { component: Experience, icon: Briefcase },
    skills: { component: Skills, icon: Code2 },
    projects: { component: Projects, icon: FolderKanban },
    certificates: { component: Certificates, icon: Award },
  };

  return (
    <div className="premium-section-manager">
      <div className="manager-header">
        <div>
          <h2>Resume Sections</h2>
          <p>Drag, reorder, and customize your resume layout.</p>
        </div>

        <div className="section-counter">
          {safeSectionOrder.length} Sections
        </div>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="resume-sections">
          {(dropProvided) => (
            <div
              className="premium-section-list"
              ref={dropProvided.innerRef}
              {...dropProvided.droppableProps}
            >
              {safeSectionOrder.map((section, index) => {
                const config = sectionMap[section];
                if (!config) return null;

                const Component = config.component;
                const Icon = config.icon;

                return (
                  <Draggable
                    key={section}
                    draggableId={section}
                    index={index}
                  >
                    {(dragProvided, snapshot) => (
                      <div
                        ref={dragProvided.innerRef}
                        {...dragProvided.draggableProps}
                        style={dragProvided.draggableProps.style}
                        className={`premium-section-card ${
                          snapshot.isDragging ? "dragging" : ""
                        }`}
                      >
                        <div className="section-toolbar">
                          <div
                            className="drag-handle"
                            {...dragProvided.dragHandleProps}
                          >
                            <GripVertical size={18} />
                          </div>

                          <div className="section-info">
                            <Icon size={18} />
                            <span>
                              {section.charAt(0).toUpperCase() +
                                section.slice(1)}
                            </span>
                          </div>

                          <button
                            type="button"
                            className="collapse-btn"
                            onClick={() => toggleCollapse(section)}
                          >
                            {collapsed[section] ? (
                              <ChevronDown size={18} />
                            ) : (
                              <ChevronUp size={18} />
                            )}
                          </button>
                        </div>

                        {!collapsed[section] && (
                          <div className="section-content">
                            <Component
                              resume={resume}
                              setResume={setResume}
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </Draggable>
                );
              })}

              {dropProvided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default SectionManager;