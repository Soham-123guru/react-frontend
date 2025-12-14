import AppLayout from "../components/common/AppLayout";
import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


function Dashboard() {
  const [range, setRange] = useState("30d");
  const [dark, setDark] = useState(false);

  const data30 = [
    { name: "Oct 1", revenue: 4000 },
    { name: "Oct 5", revenue: 3000 },
    { name: "Oct 10", revenue: 5000 },
    { name: "Oct 15", revenue: 2800 },
    { name: "Oct 20", revenue: 6200 },
    { name: "Oct 25", revenue: 4500 },
  ];

  const data90 = [
    { name: "Aug", revenue: 9000 },
    { name: "Sep", revenue: 12000 },
    { name: "Oct", revenue: 15400 },
  ];

  return (
    <AppLayout>
      <div
        className="dashboard-page"
        style={{
          background: dark ? "#020617" : "#f8fafc",
          color: dark ? "white" : "#020617",
        }}
      >
        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <h1>Hi, Alex 👋</h1>
            <p className="muted">Here’s what’s happening today.</p>
          </div>

          <div className="header-right">
            <button
              onClick={() => setDark(!dark)}
              className="icon-btn"
            >
              🌙
            </button>

            <div
              className="avatar"
              onClick={() => alert("Profile clicked")}
              style={{ cursor: "pointer" }}
            >
              A
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          <StatCard
            title="Total Revenue"
            value="$12,450"
            change="+12%"
            icon="💰"
            onClick={() => alert("Revenue details")}
          />
          <StatCard
            title="Active Users"
            value="1,204"
            change="+5%"
            icon="👥"
            onClick={() => alert("User analytics")}
          />
        </div>

        {/* CHART */}
        <div className="card">
          <div className="card-header">
            <div>
              <strong>Revenue Growth</strong>
              <p className="muted">Monthly breakdown</p>
            </div>

            <div className="pill-group">
              <span
                className={`pill ${range === "30d" ? "active" : ""}`}
                onClick={() => setRange("30d")}
              >
                30d
              </span>
              <span
                className={`pill ${range === "90d" ? "active" : ""}`}
                onClick={() => setRange("90d")}
              >
                90d
              </span>
            </div>
          </div>

          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={range === "30d" ? data30 : data90}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="card">
          <strong>Recent Activity</strong>

          <Activity
            icon="💳"
            title="Invoice Generated"
            desc="#INV-2024-001"
            time="1h ago"
            onClick={() => alert("Invoice opened")}
          />

          <Activity
            icon="👤"
            title="New User Signup"
            desc="Sarah J. joined the team"
            time="3h ago"
            onClick={() => alert("User profile")}
          />
        </div>

        {/* QUICK ACTIONS */}
        <div>
          <strong>Quick Actions</strong>
          <div className="actions-grid">
            <Action icon="📄" label="Create Report" />
            <Action icon="👤" label="Add Member" />
            <Action icon="⬇️" label="Export Data" />
            <Action icon="🚨" label="View Alerts" />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

/* ---------- COMPONENTS ---------- */

function StatCard({ title, value, change, icon, onClick }) {
  return (
    <div className="stat-card" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="stat-icon">{icon}</div>
      <div>
        <p className="muted">{title}</p>
        <strong className="stat-value">{value}</strong>
        <p className="positive">{change}</p>
      </div>
    </div>
  );
}

function Activity({ icon, title, desc, time, onClick }) {
  return (
    <div className="activity" onClick={onClick} style={{ cursor: "pointer" }}>
      <div className="activity-icon">{icon}</div>
      <div className="activity-body">
        <strong>{title}</strong>
        <p className="muted">{desc}</p>
      </div>
      <span className="muted">{time}</span>
    </div>
  );
}

function Action({ icon, label }) {
  return (
    <div
      className="action-card"
      onClick={() => alert(`${label} clicked`)}
      style={{ cursor: "pointer" }}
    >
      <div className="action-icon">{icon}</div>
      <p>{label}</p>
    </div>
  );
}

export default Dashboard;
