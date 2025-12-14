import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "360px",
          padding: "32px",
          backgroundColor: "#ffffff",
          borderRadius: "10px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
        }}
      >
        <h2 style={{ marginBottom: "8px" }}>Welcome back</h2>
        <p style={{ color: "#6b7280", marginBottom: "24px" }}>
          Please sign in to your account
        </p>

        <div style={{ marginBottom: "16px" }}>
          <label>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
          />
        </div>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
