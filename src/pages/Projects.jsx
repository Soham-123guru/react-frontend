import AppLayout from "../components/common/AppLayout";
import { useState } from "react";

function Projects() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Website Redesign",
      company: "Acme Corp",
      status: "ACTIVE",
      progress: 75,
      date: "Oct 24",
      color: "#2563eb",
      icon: "💻",
      users: ["👤", "👤", "👤"],
    },
    {
      id: 2,
      title: "Mobile App Dev",
      company: "Stark Industries",
      status: "REVIEW",
      progress: 90,
      date: "Tomorrow",
      color: "#9333ea",
      icon: "📱",
      users: ["👤", "👤"],
      warning: true,
    },
    {
      id: 3,
      title: "Q4 Audit",
      company: "Internal",
      status: "PENDING",
      progress: 25,
      date: "Nov 12",
      color: "#f97316",
      icon: "📊",
      users: ["👤"],
    },
    {
      id: 4,
      title: "Legacy Migration",
      company: "Globex Corp",
      status: "ON HOLD",
      progress: 45,
      date: "TBD",
      color: "#9ca3af",
      icon: "🗂️",
      users: [],
    },
  ];

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.status === filter.toUpperCase());

  return (
    <AppLayout>
      <div style={page}>
        {/* HEADER */}
        <div style={header}>
          <div>
            <h1 style={{ marginBottom: "6px" }}>Projects</h1>
            <p style={{ color: "#64748b" }}>Manage your ongoing work</p>
          </div>

          <div style={{ display: "flex", gap: "12px" }}>
            <button style={iconBtn}>🌙</button>
            <button style={primaryBtn}>+ New Project</button>
          </div>
        </div>

        {/* SEARCH */}
        <input
          placeholder="Search by name, client..."
          style={search}
        />

        {/* FILTERS */}
        <div style={filters}>
          {["All", "Active", "Review", "Pending", "On Hold"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                ...pill,
                backgroundColor:
                  filter === f ? "#2563eb" : "#e5e7eb",
                color: filter === f ? "white" : "#111827",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div style={grid}>
          {filtered.map((p) => (
            <div key={p.id} style={card}>
              {/* TOP */}
              <div style={cardTop}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <div style={projectIcon}>{p.icon}</div>
                  <div>
                    <strong>{p.title}</strong>
                    <p style={company}>{p.company}</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "10px" }}>
                  <StatusBadge status={p.status} />
                  <span style={{ cursor: "pointer" }}>⋮</span>
                </div>
              </div>

              {/* PROGRESS */}
              <p style={progressLabel}>Progress</p>
              <div style={progressBg}>
                <div
                  style={{
                    ...progressFill,
                    width: `${p.progress}%`,
                    backgroundColor: p.color,
                  }}
                />
              </div>

              {/* FOOTER */}
              <div style={cardFooter}>
                <div style={{ display: "flex", gap: "6px" }}>
                  {p.users.map((u, i) => (
                    <div key={i} style={avatar}>
                      {u}
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: "6px" }}>
                  {p.warning && <span style={{ color: "red" }}>⚠</span>}
                  <span>📅 {p.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

/* ================= STYLES ================= */

const page = {
  padding: "32px",
  width: "100%",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "24px",
};

const search = {
  width: "420px",
  padding: "12px",
  borderRadius: "12px",
  border: "1px solid #e5e7eb",
  marginBottom: "20px",
};

const filters = {
  display: "flex",
  gap: "12px",
  marginBottom: "32px",
};

const pill = {
  padding: "8px 16px",
  borderRadius: "999px",
  border: "none",
  cursor: "pointer",
  fontSize: "14px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: "24px",
};

const card = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "16px",
  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
};

const cardTop = {
  display: "flex",
  justifyContent: "space-between",
};

const projectIcon = {
  width: "44px",
  height: "44px",
  borderRadius: "12px",
  backgroundColor: "#f1f5f9",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "20px",
};

const company = {
  fontSize: "14px",
  color: "#64748b",
};

const progressLabel = {
  marginTop: "12px",
  fontSize: "13px",
};

const progressBg = {
  height: "6px",
  backgroundColor: "#e5e7eb",
  borderRadius: "4px",
  overflow: "hidden",
};

const progressFill = {
  height: "100%",
};

const cardFooter = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: "13px",
  marginTop: "12px",
  color: "#64748b",
};

const avatar = {
  width: "24px",
  height: "24px",
  borderRadius: "50%",
  backgroundColor: "#e5e7eb",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "12px",
};

const primaryBtn = {
  padding: "10px 16px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#2563eb",
  color: "white",
  cursor: "pointer",
};

const iconBtn = {
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #e5e7eb",
  background: "white",
  cursor: "pointer",
};

function StatusBadge({ status }) {
  const colors = {
    ACTIVE: "#22c55e",
    REVIEW: "#f59e0b",
    PENDING: "#f97316",
    "ON HOLD": "#9ca3af",
  };

  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        backgroundColor: `${colors[status]}20`,
        color: colors[status],
      }}
    >
      {status}
    </span>
  );
}

export default Projects;
