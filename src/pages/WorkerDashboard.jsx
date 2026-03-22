import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg:"#F7F6F2", white:"#FFFFFF", primary:"#2D7A4F", primaryLight:"#E8F5EE",
  text:"#1A1A1A", textMid:"#4A4A4A", textMuted:"#7A7A7A", border:"#E0DED8",
  success:"#16a34a", warning:"#d97706", danger:"#dc2626",
};

const JOBS = [
  { id:"MJ-A3F9", customer:"Rohit Verma",   init:"RV", area:"Sardarpura",    service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-20", time:"10:00 AM", status:"ongoing",   price:250, distance:"2.1 km" },
  { id:"MJ-G8M2", customer:"Sunita Sharma",  init:"SS", area:"Ratanada",      service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-22", time:"2:00 PM",  status:"upcoming",  price:300, distance:"3.4 km" },
  { id:"MJ-H1K9", customer:"Deepak Gupta",   init:"DG", area:"Shastri Nagar", service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-23", time:"11:00 AM", status:"upcoming",  price:220, distance:"1.8 km" },
  { id:"MJ-C2K8", customer:"Priya Mathur",   init:"PM", area:"Paota",         service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-15", time:"9:00 AM",  status:"completed", price:280, distance:"4.2 km" },
  { id:"MJ-D5P3", customer:"Vikram Singh",   init:"VS", area:"Chopasni",      service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-12", time:"3:00 PM",  status:"completed", price:450, distance:"2.9 km" },
  { id:"MJ-E9N6", customer:"Anjali Rathore", init:"AR", area:"Pal Road",      service:"Electrician", serviceHi:"इलेक्ट्रीशियन", date:"2025-03-08", time:"10:00 AM", status:"completed", price:320, distance:"5.1 km" },
];

const WEEK = [
  {day:"Mon",dayHi:"सोम",amt:280},{day:"Tue",dayHi:"मंगल",amt:450},{day:"Wed",dayHi:"बुध",amt:0},
  {day:"Thu",dayHi:"गुरु",amt:320},{day:"Fri",dayHi:"शुक्र",amt:580},{day:"Sat",dayHi:"शनि",amt:720},{day:"Sun",dayHi:"रवि",amt:250},
];

const STATUS_EN = { ongoing:{label:"Ongoing"},   upcoming:{label:"Upcoming"},  completed:{label:"Completed"} };
const STATUS_HI = { ongoing:{label:"चल रहा"},    upcoming:{label:"आने वाला"}, completed:{label:"पूरा हुआ"} };
const STATUS_COLOR = { ongoing:{color:C.primary,bg:C.primaryLight}, upcoming:{color:C.warning,bg:"#fef3c7"}, completed:{color:C.success,bg:"#dcfce7"} };

export default function WorkerDashboard() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [tab,   setTab]   = useState("overview");
  const [avail, setAvail] = useState(true);
  const [reqs,  setReqs]  = useState([
    { id:1, customer:"Meena Joshi",  init:"MJ", area:"Sardarpura", time:lang==="hi"?"कल 11 AM":"Tomorrow 11 AM", price:280, distance:"1.2 km" },
    { id:2, customer:"Tarun Khatri", init:"TK", area:"Pal Road",   time:lang==="hi"?"23 मार्च, 2 PM":"Mar 23, 2 PM", price:350, distance:"3.8 km" },
    { id:3, customer:"Sonia Pareek", init:"SP", area:"Chopasni",   time:lang==="hi"?"24 मार्च, 10 AM":"Mar 24, 10 AM", price:220, distance:"2.5 km" },
  ]);

  const STATUS = lang === "hi" ? STATUS_HI : STATUS_EN;
  const completed = JOBS.filter(j => j.status === "completed");
  const totalEarned = completed.reduce((s,j) => s+j.price, 0);
  const weekTotal   = WEEK.reduce((s,d) => s+d.amt, 0);
  const ongoing     = JOBS.find(j => j.status === "ongoing");

  const NAV = [
    { id:"overview", label:t("dash_overview")  },
    { id:"jobs",     label:t("w_jobs_tab")     },
    { id:"earnings", label:t("w_earnings")     },
    { id:"requests", label:t("w_req_tab"), badge:reqs.length },
    { id:"profile",  label:t("dash_profile")   },
  ];

  const JobCard = ({ j }) => {
    const sc = STATUS_COLOR[j.status];
    const sl = STATUS[j.status];
    return (
      <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:18, marginBottom:12 }}>
        <div className="b-card-flex" style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
          <div style={{ width:44, height:44, borderRadius:11, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:800, flexShrink:0 }}>{j.init}</div>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:3, flexWrap:"wrap" }}>
              <span style={{ fontSize:15, fontWeight:700, color:C.text }}>{j.customer}</span>
              <span style={{ fontSize:11, fontWeight:700, color:sc.color, background:sc.bg, padding:"2px 10px", borderRadius:100 }}>{sl.label}</span>
            </div>
            <div style={{ fontSize:13, color:C.textMuted, marginBottom:4 }}>📍 {j.area} · {j.distance}</div>
            <div style={{ fontSize:12, color:C.textMuted }}>📅 {new Date(j.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short"})} · ⏰ {j.time}</div>
          </div>
          <div className="b-card-price" style={{ fontSize:20, fontWeight:700, color:C.text }}>₹{j.price}</div>
        </div>
        {(j.status==="ongoing"||j.status==="upcoming") && (
          <div style={{ display:"flex", gap:8, marginTop:12, paddingTop:12, borderTop:`1px solid ${C.border}` }}>
            <button style={{ ...Sb.outlineBtn, fontSize:13 }}>📞 {lang==="hi"?"कॉल":"Call"}</button>
            <button style={{ ...Sb.outlineBtn, fontSize:13 }}>💬 {lang==="hi"?"चैट":"Chat"}</button>
            {j.status==="ongoing"  && <button style={{ ...Sb.outlineBtn, background:"#dcfce7", color:C.success, borderColor:"#86efac", fontSize:13 }}>{t("w_complete")}</button>}
            {j.status==="upcoming" && <button style={{ ...Sb.outlineBtn, color:C.danger, borderColor:"#fca5a5", fontSize:13 }}>{t("w_decline")}</button>}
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
            .d-sidebar-bottom-controls { display: flex; gap: 8px; }
            .d-sidebar-bottom-controls > button { margin-bottom: 0 !important; }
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
            .d-grid-3 { grid-template-columns: 1fr; }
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
            <div style={{ fontSize:12, color:C.textMuted, marginTop:2 }}>{lang==="hi"?"मिस्त्री डैशबोर्ड":"Worker Dashboard"}</div>
          </div>
          <nav className="d-sidebar-nav" style={{ flex:1, padding:"16px 12px" }}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", width:"100%", textAlign:"left", padding:"11px 14px", borderRadius:8, border:"none", background:tab===n.id?C.primaryLight:"transparent", color:tab===n.id?C.primary:C.textMid, fontSize:14, fontWeight:tab===n.id?700:400, cursor:"pointer", fontFamily:"inherit", marginBottom:4 }}>
                {n.label}
                {n.badge>0 && <span style={{ background:C.primary, color:"#fff", fontSize:11, fontWeight:700, padding:"1px 7px", borderRadius:100, marginLeft:6 }}>{n.badge}</span>}
              </button>
            ))}
          </nav>
          <div className="d-sidebar-bottom" style={{ padding:"12px 16px", borderTop:`1px solid ${C.border}` }}>
            <div className="d-sidebar-bottom-controls" style={{ display:"flex", flexDirection:"column" }}>
              {/* Avail toggle */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
                <span className="text-info" style={{ fontSize:13, color:C.textMuted }}>{lang==="hi"?"उपलब्ध":"Available"}</span>
                <div onClick={()=>setAvail(v=>!v)} style={{ width:40, height:22, borderRadius:100, background:avail?C.primary:C.border, position:"relative", cursor:"pointer", transition:"background .2s" }}>
                  <div style={{ position:"absolute", width:16, height:16, background:"#fff", borderRadius:"50%", top:3, left:3, transition:"transform .2s", transform:avail?"translateX(18px)":"none" }}/>
                </div>
              </div>
              <button onClick={toggle} style={{ ...Sb.langBtn, width:"100%", justifyContent:"center", marginBottom:8 }}>
                <span>{lang==="en"?"🇮🇳":"🇬🇧"}</span>
                <span>{lang==="en"?"हिंदी में":"English"}</span>
              </button>
            </div>
            <div className="d-sidebar-bottom-info">
              <div className="text-info">
                <div style={{ fontSize:14, fontWeight:600, color:C.text }}>Ramesh Sharma</div>
                <div style={{ fontSize:12, color:avail?C.success:C.textMuted, fontWeight:600 }}>{avail?(lang==="hi"?"🟢 ऑनलाइन":"🟢 Online"):(lang==="hi"?"⚫ ऑफलाइन":"⚫ Offline")}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN */}
        <main className="d-main">
          <div className="d-header">
            <h1 style={{ fontSize:22, fontWeight:800, color:C.text }}>{NAV.find(n=>n.id===tab)?.label}</h1>
            <div style={{ fontSize:14, color:avail?C.success:C.textMuted, fontWeight:600 }}>{avail?(lang==="hi"?"🟢 ऑनलाइन":"🟢 Online"):(lang==="hi"?"⚫ ऑफलाइन":"⚫ Offline")}</div>
          </div>

          <div className="d-content" style={{ padding:"28px 32px" }}>

            {/* OVERVIEW */}
            {tab==="overview" && (
              <div>
                {/* Avail toggle big */}
                <div style={{ background:avail?C.primaryLight:C.bg, border:`1.5px solid ${avail?C.primary:C.border}`, borderRadius:12, padding:"18px 20px", marginBottom:20, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                  <div>
                    <div style={{ fontSize:15, fontWeight:700, color:C.text, marginBottom:3 }}>{t("w_avail")}</div>
                    <div style={{ fontSize:13, color:avail?C.success:C.textMuted, fontWeight:600 }}>{avail?t("w_online"):t("w_offline")}</div>
                  </div>
                  <div onClick={()=>setAvail(v=>!v)} style={{ width:52, height:28, borderRadius:100, background:avail?C.primary:C.border, position:"relative", cursor:"pointer", transition:"background .3s", flexShrink:0 }}>
                    <div style={{ position:"absolute", width:22, height:22, background:"#fff", borderRadius:"50%", top:3, left:3, transition:"transform .3s", transform:avail?"translateX(24px)":"none" }}/>
                  </div>
                </div>

                {/* Stats */}
                <div className="d-grid-4">
                  {[
                    [`₹${totalEarned.toLocaleString()}`, t("w_earned"), C.success],
                    [`₹${weekTotal}`,                    t("w_week"),   C.primary],
                    [completed.length,                   t("w_jobs"),   C.text],
                    ["4.9★",                             lang==="hi"?"रेटिंग":"Rating","#f59e0b"],
                  ].map(([n,l,color])=>(
                    <div key={l} style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:"16px 18px" }}>
                      <div style={{ fontSize:26, fontWeight:800, color, marginBottom:4 }}>{n}</div>
                      <div style={{ fontSize:12, color:C.textMuted }}>{l}</div>
                    </div>
                  ))}
                </div>

                {/* Active job */}
                {ongoing && (
                  <div style={{ background:C.white, border:`1.5px solid ${C.primary}`, borderRadius:12, padding:20, marginBottom:20 }}>
                    <div style={{ fontSize:12, fontWeight:700, color:C.primary, textTransform:"uppercase", letterSpacing:".05em", marginBottom:12 }}>{t("w_active")}</div>
                    <div className="b-card-flex" style={{ display:"flex", alignItems:"center", gap:14, marginBottom:14 }}>
                      <div style={{ width:46, height:46, borderRadius:11, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:800 }}>{ongoing.init}</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:15, fontWeight:700, color:C.text }}>{ongoing.customer}</div>
                        <div style={{ fontSize:13, color:C.textMuted }}>📍 {ongoing.area} · {ongoing.distance}</div>
                      </div>
                      <div className="b-card-price" style={{ fontSize:20, fontWeight:700, color:C.primary }}>₹{ongoing.price}</div>
                    </div>
                    <div style={{ display:"flex", gap:10 }}>
                      <button style={{ ...Sb.primaryBtn, flex:1 }}>{t("w_call")}</button>
                      <button style={{ ...Sb.outlineBtn, background:"#dcfce7", color:C.success, borderColor:"#86efac" }}>{t("w_complete")}</button>
                    </div>
                  </div>
                )}

                {/* Weekly chart */}
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                    <div style={{ fontSize:15, fontWeight:700, color:C.text }}>{lang==="hi"?"इस हफ्ते की कमाई":"This Week's Earnings"}</div>
                    <div style={{ fontSize:22, fontWeight:800, color:C.primary }}>₹{weekTotal}</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:100 }}>
                    {WEEK.map(({day,dayHi,amt})=>{
                      const max = Math.max(...WEEK.map(d=>d.amt));
                      const h   = max>0?(amt/max)*80:0;
                      return (
                        <div key={day} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                          <div style={{ fontSize:10, color:C.primary, fontWeight:600 }}>{amt>0?`₹${amt}`:""}</div>
                          <div style={{ width:"100%", height:80, display:"flex", alignItems:"flex-end", background:C.bg, borderRadius:6, overflow:"hidden" }}>
                            <div style={{ width:"100%", height:h, background:day==="Sat"?C.primary:C.primaryLight, borderRadius:"4px 4px 0 0", minHeight:amt>0?4:0 }}/>
                          </div>
                          <div style={{ fontSize:10, color:C.textMuted }}>{lang==="hi"?dayHi:day}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* JOBS */}
            {tab==="jobs" && (
              <div>
                <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
                  {["all","ongoing","upcoming","completed"].map(f=>(
                    <button key={f} onClick={()=>setTab(f==="all"?"jobs":f)} style={{ padding:"6px 16px", borderRadius:100, border:`1.5px solid ${tab===f||tab==="jobs"&&f==="all"?C.primary:C.border}`, background:tab===f||tab==="jobs"&&f==="all"?C.primaryLight:C.white, color:tab===f||tab==="jobs"&&f==="all"?C.primary:C.textMid, fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" }}>
                      {f==="all"?(lang==="hi"?"सभी":"All"):STATUS[f]?.label}
                    </button>
                  ))}
                </div>
                {JOBS.map(j=><JobCard key={j.id} j={j}/>)}
              </div>
            )}

            {/* EARNINGS */}
            {tab==="earnings" && (
              <div>
                <div className="d-grid-3">
                  {[
                    [`₹${totalEarned.toLocaleString()}`, t("w_earned"), C.success],
                    [`₹${weekTotal}`, t("w_week"), C.primary],
                    ["₹250", lang==="hi"?"बकाया":"Pending", C.warning],
                  ].map(([n,l,color])=>(
                    <div key={l} style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:"18px 20px" }}>
                      <div style={{ fontSize:28, fontWeight:800, color, marginBottom:4 }}>{n}</div>
                      <div style={{ fontSize:13, color:C.textMuted }}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20, marginBottom:20 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                    <div style={{ fontSize:15, fontWeight:700, color:C.text }}>{lang==="hi"?"साप्ताहिक विवरण":"Weekly Breakdown"}</div>
                    <div style={{ fontSize:13, color:C.textMuted }}>Mar 14–20</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:110 }}>
                    {WEEK.map(({day,dayHi,amt})=>{
                      const max=Math.max(...WEEK.map(d=>d.amt));
                      const h=max>0?(amt/max)*90:0;
                      return (
                        <div key={day} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                          <div style={{ fontSize:10, color:C.primary, fontWeight:600 }}>{amt>0?`₹${amt}`:"-"}</div>
                          <div style={{ width:"100%", height:90, display:"flex", alignItems:"flex-end", background:C.bg, borderRadius:6, overflow:"hidden" }}>
                            <div style={{ width:"100%", height:h, background:C.primary, opacity:day==="Sat"?1:.5, borderRadius:"4px 4px 0 0", minHeight:amt>0?4:0 }}/>
                          </div>
                          <div style={{ fontSize:11, color:C.textMuted }}>{lang==="hi"?dayHi:day}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                  <div style={{ fontSize:13, fontWeight:700, color:C.textMuted, textTransform:"uppercase", letterSpacing:".05em", marginBottom:14 }}>{lang==="hi"?"हाल के लेनदेन":"Recent Transactions"}</div>
                  {completed.map(j=>(
                    <div className="b-card-flex" key={j.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 0", borderBottom:`1px solid ${C.border}` }}>
                      <div style={{ width:36, height:36, borderRadius:10, background:"#dcfce7", color:C.success, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:700 }}>₹</div>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:14, fontWeight:600, color:C.text }}>{j.customer} — {lang==="hi"?j.serviceHi:j.service}</div>
                        <div style={{ fontSize:12, color:C.textMuted }}>{new Date(j.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short",year:"numeric"})} · {j.area}</div>
                      </div>
                      <div className="b-card-price" style={{ fontSize:15, fontWeight:700, color:C.success }}>+₹{j.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REQUESTS */}
            {tab==="requests" && (
              <div>
                {reqs.length===0 ? (
                  <div style={{ textAlign:"center", padding:"80px 20px" }}>
                    <div style={{ fontSize:48, marginBottom:16 }}>🔔</div>
                    <h3 style={{ fontSize:20, color:C.textMuted, marginBottom:8 }}>{lang==="hi"?"कोई नई रिक्वेस्ट नहीं":"No new requests"}</h3>
                    <p style={{ fontSize:14, color:C.textMuted }}>{lang==="hi"?"नई बुकिंग रिक्वेस्ट यहाँ दिखेगी":"New booking requests will appear here"}</p>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontSize:14, color:C.textMuted, marginBottom:16 }}><b style={{ color:C.text }}>{reqs.length}</b> {t("w_requests")}</p>
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      {reqs.map(r=>(
                        <div key={r.id} style={{ background:C.white, border:`1.5px solid ${C.primary}30`, borderRadius:12, padding:20 }}>
                          <div className="b-card-flex" style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
                            <div style={{ width:48, height:48, borderRadius:12, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:800, flexShrink:0 }}>{r.init}</div>
                            <div style={{ flex:1 }}>
                              <div style={{ fontSize:16, fontWeight:700, color:C.text, marginBottom:3 }}>{r.customer}</div>
                              <div style={{ fontSize:13, color:C.textMuted }}>📍 {r.area} · {r.distance}</div>
                              <div style={{ fontSize:13, color:C.textMuted }}>⏰ {r.time} · <span style={{ color:C.primary, fontWeight:600 }}>₹{r.price} {lang==="hi"?"अनुमानित":"est."}</span></div>
                            </div>
                          </div>
                          <div style={{ display:"flex", gap:10 }}>
                            <button onClick={()=>setReqs(rs=>rs.filter(x=>x.id!==r.id))} style={{ ...Sb.primaryBtn, flex:1, padding:"11px 0", fontSize:15 }}>{t("w_accept")}</button>
                            <button onClick={()=>setReqs(rs=>rs.filter(x=>x.id!==r.id))} style={{ ...Sb.outlineBtn, flex:1, padding:"11px 0", fontSize:15 }}>{t("w_decline")}</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* PROFILE */}
            {tab==="profile" && (
              <div style={{ maxWidth:480 }}>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20, marginBottom:20, display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:64, height:64, borderRadius:14, background:C.primaryLight, color:C.primary, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, fontWeight:800 }}>RS</div>
                  <div>
                    <div style={{ fontSize:19, fontWeight:700, color:C.text }}>Ramesh Sharma</div>
                    <div style={{ fontSize:13, color:C.textMuted }}>{lang==="hi"?"इलेक्ट्रीशियन · सरदारपुरा":"Electrician · Sardarpura"}</div>
                    <div style={{ fontSize:12, color:C.success, marginTop:4 }}>✅ {lang==="hi"?"वेरिफाइड · ⭐ 4.9 · 312 काम":"Verified · ⭐ 4.9 · 312 jobs"}</div>
                  </div>
                </div>
                <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:12, padding:20 }}>
                  {[
                    [lang==="hi"?"पूरा नाम":"Full Name","Ramesh Sharma"],
                    [lang==="hi"?"मोबाइल":"Mobile","+91 98765 12345"],
                    [lang==="hi"?"काम":"Trade",lang==="hi"?"इलेक्ट्रीशियन":"Electrician"],
                    [lang==="hi"?"क्षेत्र":"Area",lang==="hi"?"सरदारपुरा, जोधपुर":"Sardarpura, Jodhpur"],
                  ].map(([l,v])=>(
                    <div key={l} style={{ marginBottom:16 }}>
                      <label style={{ fontSize:12, fontWeight:700, color:C.textMuted, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:".05em" }}>{l}</label>
                      <input defaultValue={v} style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:14, fontFamily:"inherit", color:C.text, boxSizing:"border-box" }}/>
                    </div>
                  ))}
                  <div style={{ marginBottom:16 }}>
                    <label style={{ fontSize:12, fontWeight:700, color:C.textMuted, display:"block", marginBottom:6, textTransform:"uppercase", letterSpacing:".05em" }}>{lang==="hi"?"जानकारी":"About"}</label>
                    <textarea defaultValue={lang==="hi"?"10 साल का अनुभव। घर और दुकान दोनों का काम।":"10 years experience. Home and shop both."} rows={3} style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1.5px solid ${C.border}`, fontSize:14, fontFamily:"inherit", color:C.text, resize:"none", boxSizing:"border-box" }}/>
                  </div>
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
