import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg:"#F7F6F2", white:"#FFFFFF", primary:"#2D7A4F", primaryLight:"#E8F5EE",
  text:"#1A1A1A", textMid:"#4A4A4A", textMuted:"#7A7A7A", border:"#E0DED8",
  danger:"#dc2626",
};

const TRADES_EN = ["Electrician","Plumber","Carpenter","Painter","AC Repair","Mason","Welder","Cooler/Fan"];
const TRADES_HI = ["इलेक्ट्रीशियन","प्लंबर","बढ़ई","पेंटर","AC रिपेयर","राज मिस्त्री","वेल्डर","कूलर/पंखा"];
const AREAS_EN  = ["Sardarpura","Ratanada","Shastri Nagar","Paota","Chopasni","Pal Road","Other"];
const AREAS_HI  = ["सरदारपुरा","रातानाडा","शास्त्री नगर","पाओटा","चोपासनी","पाल रोड","अन्य"];

export default function Register() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [role,     setRole]     = useState("customer");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");
  const [form,     setForm]     = useState({
    name:"", phone:"", password:"", confirmPassword:"",
    area:"", trade:"", experience:"",
  });

  const update = (patch) => setForm(f => ({ ...f, ...patch }));
  const TRADES = lang === "hi" ? TRADES_HI : TRADES_EN;
  const AREAS  = lang === "hi" ? AREAS_HI  : AREAS_EN;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.phone || !form.password) {
      setError(lang === "hi" ? "सभी * फील्ड भरें" : "Please fill all required fields");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError(lang === "hi" ? "पासवर्ड मेल नहीं खाता" : "Passwords do not match");
      return;
    }
    if (role === "worker" && !form.trade) {
      setError(lang === "hi" ? "काम चुनें" : "Please select your trade");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");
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
          .reg-box { background: ${C.white}; border: 1px solid ${C.border}; border-radius: 16px; padding: 36px 40px; width: 100%; max-width: 480px; }
          .reg-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
          @media (max-width: 480px) {
            .reg-box { padding: 32px 24px; }
            .reg-grid { grid-template-columns: 1fr; gap: 12px; }
          }
        `}
      </style>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif" }}>



        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
          <div className="reg-box">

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
            {lang === "hi" ? "अकाउंट बनाएं" : "Create Account"}
          </h2>
          <p style={{ fontSize: 14, color: C.textMuted, marginBottom: 28 }}>
            {role === "worker"
              ? (lang === "hi" ? "मिस्त्री के रूप में रजिस्टर करें" : "Register as a worker on MistriJi")
              : (lang === "hi" ? "ग्राहक के रूप में रजिस्टर करें" : "Register as a customer on MistriJi")}
          </p>

          {error && (
            <div style={{ background: "#fee2e2", border: "1px solid #fca5a5", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: C.danger, marginBottom: 16 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Common fields */}
            <div className="reg-grid">
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={S.label}>{lang === "hi" ? "पूरा नाम *" : "Full Name *"}</label>
                <input value={form.name} onChange={e => update({ name: e.target.value })}
                  placeholder={lang === "hi" ? "आपका पूरा नाम" : "Your full name"} style={S.input} />
              </div>
              <div>
                <label style={S.label}>{lang === "hi" ? "मोबाइल नंबर *" : "Mobile Number *"}</label>
                <input value={form.phone} onChange={e => update({ phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX" type="tel" style={S.input} />
              </div>
              <div>
                <label style={S.label}>{lang === "hi" ? "क्षेत्र" : "Area"}</label>
                <select value={form.area} onChange={e => update({ area: e.target.value })} style={S.select}>
                  <option value="">{lang === "hi" ? "चुनें" : "Select"}</option>
                  {AREAS.map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label style={S.label}>{lang === "hi" ? "पासवर्ड *" : "Password *"}</label>
                <input value={form.password} onChange={e => update({ password: e.target.value })}
                  placeholder="••••••••" type="password" style={S.input} />
              </div>
              <div>
                <label style={S.label}>{lang === "hi" ? "पासवर्ड दोबारा *" : "Confirm Password *"}</label>
                <input value={form.confirmPassword} onChange={e => update({ confirmPassword: e.target.value })}
                  placeholder="••••••••" type="password" style={S.input} />
              </div>
            </div>

            {/* Worker-only fields */}
            {role === "worker" && (
              <div style={{ background: C.primaryLight, border: `1px solid ${C.primary}30`, borderRadius: 12, padding: "16px 18px", marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.primary, marginBottom: 14 }}>
                  {lang === "hi" ? "मिस्त्री की जानकारी" : "Worker Details"}
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label style={S.label}>{lang === "hi" ? "काम का प्रकार *" : "Your Trade *"}</label>
                  <select value={form.trade} onChange={e => update({ trade: e.target.value })} style={S.select}>
                    <option value="">{lang === "hi" ? "काम चुनें" : "Select trade"}</option>
                    {TRADES.map(tr => <option key={tr}>{tr}</option>)}
                  </select>
                </div>
                <div>
                  <label style={S.label}>{lang === "hi" ? "अनुभव (वर्षों में)" : "Experience (years)"}</label>
                  <input value={form.experience} onChange={e => update({ experience: e.target.value })}
                    placeholder={lang === "hi" ? "जैसे — 5" : "e.g. 5"} type="number" min="0" max="50" style={S.input} />
                </div>
              </div>
            )}

            <button type="submit" disabled={loading}
              style={{ ...S.primaryBtn, width: "100%", padding: "13px 0", fontSize: 15, opacity: loading ? 0.7 : 1 }}>
              {loading
                ? (lang === "hi" ? "रजिस्टर हो रहा है..." : "Registering...")
                : (lang === "hi" ? "अकाउंट बनाएं" : "Create Account")}
            </button>
          </form>

          <div style={{ textAlign: "center", marginTop: 20, fontSize: 14, color: C.textMuted }}>
            {lang === "hi" ? "पहले से अकाउंट है?" : "Already have an account?"}{" "}
            <button onClick={() => navigate("/login")} style={{ background: "none", border: "none", color: C.primary, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", fontSize: 14 }}>
              {lang === "hi" ? "लॉगिन करें" : "Login"}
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
  input:      { width: "100%", padding: "11px 14px", borderRadius: 8, border: "1.5px solid #E0DED8", fontSize: 14, fontFamily: "inherit", color: "#1A1A1A", outline: "none", boxSizing: "border-box" },
  select:     { width: "100%", padding: "11px 14px", borderRadius: 8, border: "1.5px solid #E0DED8", fontSize: 14, fontFamily: "inherit", color: "#1A1A1A", background: "#fff", cursor: "pointer" },
  primaryBtn: { padding: "10px 22px", borderRadius: 8, border: "none", background: "#2D7A4F", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  langBtn:    { display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1.5px solid #2D7A4F", background: "#E8F5EE", color: "#2D7A4F", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
};
