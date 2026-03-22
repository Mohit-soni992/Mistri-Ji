import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg:"#F7F6F2", white:"#FFFFFF", primary:"#2D7A4F", primaryLight:"#E8F5EE",
  text:"#1A1A1A", textMid:"#4A4A4A", textMuted:"#7A7A7A", border:"#E0DED8",
  success:"#16a34a", warning:"#d97706", danger:"#dc2626",
};

const BOOKINGS = [
  { id:"MJ-A3F9K2", service:"Electrician", serviceHi:"इलेक्ट्रीशियन", worker:"Ramesh Sharma", workerInit:"RS", date:"2025-03-20", time:"10:00 AM", area:"Sardarpura",    status:"ongoing",   price:250 },
  { id:"MJ-B7X1Q9", service:"AC Repair",   serviceHi:"AC रिपेयर",     worker:"Salim Ahmed",   workerInit:"SA", date:"2025-03-22", time:"2:00 PM",  area:"Chopasni",     status:"upcoming",  price:450 },
  { id:"MJ-C2K8R4", service:"Plumber",     serviceHi:"प्लंबर",        worker:"Deepak Kumawat",workerInit:"DK", date:"2025-03-15", time:"11:00 AM", area:"Ratanada",     status:"completed", price:200, rating:5 },
  { id:"MJ-D5P3W7", service:"Painter",     serviceHi:"पेंटर",         worker:"Anwar Khan",    workerInit:"AK", date:"2025-03-10", time:"9:00 AM",  area:"Paota",        status:"completed", price:3200,rating:4 },
  { id:"MJ-E9N6T1", service:"Carpenter",   serviceHi:"बढ़ई",           worker:"Mohan Lal",     workerInit:"ML", date:"2025-03-05", time:"3:00 PM",  area:"Shastri Nagar",status:"cancelled", price:350 },
];

const STATUS_EN = { ongoing:{label:"Ongoing"},   upcoming:{label:"Upcoming"},  completed:{label:"Completed"}, cancelled:{label:"Cancelled"} };
const STATUS_HI = { ongoing:{label:"चल रहा है"}, upcoming:{label:"आने वाला"}, completed:{label:"पूरा हुआ"}, cancelled:{label:"रद्द"}       };
const STATUS_COLOR = { ongoing:{color:C.primary,bg:C.primaryLight}, upcoming:{color:C.warning,bg:"#fef3c7"}, completed:{color:C.success,bg:"#dcfce7"}, cancelled:{color:C.danger,bg:"#fee2e2"} };

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [tab,    setTab]    = useState("overview");
  const [rating, setRating] = useState({});

  const STATUS = lang === "hi" ? STATUS_HI : STATUS_EN;

  const NAV = [
    { id:"overview", label:t("dash_overview")  },
    { id:"bookings", label:t("dash_bookings")  },
    { id:"track",    label:t("dash_track_tab") },
    { id:"profile",  label:t("dash_profile")   },
  ];

  const ongoing   = BOOKINGS.filter(b => b.status === "ongoing");
  const upcoming  = BOOKINGS.filter(b => b.status === "upcoming");
  const completed = BOOKINGS.filter(b => b.status === "completed");

  const BookingCard = ({ b }) => {
    const sc = STATUS_COLOR[b.status];
    const sl = STATUS[b.status];
    return (
      <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:18, marginBottom:12 }}>
        <div className="b-card-flex" style={{ display:"flex", alignItems:"flex-start", gap:14 }}>
          <div style={{ width:44, height:44, borderRadius:11, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:800, flexShrink:0 }}>{b.workerInit}</div>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:3, flexWrap:"wrap" }}>
              <span style={{ fontSize:15, fontWeight:700, color:C.text }}>{lang==="hi"?b.serviceHi:b.service}</span>
              <span style={{ fontSize:11, fontWeight:700, color:sc.color, background:sc.bg, padding:"2px 10px", borderRadius:100 }}>{sl.label}</span>
            </div>
            <div style={{ fontSize:13, color:C.textMuted, marginBottom:4 }}>{b.worker} · {b.area}</div>
            <div style={{ fontSize:12, color:C.textMuted }}>📅 {new Date(b.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"})} · ⏰ {b.time} · <span style={{ fontFamily:"monospace", color:C.primary, fontSize:11 }}>{b.id}</span></div>
          </div>
          <div className="b-card-price" style={{ fontSize:18, fontWeight:700, color:C.text }}>₹{b.price}</div>
        </div>
        {b.status === "completed" && (
          <div style={{ marginTop:12, paddingTop:12, borderTop:`1px solid ${C.border}` }}>
            {b.rating ? (
              <div style={{ fontSize:13, color:C.textMuted }}>{lang==="hi"?"आपकी रेटिंग:":"Your rating:"} <span style={{ color:"#f59e0b" }}>{"★".repeat(b.rating)}{"☆".repeat(5-b.rating)}</span></div>
            ) : (
              <div>
                <div style={{ fontSize:13, color:C.textMuted, marginBottom:6 }}>{lang==="hi"?"इस काम को रेट करें:":"Rate this job:"}</div>
                <div style={{ display:"flex", gap:4 }}>
                  {[1,2,3,4,5].map(n=>(
                    <span key={n} onClick={()=>setRating(r=>({...r,[b.id]:n}))} style={{ fontSize:24, cursor:"pointer", color:(rating[b.id]||0)>=n?"#f59e0b":C.border }}>★</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {(b.status==="ongoing"||b.status==="upcoming") && (
          <div style={{ display:"flex", gap:8, marginTop:12, paddingTop:12, borderTop:`1px solid ${C.border}` }}>
            <button style={{ ...Sb.outlineBtn, fontSize:13 }}>{t("dash_chat")}</button>
            {b.status==="upcoming" && <button style={{ ...Sb.outlineBtn, fontSize:13, color:C.danger, borderColor:"#fca5a5" }}>{lang==="hi"?"रद्द करें":"Cancel"}</button>}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <style>
        {`
          .d-layout { display: flex; min-height: 100vh; }
          .d-sidebar { width: 220px; background: ${C.white}; border-right: 1px solid ${C.border}; position: fixed; top: 64px; left: 0; bottom: 0; z-index: 50; display: flex; flex-direction: column; }
          .d-main { margin-left: 220px; flex: 1; min-height: 100vh; }
          .d-header { background: ${C.white}; border-bottom: 1px solid ${C.border}; padding: 18px 32px; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 64px; z-index: 10; }
          
          .d-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 24px; }
          .d-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px; }
          
          @media (max-width: 1024px) {
            .d-grid-4 { grid-template-columns: repeat(2, 1fr); }
            .d-grid-3 { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 768px) {
            .d-layout { flex-direction: column; }
            .d-sidebar { position: static; width: 100%; height: auto; border-right: none; border-bottom: 1px solid ${C.border}; display: block; }
            .d-sidebar-head { display: none; }
            .d-sidebar-nav { display: flex !important; overflow-x: auto; flex-direction: row !important; padding: 12px 16px !important; gap: 8px; }
            .d-sidebar-nav::-webkit-scrollbar { display: none; }
            .d-sidebar-nav button { white-space: nowrap; flex-shrink: 0; margin-bottom: 0 !important; }
            .d-sidebar-bottom { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px !important; border-top: none !important; border-bottom: 1px solid ${C.border}; background: ${C.bg}; }
            .d-sidebar-bottom > button { width: auto !important; margin-bottom: 0 !important; }
            .d-sidebar-bottom-info { display: flex; align-items: center; gap: 12px; }
            .d-sidebar-bottom-info > div.text-info { display: none; }
            
            .d-main { margin-left: 0; }
            .d-header { padding: 16px 20px; position: static; }
            .d-content { padding: 20px !important; }
          }
          @media (max-width: 480px) {
            .b-card-flex { flex-direction: column; align-items: flex-start !important; }
            .b-card-price { margin-top: 8px; font-size: 16px !important; }
            .d-grid-4 { grid-template-columns: 1fr 1fr; }
          }
        `}
      </style>
      <div className="d-layout" style={{ background:C.bg, fontFamily:"'Segoe UI', Arial, sans-serif", color:C.text }}>

        {/* SIDEBAR */}
        <aside className="d-sidebar">
          <div className="d-sidebar-head" style={{ padding:"20px", borderBottom:`1px solid ${C.border}` }}>
            <button onClick={()=>navigate("/")} style={{ background:"none", border:"none", cursor:"pointer", fontFamily:"inherit" }}>
              <span style={{ fontSize:20, fontWeight:700, color:C.primary }}>🔧 {t("nav_brand")}</span>
            </button>
            <div style={{ fontSize:12, color:C.textMuted, marginTop:2 }}>{lang==="hi"?"ग्राहक डैशबोर्ड":"Customer Dashboard"}</div>
          </div>
          <nav className="d-sidebar-nav" style={{ flex:1, padding:"16px 12px" }}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{ display:"block", width:"100%", textAlign:"left", padding:"11px 14px", borderRadius:8, border:"none", background:tab===n.id?C.primaryLight:"transparent", color:tab===n.id?C.primary:C.textMid, fontSize:14, fontWeight:tab===n.id?700:400, cursor:"pointer", fontFamily:"inherit", marginBottom:4 }}>
                {n.label}
              </button>
            ))}
          </nav>
          {/* Lang toggle in sidebar too */}
          <div className="d-sidebar-bottom" style={{ padding:"12px 16px", borderTop:`1px solid ${C.border}` }}>
            <button onClick={toggle} style={{ ...Sb.langBtn, width:"100%", justifyContent:"center", marginBottom:10 }}>
              <span>{lang==="en"?"🇮🇳":"🇬🇧"}</span>
              <span>{lang==="en"?"हिंदी में":"English"}</span>
            </button>
            <div className="d-sidebar-bottom-info">
              <div className="text-info">
                <div style={{ fontSize:14, fontWeight:600, color:C.text }}>Mohit Soni</div>
                <div style={{ fontSize:12, color:C.textMuted }}>{lang==="hi"?"ग्राहक · जोधपुर":"Customer · Jodhpur"}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="d-main">
          <div className="d-header">
            <h1 style={{ fontSize:22, fontWeight:800, color:C.text }}>{NAV.find(n=>n.id===tab)?.label}</h1>
            <button onClick={()=>navigate("/booking")} style={{ ...Sb.primaryBtn, padding:"9px 20px" }}>{t("dash_new")}</button>
          </div>

          <div className="d-content" style={{ padding:"28px 32px" }}>

            {/* OVERVIEW */}
            {tab==="overview" && (
              <div>
                <div className="d-grid-4">
                  {[[BOOKINGS.length,t("dash_total")],[completed.length,t("dash_completed")],[ongoing.length,t("dash_ongoing")],[upcoming.length,t("dash_upcoming")]].map(([n,l])=>(
                    <div key={l} style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:"18px 20px" }}>
                      <div style={{ fontSize:32, fontWeight:800, color:C.primary, marginBottom:4 }}>{n}</div>
                      <div style={{ fontSize:13, color:C.textMuted }}>{l}</div>
                    </div>
                  ))}
                </div>
                {ongoing[0] && (
                  <div style={{ background:C.white, border:`1.5px solid ${C.primary}`, borderRadius:12, padding:20, marginBottom:20 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:C.primary, textTransform:"uppercase", letterSpacing:".05em", marginBottom:14 }}>{t("dash_active")}</div>
                    <div className="b-card-flex" style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
                      <div style={{ width:48, height:48, borderRadius:12, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:800 }}>{ongoing[0].workerInit}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:16, fontWeight:700, color:C.text }}>{ongoing[0].worker}</div>
                        <div style={{ fontSize:13, color:C.textMuted }}>{lang==="hi"?ongoing[0].serviceHi:ongoing[0].service} · {ongoing[0].area}</div>
                      </div>
                      <span style={{ fontSize:12, fontWeight:700, color:C.primary, background:C.primaryLight, padding:"4px 12px", borderRadius:100 }}>{STATUS[ongoing[0].status].label}</span>
                    </div>
                    <div style={{ display:"flex", gap:10 }}>
                      <button onClick={()=>setTab("track")} style={{ ...Sb.primaryBtn, flex:1 }}>{t("dash_track")}</button>
                      <button style={Sb.outlineBtn}>{t("dash_chat")}</button>
                    </div>
                  </div>
                )}
                {upcoming.length>0 && (
                  <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20, marginBottom:20 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:C.textMuted, textTransform:"uppercase", letterSpacing:".05em", marginBottom:14 }}>{t("dash_upcoming")}</div>
                    {upcoming.map(b=>(
                      <div className="b-card-flex" key={b.id} style={{ display:"flex", alignItems:"center", gap:14, padding:"12px 0", borderBottom:`1px solid ${C.border}` }}>
                        <div style={{ width:40, height:40, borderRadius:10, background:"#fef3c7", color:C.warning, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800 }}>{b.workerInit}</div>
                        <div style={{ flex:1 }}>
                          <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{lang==="hi"?b.serviceHi:b.service} — {b.worker}</div>
                          <div style={{ fontSize:12, color:C.textMuted }}>{new Date(b.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{weekday:"short",day:"numeric",month:"short"})} · {b.time}</div>
                        </div>
                        <div className="b-card-price" style={{ fontSize:15, fontWeight:700, color:C.text }}>₹{b.price}</div>
                      </div>
                    ))}
                  </div>
                )}
                <button onClick={()=>navigate("/booking")} style={{ ...Sb.primaryBtn, width:"100%", padding:14, fontSize:15 }}>{t("dash_new")}</button>
              </div>
            )}

            {/* BOOKINGS */}
            {tab==="bookings" && (
              <div>
                <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
                  {["all","ongoing","upcoming","completed","cancelled"].map(f=>{
                    const labels = { all:lang==="hi"?"सभी":"All", ongoing:STATUS[f]?.label||f, upcoming:STATUS[f]?.label||f, completed:STATUS[f]?.label||f, cancelled:STATUS[f]?.label||f };
                    return (
                      <button key={f} onClick={()=>setTab(f==="all"?"bookings_all":f)} style={{ padding:"6px 16px", borderRadius:100, border:`1.5px solid ${tab===f||tab==="bookings_all"&&f==="all"?C.primary:C.border}`, background:tab===f||tab==="bookings_all"&&f==="all"?C.primaryLight:C.white, color:tab===f||tab==="bookings_all"&&f==="all"?C.primary:C.textMid, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
                        {f==="all"?(lang==="hi"?"सभी":"All"):STATUS[f]?.label}
                      </button>
                    );
                  })}
                </div>
                {BOOKINGS.map(b=><BookingCard key={b.id} b={b}/>)}
              </div>
            )}

            {/* TRACK */}
            {tab==="track" && (
              <div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20, marginBottom:16 }}>
                  <div className="b-card-flex" style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
                    <div style={{ width:52, height:52, borderRadius:13, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:800 }}>RS</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:17, fontWeight:700, color:C.text }}>Ramesh Sharma</div>
                      <div style={{ fontSize:13, color:C.textMuted }}>Electrician · ⭐ 4.9</div>
                    </div>
                    <span style={{ fontSize:13, fontWeight:700, color:C.primary, background:C.primaryLight, padding:"6px 14px", borderRadius:100, whiteSpace:"nowrap" }}>🟢 {lang==="hi"?"रास्ते में":"On the Way"}</span>
                  </div>
                  <div style={{ background:C.bg, borderRadius:10, padding:"12px 16px", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
                    <div>
                      <div style={{ fontSize:12, color:C.textMuted }}>{lang==="hi"?"अनुमानित आगमन":"Estimated Arrival"}</div>
                      <div style={{ fontSize:22, fontWeight:800, color:C.primary }}>~15 {lang==="hi"?"मिनट":"min"}</div>
                    </div>
                    <button style={Sb.outlineBtn}>📞 {lang==="hi"?"कॉल करें":"Call"}</button>
                  </div>
                </div>
                <div style={{ background:"#e8f0e8", borderRadius:12, height:240, display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:8, marginBottom:16 }}>
                  <div style={{ fontSize:40 }}>🗺️</div>
                  <div style={{ fontSize:14, color:C.textMuted, textAlign:"center" }}>{lang==="hi"?"लाइव मैप यहाँ दिखेगा":"Live map will show here"}<br /><span style={{ fontSize:12 }}>(Google Maps {lang==="hi"?"जल्द आएगा":"coming soon"})</span></div>
                </div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:C.textMuted, textTransform:"uppercase", letterSpacing:".05em", marginBottom:16 }}>{lang==="hi"?"स्थिति":"Status Timeline"}</div>
                  {[
                    [lang==="hi"?"बुकिंग कन्फर्म":"Booking Confirmed","9:45 AM",true],
                    [lang==="hi"?"मिस्त्री असाइन":"Mistri Assigned","9:52 AM",true],
                    [lang==="hi"?"रास्ते में":"On the Way","10:05 AM",true],
                    [lang==="hi"?"अनुमानित आगमन":"Est. Arrival","10:20 AM",false],
                    [lang==="hi"?"काम पूरा":"Work Complete","—",false],
                  ].map(([l,time,done],i,arr)=>(
                    <div key={l} style={{ display:"flex", gap:12, marginBottom:i<arr.length-1?4:0 }}>
                      <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                        <div style={{ width:22, height:22, borderRadius:"50%", background:done?C.primary:C.border, color:done?"#fff":C.textMuted, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, flexShrink:0 }}>{done?"✓":""}</div>
                        {i<arr.length-1 && <div style={{ width:2, height:24, background:done?C.primaryLight:C.border }}/>}
                      </div>
                      <div style={{ paddingTop:2, paddingBottom:i<arr.length-1?16:0 }}>
                        <div style={{ fontSize:14, fontWeight:done?600:400, color:done?C.text:C.textMuted }}>{l}</div>
                        <div style={{ fontSize:12, color:done?C.primary:C.border, marginTop:2 }}>{time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE */}
            {tab==="profile" && (
              <div style={{ maxWidth:480 }}>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20, marginBottom:20, display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:60, height:60, borderRadius:14, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:800 }}>MS</div>
                  <div>
                    <div style={{ fontSize:18, fontWeight:700, color:C.text }}>Mohit Soni</div>
                    <div style={{ fontSize:13, color:C.textMuted }}>{lang==="hi"?"ग्राहक · जोधपुर":"Customer · Jodhpur"}</div>
                  </div>
                </div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                  {[
                    [lang==="hi"?"पूरा नाम":"Full Name","Mohit Soni"],
                    [lang==="hi"?"मोबाइल":"Mobile","+91 98765 43210"],
                    [lang==="hi"?"ईमेल":"Email","mohit@example.com"],
                  ].map(([l,v])=>(
                    <div key={l} style={{ marginBottom:16 }}>
                      <label style={{ fontSize:12, fontWeight:700, color:C.textMuted, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:".05em" }}>{l}</label>
                      <input defaultValue={v} style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:14, fontFamily:"inherit", color:C.text, boxSizing:"border-box" }}/>
                    </div>
                  ))}
                  <button style={{ ...Sb.primaryBtn, padding:"11px 28px" }}>{t("dash_save")}</button>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </>
  );
}

const Sb = {
  primaryBtn:{ padding:"10px 20px", borderRadius:8, border:"none", background:"#2D7A4F", color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" },
  outlineBtn:{ padding:"10px 16px", borderRadius:8, border:"1.5px solid #E0DED8", background:"#fff", color:"#4A4A4A", fontSize:14, cursor:"pointer", fontFamily:"inherit" },
  langBtn:   { display:"flex", alignItems:"center", gap:6, padding:"7px 14px", borderRadius:8, border:"1.5px solid #2D7A4F", background:"#E8F5EE", color:"#2D7A4F", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" },
};
