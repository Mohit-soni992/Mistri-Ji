import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg: "#F7F6F2", white: "#FFFFFF", primary: "#2D7A4F",
  primaryLight: "#E8F5EE", text: "#1A1A1A", textMid: "#4A4A4A",
  textMuted: "#7A7A7A", border: "#E0DED8", danger: "#dc2626"
};

const S = {
  navBtn:      { padding: "8px 16px", borderRadius: 8, border: "1px solid #E0DED8", background: "transparent", color: "#4A4A4A", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600, transition: "background .15s" },
  primaryBtn:  { padding: "8px 20px", borderRadius: 8, border: "none", background: "#2D7A4F", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit", transition: "opacity .2s" },
  langBtn:     { display: "flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 8, border: "1.5px solid #2D7A4F", background: "#E8F5EE", color: "#2D7A4F", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "background .2s" },
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const token = localStorage.getItem("mistriji_token");
  const user = JSON.parse(localStorage.getItem("mistriji_user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("mistriji_token");
    localStorage.removeItem("mistriji_user");
    setMenuOpen(false);
    navigate("/login");
  };

  const navTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  const renderLinks = (isMobile) => {
    const isAuth = location.pathname === "/login" || location.pathname === "/register";
    
    // Slight style tweaks for mobile drawer links (bigger active area)
    const MBtnStyle = isMobile ? { width: "100%", justifyContent: "flex-start", padding: "14px 16px", fontSize: 16 } : {};
    const MPrimary = isMobile ? { ...S.primaryBtn, width: "100%", padding: "14px 16px", fontSize: 16 } : S.primaryBtn;
    const MLang = isMobile ? { width: "100%", justifyContent: "flex-start", padding: "14px 16px" } : {};

    return (
      <>
        {location.pathname !== "/" && (
          <button onClick={() => navTo("/")} style={{...S.navBtn, ...MBtnStyle}}>{lang === "hi" ? "होम" : "Home"}</button>
        )}

        {!isAuth && (
          <>
            <button onClick={() => navTo("/workers")} style={{...S.navBtn, ...MBtnStyle}}>{t("nav_find")}</button>

            {token ? (
              <>
                <button onClick={() => navTo(user?.role === "worker" ? "/worker-dashboard" : "/dashboard")} style={{ ...S.navBtn, color: C.primary, borderColor: C.primaryLight, background: C.primaryLight, ...MBtnStyle }}>
                  {user?.role === "worker" ? t("nav_worker") : t("nav_bookings")}
                </button>
                <button onClick={handleLogout} style={{...S.navBtn, color: C.danger, borderColor: "#fecaca", ...MBtnStyle}}>{lang === "hi" ? "लॉगआउट" : "Logout"}</button>
              </>
            ) : (
              <button onClick={() => navTo("/login")} style={{...S.navBtn, ...MBtnStyle}}>{lang === "hi" ? "लॉगिन करें" : "Login"}</button>
            )}

            <button onClick={() => { toggle(); if (isMobile) setMenuOpen(false); }} style={{...S.langBtn, ...MLang}} title={lang === "en" ? "हिंदी में बदलें" : "Switch to English"}>
              <span style={{ fontSize: 18 }}>{lang === "en" ? "🇮🇳" : "🇬🇧"}</span>
              <span>{lang === "en" ? "हिंदी" : "English"}</span>
            </button>

            <button onClick={() => navTo("/booking")} style={MPrimary}>{t("nav_book")}</button>
          </>
        )}
        
        {isAuth && (
          <button onClick={() => { toggle(); if (isMobile) setMenuOpen(false); }} style={{...S.langBtn, ...MLang}} title={lang === "en" ? "हिंदी में बदलें" : "Switch to English"}>
            <span style={{ fontSize: 18 }}>{lang === "en" ? "🇮🇳" : "🇬🇧"}</span>
            <span>{lang === "en" ? "हिंदी" : "English"}</span>
          </button>
        )}
      </>
    );
  };

  return (
    <>
      <style>
        {`
          .mj-nav-container { padding: 0 40px; }
          .mj-desktop-menu { display: flex; gap: 10px; align-items: center; }
          .mj-mobile-menu-btn { display: none; }
          
          .mj-drawer { position: fixed; top: 0; right: 0; bottom: 0; width: 300px; max-width: 85vw; background: ${C.white}; box-shadow: -8px 0 30px rgba(0,0,0,0.12); z-index: 10001; transform: translateX(100%); transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); display: flex; flex-direction: column; }
          .mj-drawer.open { transform: translateX(0); }
          .mj-drawer-header { padding: 24px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid ${C.border}; }
          .mj-drawer-content { padding: 24px; display: flex; flex-direction: column; gap: 12px; overflow-y: auto; }
          
          .mj-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.4); opacity: 0; pointer-events: none; transition: opacity 0.3s ease; z-index: 10000; backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px); }
          .mj-backdrop.open { opacity: 1; pointer-events: auto; }

          /* Tablet */
          @media (max-width: 1024px) {
            .mj-nav-container { padding: 0 32px; }
          }

          /* Mobile */
          @media (max-width: 860px) {
            .mj-nav-container { padding: 0 20px; }
            .mj-desktop-menu { display: none !important; }
            .mj-mobile-menu-btn { display: flex !important; align-items: center; justify-content: center; width: 44px; height: 44px; background: transparent; border: none; font-size: 26px; color: ${C.primary}; cursor: pointer; border-radius: 8px; transition: background 0.2s; }
            .mj-mobile-menu-btn:active { background: ${C.primaryLight}; }
          }
        `}
      </style>

      {/* Backdrop */}
      <div className={`mj-backdrop ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />

      {/* Mobile Drawer */}
      <aside className={`mj-drawer ${menuOpen ? 'open' : ''}`}>
        <div className="mj-drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, background: C.primary, borderRadius: 8, display: "flex", alignItems: "center", justifyItems: "center", fontSize: 16 }}>🔧</div>
            <span style={{ fontSize: 20, fontWeight: 800, color: C.primary }}>{t("nav_brand")}</span>
          </div>
          <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", fontSize: 28, padding: 4, cursor: "pointer", color: C.textMid, lineHeight: 1 }}>×</button>
        </div>
        <div className="mj-drawer-content">
          {renderLinks(true)}
        </div>
      </aside>

      {/* Main Nav */}
      <nav className="mj-nav-container" style={{ background: C.white, borderBottom: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, position: "sticky", top: 0, zIndex: 999, boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.06)" : "none", transition: "box-shadow .2s" }}>
        
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navTo("/")}>
          <div style={{ width: 36, height: 36, background: C.primary, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔧</div>
          <span style={{ fontSize: 22, fontWeight: 800, color: C.primary }}>{t("nav_brand")}</span>
        </div>
        
        {/* Desktop Links */}
        <div className="mj-desktop-menu">
          {renderLinks(false)}
        </div>

        {/* Mobile Hamburger */}
        <button className="mj-mobile-menu-btn" onClick={() => setMenuOpen(true)}>
          ☰
        </button>
      </nav>
    </>
  );
}
