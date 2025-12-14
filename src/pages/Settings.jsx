import AppLayout from "../components/common/AppLayout";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Settings() {
  const navigate = useNavigate();
  const { darkMode, setDarkMode } = useTheme();

  return (
    <AppLayout>
      <div className="settings-page">
        {/* HEADER */}
        <div className="settings-header">
          <span className="link" onClick={() => navigate(-1)}>
            ← Back
          </span>
        </div>

        <h1 className="settings-title">Settings</h1>

        {/* PROFILE */}
        <div className="card profile-card">
          <div className="profile-left">
            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
              className="avatar-img"
            />
            <div>
              <strong>Jane Doe</strong>
              <p className="muted">Engineering Lead</p>
              <p className="link">jane@company.com</p>
            </div>
          </div>

          <button className="icon-btn">✏️</button>
        </div>

        {/* ACCOUNT */}
        <Section title="ACCOUNT">
          <Row label="Personal Info" />
          <Row label="Security & Login" />
        </Section>

        {/* PREFERENCES */}
        <Section title="PREFERENCES">
          <ToggleRow
            label="Dark Mode"
            value={darkMode}
            onToggle={() => setDarkMode(!darkMode)}
          />
          <ToggleRow label="Push Notifications" value={true} />
        </Section>

        {/* WORKSPACE */}
        <Section title="WORKSPACE">
          <Row label="Team Members" right="+3" />
          <Row label="Billing" right="PRO" />
        </Section>
      </div>
    </AppLayout>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function Section({ title, children }) {
  return (
    <div className="settings-section">
      <p className="section-title">{title}</p>
      <div className="card">{children}</div>
    </div>
  );
}

function Row({ label, right }) {
  return (
    <div className="row clickable">
      <span>{label}</span>
      <span>{right || "›"}</span>
    </div>
  );
}

function ToggleRow({ label, value, onToggle }) {
  return (
    <div className="row">
      <span>{label}</span>
      <label className="switch">
        <input type="checkbox" checked={value} onChange={onToggle} />
        <span className="slider"></span>
      </label>
    </div>
  );
}

export default Settings;
