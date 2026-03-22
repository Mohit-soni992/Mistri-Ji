import { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg: "#F7F6F2", white: "#FFFFFF", primary: "#2D7A4F",
  primaryLight: "#E8F5EE", text: "#1A1A1A", textMid: "#4A4A4A",
  textMuted: "#7A7A7A", border: "#E0DED8",
};

export default function HomePage() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleSearch = () => navigate(`/workers${search.trim() ? `?q=${search}` : ""}`);

  const SERVICES = [
    { icon:"⚡", name:t("svc1"), hindi:t("svc1_h"), desc:t("svc1_d"), key:"Electrician" },
    { icon:"🔧", name:t("svc2"), hindi:t("svc2_h"), desc:t("svc2_d"), key:"Plumber"     },
    { icon:"🪚", name:t("svc3"), hindi:t("svc3_h"), desc:t("svc3_d"), key:"Carpenter"   },
    { icon:"🎨", name:t("svc4"), hindi:t("svc4_h"), desc:t("svc4_d"), key:"Painter"     },
    { icon:"❄️", name:t("svc5"), hindi:t("svc5_h"), desc:t("svc5_d"), key:"AC Repair"   },
    { icon:"🧱", name:t("svc6"), hindi:t("svc6_h"), desc:t("svc6_d"), key:"Mason"       },
    { icon:"🔩", name:t("svc7"), hindi:t("svc7_h"), desc:t("svc7_d"), key:"Welder"      },
    { icon:"🌀", name:t("svc8"), hindi:t("svc8_h"), desc:t("svc8_d"), key:"Cooler/Fan"  },
  ];

  const STATS = [
    { num:t("stat1_num"), label:t("stat1_label") },
    { num:t("stat2_num"), label:t("stat2_label") },
    { num:t("stat3_num"), label:t("stat3_label") },
    { num:t("stat4_num"), label:t("stat4_label") },
  ];

  const HOW = [
    { num:"1", title:t("hiw1_title"), desc:t("hiw1_desc") },
    { num:"2", title:t("hiw2_title"), desc:t("hiw2_desc") },
    { num:"3", title:t("hiw3_title"), desc:t("hiw3_desc") },
  ];

  const TRUST = [
    { icon:"✅", title:t("trust1_title"), desc:t("trust1_desc") },
    { icon:"⭐", title:t("trust2_title"), desc:t("trust2_desc") },
    { icon:"💵", title:t("trust3_title"), desc:t("trust3_desc") },
    { icon:"🔒", title:t("trust4_title"), desc:t("trust4_desc") },
    { icon:"📞", title:t("trust5_title"), desc:t("trust5_desc") },
    { icon:"⚡", title:t("trust6_title"), desc:t("trust6_desc") },
  ];

  return (
    <>
      <style>
        {`
          .hp-section-pad { padding: 64px 40px; }
          .hp-hero-title { font-size: 40px; font-weight: 800; color: ${C.text}; line-height: 1.2; margin-bottom: 16px; }
          
          .hp-search-bar { display: flex; border: 2px solid ${C.primary}; border-radius: 12px; overflow: hidden; max-width: 500px; margin: 0 auto 28px; background: ${C.white}; }
          .hp-search-input { flex: 1; border: none; outline: none; padding: 14px 16px; font-size: 15px; background: transparent; color: ${C.text}; font-family: inherit; }
          .hp-search-btn { background: ${C.primary}; color: #fff; border: none; padding: 0 28px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: inherit; }
          
          .hp-stats-container { max-width: 900px; margin: 0 auto; display: grid; grid-template-columns: repeat(4, 1fr); padding: 24px 40px; }
          .hp-stats-item { text-align: center; border-right: 1px solid rgba(255,255,255,0.25); padding: 0 16px; }
          .hp-stats-item:last-child { border-right: none; }
          
          .hp-services-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
          
          .hp-how-grid { display: grid; grid-template-columns: 1fr 40px 1fr 40px 1fr; align-items: start; }
          .hp-how-arrow { text-align: center; padding-top: 20px; font-size: 24px; color: ${C.primary}; font-weight: 700; }
          
          .hp-trust-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
          
          .hp-cta-btns { display: flex; gap: 12px; justify-content: center; }

          @media (max-width: 900px) {
             .hp-services-grid { grid-template-columns: repeat(2, 1fr); }
             .hp-trust-grid { grid-template-columns: repeat(2, 1fr); }
             .hp-stats-container { padding: 24px 20px; }
          }

          @media (max-width: 768px) {
            .hp-section-pad { padding: 48px 24px; }
            .hp-hero-title { font-size: 32px; }
            
            .hp-search-bar { flex-direction: column; background: transparent; border: none; gap: 12px; }
            .hp-search-input { border: 2px solid ${C.primary}; border-radius: 12px; background: ${C.white}; }
            .hp-search-btn { border-radius: 12px; padding: 16px 28px; }
            
            .hp-stats-container { grid-template-columns: repeat(2, 1fr); gap: 24px 0; }
            .hp-stats-item:nth-child(2) { border-right: none; }
            
            .hp-how-grid { grid-template-columns: 1fr; gap: 16px; }
            .hp-how-arrow { transform: rotate(90deg); padding-top: 0; padding-bottom: 12px; }
          }

          @media (max-width: 480px) {
            .hp-services-grid { grid-template-columns: 1fr; }
            .hp-trust-grid { grid-template-columns: 1fr; }
            
            .hp-stats-container { grid-template-columns: 1fr; border-right: none; }
            .hp-stats-item { border-right: none !important; }
            
            .hp-cta-btns { flex-direction: column; }
          }
        `}
      </style>

      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", color: C.text }}>

        {/* HERO */}
        <div className="hp-section-pad" style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <div style={{ display: "inline-block", background: C.primaryLight, color: C.primary, fontSize: 13, fontWeight: 600, padding: "5px 16px", borderRadius: 100, marginBottom: 24, border: `1px solid ${C.primary}30` }}>
              🟢 {t("hero_badge")}
            </div>
            <h1 className="hp-hero-title">
              {t("hero_title1")}<br />
              <span style={{ color: C.primary }}>{t("hero_title2")}</span>
            </h1>
            <p style={{ fontSize: 17, color: C.textMid, lineHeight: 1.75, marginBottom: 36 }}>{t("hero_sub")}</p>

            <div className="hp-search-bar">
              <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSearch()}
                placeholder={t("hero_placeholder")} className="hp-search-input" />
              <button onClick={handleSearch} className="hp-search-btn">
                {t("hero_search")}
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
              {SERVICES.map(s => (
                <button key={s.key} onClick={() => navigate(`/workers?cat=${s.key}`)} style={S.tag}>
                  {s.icon} {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* STATS */}
        <div style={{ background: C.primary }}>
          <div className="hp-stats-container">
            {STATS.map((s, i) => (
              <div key={s.label} className="hp-stats-item">
                <div style={{ fontSize: 26, fontWeight: 800, color: "#fff" }}>{s.num}</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <div className="hp-section-pad">
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <h2 style={S.secTitle}>{t("services_title")}</h2>
            <p style={S.secSub}>{t("services_sub")}</p>
            <div className="hp-services-grid">
              {SERVICES.map(s => (
                <button key={s.key} onClick={() => navigate(`/workers?cat=${s.key}`)}
                  style={S.serviceCard}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.boxShadow = "0 4px 16px rgba(45,122,79,0.1)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}
                >
                  <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 2 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: C.primary, fontWeight: 600, marginBottom: 8 }}>{s.hindi}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.5 }}>{s.desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="hp-section-pad" style={{ background: C.white, borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <h2 style={S.secTitle}>{t("hiw_title")}</h2>
            <p style={S.secSub}>{t("hiw_sub")}</p>
            <div className="hp-how-grid">
              {HOW.map((h, i) => (
                <Fragment key={h.num}>
                  <div style={{ textAlign: "center", padding: "0 8px" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: C.primaryLight, border: `2px solid ${C.primary}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 22, fontWeight: 800, color: C.primary }}>{h.num}</div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: C.text, marginBottom: 8 }}>{h.title}</div>
                    <div style={{ fontSize: 14, color: C.textMuted, lineHeight: 1.7 }}>{h.desc}</div>
                  </div>
                  {i < 2 && <div className="hp-how-arrow">→</div>}
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* TRUST */}
        <div className="hp-section-pad">
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <h2 style={S.secTitle}>{t("trust_title")}</h2>
            <p style={S.secSub}>{t("trust_sub")}</p>
            <div className="hp-trust-grid">
              {TRUST.map(tr => (
                <div key={tr.title} style={S.trustCard}>
                  <div style={{ fontSize: 30, marginBottom: 10 }}>{tr.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: C.text, marginBottom: 6 }}>{tr.title}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.65 }}>{tr.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="hp-section-pad" style={{ background: C.primary, textAlign: "center" }}>
          <h2 style={{ fontSize: 30, fontWeight: 800, color: "#fff", marginBottom: 12 }}>{t("cta_title")}</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.85)", marginBottom: 32, lineHeight: 1.6 }}>{t("cta_sub")}</p>
          <div className="hp-cta-btns">
            <button onClick={() => navigate("/booking")} style={{ background: "#fff", color: C.primary, border: "none", padding: "14px 36px", borderRadius: 10, fontSize: 16, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>{t("cta_btn1")}</button>
            <button onClick={() => navigate("/workers")} style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.5)", padding: "14px 32px", borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>{t("cta_btn2")}</button>
          </div>
        </div>

        {/* FOOTER */}
        <footer style={{ background: C.white, borderTop: `1px solid ${C.border}`, padding: "20px 24px", display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: C.primary }}>🔧 {t("nav_brand")} {t("nav_city")}</span>
          <span style={{ fontSize: 13, color: C.textMuted }}>{t("footer_copy")}</span>
        </footer>
      </div>
    </>
  );
}

const S = {
  tag:         { padding: "6px 14px", borderRadius: 100, border: "1px solid #E0DED8", background: "#fff", color: "#4A4A4A", fontSize: 13, cursor: "pointer", fontFamily: "inherit" },
  secTitle:    { fontSize: 28, fontWeight: 800, color: "#1A1A1A", marginBottom: 8, textAlign: "center" },
  secSub:      { fontSize: 15, color: "#7A7A7A", textAlign: "center", marginBottom: 36, lineHeight: 1.6 },
  serviceCard: { background: "#fff", border: "1px solid #E0DED8", borderRadius: 12, padding: "24px 20px", cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "border-color .2s, box-shadow .2s" },
  trustCard:   { background: "#fff", border: "1px solid #E0DED8", borderRadius: 12, padding: "24px 20px", textAlign: "center" },
};
