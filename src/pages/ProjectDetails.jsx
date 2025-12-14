import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState } from "react";
import AppLayout from "../components/common/AppLayout";
import { theme } from "../theme";

function ProjectDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tab, setTab] = useState("Overview");

  const project = {
    id,
    title: "Q3 Marketing Campaign",
    status: "In Progress",
    progress: 65,
    description:
      "Launch strategy for the new product line focusing on social media engagement.",
    tasks: [
      { name: "Finalize wireframes", status: "Done" },
      { name: "Client meeting prep", status: "In Progress" },
      { name: "Setup project repo", status: "Pending" },
    ],
    files: ["Proposal.pdf", "Wireframes.fig", "Budget.xlsx"],
    activity: [
      "Sarah updated a task",
      "Mike uploaded a file",
      "Project created",
    ],
  };

  return (
    <AppLayout>
      <div style={{ padding: "32px", maxWidth: "900px" }}>
        {/* Header */}
        <h1>{project.title}</h1>
        <p style={{ color: theme.colors.textSecondary }}>
          Status: <strong>{project.status}</strong>
        </p>

        {/* Progress */}
        <div
          style={{
            marginTop: "16px",
            backgroundColor: theme.colors.card,
            padding: "20px",
            borderRadius: theme.radius,
            boxShadow: theme.shadow,
          }}
        >
          <p>Overall Completion</p>
          <div
            style={{
              height: "8px",
              backgroundColor: theme.colors.border,
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${project.progress}%`,
                height: "100%",
                backgroundColor: theme.colors.primary,
              }}
            />
          </div>
          <p style={{ marginTop: "8px" }}>{project.progress}% completed</p>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "24px",
            borderBottom: `1px solid ${theme.colors.border}`,
          }}
        >
          {["Overview", "Tasks", "Files", "Activity"].map((t) => (
            <TabButton key={t} active={tab === t} onClick={() => setTab(t)}>
              {t}
            </TabButton>
          ))}
        </div>

        {/* Tab Content */}
        <div style={{ marginTop: "24px" }}>
          {tab === "Overview" && (
            <p style={{ color: theme.colors.textSecondary }}>
              {project.description}
            </p>
          )}

          {tab === "Tasks" && (
            <ul>
              {project.tasks.map((task, i) => (
                <li key={i}>
                  {task.name} — <strong>{task.status}</strong>
                </li>
              ))}
            </ul>
          )}

          {tab === "Files" && (
            <ul>
              {project.files.map((file, i) => (
                <li key={i}>{file}</li>
              ))}
            </ul>
          )}

          {tab === "Activity" && (
            <ul>
              {project.activity.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

function TabButton({ children, active, onClick }) {
  return (
    <button
      onClick={() => navigate(-1)}
      style={{
       marginBottom: "16px",
       background: "none",
       border: "none",
       color: theme.colors.primary,
       cursor: "pointer",
       fontWeight: 600, 
      }}
    >
      {children}
    </button>
  );
}

export default ProjectDetails;
