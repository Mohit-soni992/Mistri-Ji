import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg:"#F7F6F2", white:"#FFFFFF", primary:"#2D7A4F", primaryLight:"#E8F5EE",
  text:"#1A1A1A", textMid:"#4A4A4A", textMuted:"#7A7A7A", border:"#E0DED8",
  danger:"#dc2626",
};

export default function Login() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [role,     setRole]     = useState("customer");
  const [phone,    setPhone]    = useState("");
  const [password, setPassword] = useState("");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!phone || !password) {
      setError(lang === "hi" ? "सभी फील्ड भरें" : "Please fill all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, password, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("mistriji_token", data.token);
      localStorage.setItem("mistriji_user",  JSON.stringify(data.user));
      navigate(role === "worker" ? "/worker-dashboard" : "/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          .log-box { background: ${C.white}; border: 1px solid ${C.border}; border-radius: 16px; padding: 36px 40px; width: 100%; max-width: 420px; }
          @media (max-width: 480px) {
            .log-box { padding: 32px 24px; }
          }
        `}
      </style>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", display: "flex", flexDirection: "column" }}>



        {/* FORM */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
          <div className="log-box">

          {/* Role toggle */}
          <div style={{ display: "flex", background: C.bg, borderRadius: 10, padding: 4, marginBottom: 28 }}>
            {["customer", "worker"].map(r => (
              <button key={r} onClick={() => setRole(r)}
                style={{ flex: 1, padding: "10px 0", borderRadius: 8, border: "none", background: role === r ? C.white : "transparent", color: role === r ? C.primary : C.textMuted, fontSize: 14, fontWeight: role === r ? 700 : 400, cursor: "pointer", fontFamily: "inherit", boxShadow: role === r ? "0 1px 4px rgba(0,0,0,0.08)" : "none", transition: "all .2s" }}>
                {r === "customer" ? (lang === "hi" ? "👤 ग्राहक" : "👤 Customer") : (lang === "hi" ? "🔧 मिस्त्री" : "🔧 Worker")}
              </button>
            ))}
          </div>

          <h2 style={{ fontSize: 24, fontWeight: 800, color: C.text, marginBottom: 6 }}>
            {lang === "hi" ? "लॉगिन करें" : "Login"}
          </h2>
          <p style={{ fontSize: 14, color: C.textMuted, marginBottom: 28 }}>
            {lang === "hi" ? "अपने अकाउंट में लॉगिन करें" : `Login to your ${role} account`}
          </p>

          {error && (
            <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: C.danger, marginBottom: 16 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 16 }}>
              <label style={S.label}>{lang === "hi" ? "मोबाइल नंबर" : "Mobile Number"}</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" type="tel"
                style={S.input} />
            </div>
            <div style={{ marginBottom: 24 }}>
              <label style={S.label}>{lang === "hi" ? "पासवर्ड" : "Password"}</label>
              <input value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" type="password"
                style={S.input} />
            </div>
            <button type="submit" disabled={loading}
              style={{ ...S.primaryBtn, width: "100%", padding: "13px 0", fontSize: 15, opacity: loading ? 0.7 : 1 }}>
              {loading ? (lang === "hi" ? "लॉगिन हो रहा है..." : "Logging in...") : (lang === "hi" ? "लॉगिन करें" : "Login")}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: C.textMuted }}>
            {lang === "hi" ? "अकाउंट नहीं है?" : "Don't have an account?"}{" "}
            <button onClick={() => navigate("/register")} style={{ background: "none", border: "none", color: C.primary, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>
              {lang === "hi" ? "रजिस्टर करें" : "Register"}
            </button>
          </div>
          </div>
        </div>
      </div>
    </>
  );
}

const S = {
  label:      { fontSize: 13, fontWeight: 600, color: "#7A7A7A", display: "block", marginBottom: 7, textTransform: "uppercase", letterSpacing: ".05em" },
  input:      { width: "100%", padding: "12px 14px", borderRadius: 8, border: "1.5px solid #E0DED8", fontSize: 15, fontFamily: "inherit", color: "#1A1A1A", outline: "none", boxSizing: "border-box" },
  primaryBtn: { padding: "10px 22px", borderRadius: 8, border: "none", background: "#2D7A4F", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  langBtn:    { display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1.5px solid #2D7A4F", background: "#E8F5EE", color: "#2D7A4F", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
};
