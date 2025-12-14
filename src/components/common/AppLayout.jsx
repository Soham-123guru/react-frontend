import { Link, useLocation } from "react-router-dom";
import { theme } from "../../theme";

function AppLayout({ children, variant = "desktop" }) {
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar (ONLY FOR DESKTOP) */}
      {variant === "desktop" && (
        <div
          style={{
            width: "240px",
            backgroundColor: theme.colors.sidebar,
            color: "white",
            padding: "24px",
          }}
        >
          <h2 style={{ marginBottom: "40px" }}>MyApp</h2>

          <SidebarLink to="/dashboard" active={isActive("/dashboard")}>
            Dashboard
          </SidebarLink>

          <SidebarLink to="/projects" active={isActive("/projects")}>
            Projects
          </SidebarLink>

          <SidebarLink to="/settings" active={isActive("/settings")}>
            Settings
          </SidebarLink>
        </div>
      )}

      {/* Main */}
      <div
        style={{
          flex: 1,
          backgroundColor: theme.colors.background,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function SidebarLink({ to, active, children }) {
  return (
    <Link
      to={to}
      style={{
        display: "block",
        padding: "12px 16px",
        marginBottom: "8px",
        borderRadius: "8px",
        textDecoration: "none",
        color: active ? theme.colors.textPrimary : "#cbd5f5",
        backgroundColor: active ? "#ffffff" : "transparent",
        fontWeight: active ? 600 : 400,
      }}
    >
      {children}
    </Link>
  );
}

export default AppLayout;
