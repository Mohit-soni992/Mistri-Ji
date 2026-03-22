import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLang } from "../context/LangContext";

const C = {
  bg: "#F7F6F2", white: "#FFFFFF", primary: "#2D7A4F",
  primaryLight: "#E8F5EE", text: "#1A1A1A", textMid: "#4A4A4A",
  textMuted: "#7A7A7A", border: "#E0DED8",
};

const SERVICES_DATA = [
  { id:1, icon:"⚡", key:"svc1" },
  { id:2, icon:"🔧", key:"svc2" },
  { id:3, icon:"🪚", key:"svc3" },
  { id:4, icon:"🎨", key:"svc4" },
  { id:5, icon:"❄️", key:"svc5" },
  { id:6, icon:"🧱", key:"svc6" },
  { id:7, icon:"🔩", key:"svc7" },
  { id:8, icon:"🌀", key:"svc8" },
];

const PRICES = ["₹200","₹150","₹300","₹180","₹350","₹500","₹400","₹200"];
const TIME_SLOTS = ["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"];
const AREAS_EN = ["Sardarpura","Ratanada","Shastri Nagar","Paota","Chopasni","Pal Road","Other"];
const AREAS_HI = ["सरदारपुरा","रातानाडा","शास्त्री नगर","पाओटा","चोपासनी","पाल रोड","अन्य"];
const STEPS_EN = ["Service","Schedule","Address","Confirm"];
const STEPS_HI = ["सेवा","समय","पता","कन्फर्म"];

function ProgressBar({ step, steps }) {
  return (
    <div className="bk-progress">
      {steps.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", border: `2px solid ${i <= step ? C.primary : C.border}`, background: i < step ? C.primary : i === step ? C.primaryLight : C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: i < step ? "#fff" : i === step ? C.primary : C.textMuted }}>
              {i < step ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 12, fontWeight: i === step ? 700 : 400, color: i === step ? C.primary : i < step ? C.primary : C.textMuted }}>{s}</span>
          </div>
          {i < steps.length - 1 && <div className="bk-progress-line" style={{ background: i < step ? C.primary : C.border }} />}
        </div>
      ))}
    </div>
  );
}

export default function Booking() {
  const navigate = useNavigate();
  const { lang, toggle, t } = useLang();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    serviceId: null, serviceName: "", servicePrice: "", description: "",
    date: "", time: "", duration: "",
    name: "", phone: "", house: "", street: "", area: "", pin: "", landmark: "",
    payment: "",
  });

  const update = patch => setForm(f => ({ ...f, ...patch }));
  const STEPS  = lang === "hi" ? STEPS_HI : STEPS_EN;
  const AREAS  = lang === "hi" ? AREAS_HI : AREAS_EN;

  const DURATIONS_EN = ["1 hour","2 hours","3 hours","Half day","Full day"];
  const DURATIONS_HI = ["1 घंटा","2 घंटे","3 घंटे","आधा दिन","पूरा दिन"];
  const DURATIONS = lang === "hi" ? DURATIONS_HI : DURATIONS_EN;

  const dates = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });

  const canNext = () => {
    if (step === 0) return !!form.serviceId;
    if (step === 1) return !!form.date && !!form.time;
    if (step === 2) return !!form.name && !!form.phone && !!form.house && !!form.area;
    if (step === 3) return !!form.payment;
    return false;
  };

  const PAYMENT_OPTS = [
    { id:"upi",  icon:"📱", label: lang==="hi" ? "UPI / PhonePe / Google Pay" : "UPI / PhonePe / Google Pay" },
    { id:"cash", icon:"💵", label: lang==="hi" ? "काम पूरा होने पर नकद"      : "Cash on Completion" },
    { id:"card", icon:"💳", label: lang==="hi" ? "कार्ड / नेट बैंकिंग"       : "Card / Net Banking" },
  ];

  return (
    <>
      <style>
        {`
          .bk-container { max-width: 800px; margin: 0 auto; padding: 48px 24px; }
          .bk-box { background: ${C.white}; border: 1px solid ${C.border}; border-radius: 16px; padding: 32px 36px; }
          .bk-progress { display: flex; align-items: center; justify-content: center; margin-bottom: 40px; }
          .bk-progress-line { width: 70px; height: 2px; margin: 0 4px; margin-bottom: 20px; }
          
          .bk-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
          .bk-grid-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-bottom: 24px; }
          .bk-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
          .bk-nav-strip { display: flex; justify-content: space-between; margin-top: 20px; }

          @media (max-width: 768px) {
            .bk-container { padding: 32px 20px; }
            .bk-box { padding: 24px 20px; }
            .bk-progress { flex-wrap: wrap; margin-bottom: 24px; gap: 8px; }
            .bk-progress-line { width: 16px; }
            .bk-grid-4 { grid-template-columns: repeat(2, 1fr); }
            .bk-grid-5 { grid-template-columns: repeat(3, 1fr); }
            .bk-grid-2 { grid-template-columns: 1fr; }
            .bk-nav-strip { flex-direction: column-reverse; gap: 12px; }
            .bk-nav-strip button { width: 100%; text-align: center; }
          }
          @media (max-width: 480px) {
            .bk-grid-5 { grid-template-columns: repeat(2, 1fr); }
            .bk-grid-4 { grid-template-columns: repeat(2, 1fr); }
          }
        `}
      </style>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", color: C.text }}>

        {/* STEP PROGRESS SUMMARY HEADER */}
        <div style={{ background: C.white, borderBottom: `1px solid ${C.border}`, padding: "12px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 64, zIndex: 99 }}>
          <button onClick={() => navigate("/workers")} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>← {lang==="hi"?"वापस":"Back"}</button>
          <span style={{ fontSize: 14, color: C.textMuted, fontWeight: 600 }}>{done ? (lang==="hi"?"बुकिंग पूरी हो गई":"Booking Complete") : `${lang==="hi"?"चरण":"Step"} ${step+1}/4 — ${STEPS[step]}`}</span>
          <div style={{ width: 60 }}></div> {/* spacer */}
        </div>

        <div className="bk-container">
          {!done ? (
            <>
              <ProgressBar step={step} steps={STEPS} />
              <div className="bk-box">

                {/* STEP 1 — Service */}
                {step === 0 && (
                  <div>
                    <h2 style={S.stepTitle}>{t("book_step1")}</h2>
                    <div className="bk-grid-4">
                      {SERVICES_DATA.map((svc, i) => {
                        const active = form.serviceId === svc.id;
                        return (
                          <button key={svc.id} onClick={() => update({ serviceId: svc.id, serviceName: t(svc.key), servicePrice: PRICES[i] })}
                            style={{ ...S.svcOpt, borderColor: active ? C.primary : C.border, background: active ? C.primaryLight : C.white }}>
                            <div style={{ fontSize: 32, marginBottom: 8 }}>{svc.icon}</div>
                            <div style={{ fontSize: 14, fontWeight: 700, color: active ? C.primary : C.text, marginBottom: 4 }}>{t(svc.key)}</div>
                            <div style={{ fontSize: 12, color: active ? C.primary : C.textMuted }}>{PRICES[i]} {t("book_onwards")}</div>
                            {active && <div style={{ position: "absolute", top: 10, right: 10, width: 20, height: 20, borderRadius: "50%", background: C.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700 }}>✓</div>}
                          </button>
                        );
                      })}
                    </div>
                    <label style={S.label}>{t("book_desc")}</label>
                    <textarea value={form.description} onChange={e => update({ description: e.target.value })} placeholder={t("book_desc_ph")} rows={3} style={S.textarea} />
                  </div>
                )}

                {/* STEP 2 — Schedule */}
                {step === 1 && (
                  <div>
                    <h2 style={S.stepTitle}>{t("book_step2")}</h2>
                    <label style={S.label}>{t("book_date")}</label>
                    <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 24 }}>
                      {dates.map((d, i) => {
                        const val = d.toISOString().split("T")[0];
                        const active = form.date === val;
                        return (
                          <button key={i} onClick={() => update({ date: val })}
                            style={{ ...S.dateChip, borderColor: active ? C.primary : C.border, background: active ? C.primaryLight : C.white, color: active ? C.primary : C.text, minWidth: 70, flexShrink: 0 }}>
                            <div style={{ fontSize: 11, marginBottom: 2 }}>{i === 0 ? t("book_today") : i === 1 ? t("book_tomorrow") : d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "short" })}</div>
                            <div style={{ fontSize: 20, fontWeight: 800 }}>{d.getDate()}</div>
                            <div style={{ fontSize: 11 }}>{d.toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { month: "short" })}</div>
                          </button>
                        );
                      })}
                    </div>
                    <label style={S.label}>{t("book_time")}</label>
                    <div className="bk-grid-5">
                      {TIME_SLOTS.map(ts => (
                        <button key={ts} onClick={() => update({ time: ts })}
                          style={{ padding: "10px 6px", borderRadius: 8, border: `1.5px solid ${form.time === ts ? C.primary : C.border}`, background: form.time === ts ? C.primaryLight : C.white, color: form.time === ts ? C.primary : C.textMid, fontSize: 13, fontWeight: form.time === ts ? 700 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                          {ts}
                        </button>
                      ))}
                    </div>
                    <label style={S.label}>{t("book_duration")}</label>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {DURATIONS.map(d => (
                        <button key={d} onClick={() => update({ duration: d })}
                          style={{ padding: "8px 18px", borderRadius: 100, border: `1.5px solid ${form.duration === d ? C.primary : C.border}`, background: form.duration === d ? C.primaryLight : C.white, color: form.duration === d ? C.primary : C.textMid, fontSize: 13, fontWeight: form.duration === d ? 700 : 400, cursor: "pointer", fontFamily: "inherit" }}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 3 — Address */}
                {step === 2 && (
                  <div>
                    <h2 style={S.stepTitle}>{t("book_step3")}</h2>
                    <div className="bk-grid-2">
                      <div>
                        <label style={S.label}>{t("book_name")}</label>
                        <input value={form.name} onChange={e => update({ name: e.target.value })} placeholder={lang==="hi"?"आपका पूरा नाम":"Your full name"} style={S.input} />
                      </div>
                      <div>
                        <label style={S.label}>{t("book_phone")}</label>
                        <input value={form.phone} onChange={e => update({ phone: e.target.value })} placeholder="+91 XXXXX XXXXX" style={S.input} />
                      </div>
                    </div>
                    {[
                      { key:"house",    label:t("book_house"),    ph:lang==="hi"?"जैसे — H-42, शिव अपार्टमेंट":"E.g. H-42, Shiv Apartments" },
                      { key:"street",   label:t("book_street"),   ph:lang==="hi"?"गली / मोहल्ला":"Street / Mohalla" },
                      { key:"landmark", label:t("book_landmark"), ph:lang==="hi"?"जैसे — SBI ATM के पास":"E.g. Near SBI ATM" },
                      { key:"pin",      label:t("book_pin"),      ph:"342001" },
                    ].map(f => (
                      <div key={f.key} style={{ marginBottom: 16 }}>
                        <label style={S.label}>{f.label}</label>
                        <input value={form[f.key]||""} onChange={e => update({ [f.key]: e.target.value })} placeholder={f.ph} style={S.input} />
                      </div>
                    ))}
                    <div>
                      <label style={S.label}>{t("book_area")}</label>
                      <select value={form.area || ""} onChange={e => update({ area: e.target.value })} style={S.select}>
                        <option value="">{lang==="hi"?"क्षेत्र चुनें":"Select area"}</option>
                        {AREAS.map(a => <option key={a}>{a}</option>)}
                      </select>
                    </div>
                  </div>
                )}

                {/* STEP 4 — Confirm */}
                {step === 3 && (
                  <div>
                    <h2 style={S.stepTitle}>{t("book_step4")}</h2>
                    <div style={{ background: C.bg, border: `1.5px solid ${C.border}`, borderRadius: 12, overflow: "hidden", marginBottom: 24 }}>
                      {[
                        [lang==="hi"?"सेवा":"Service",        form.serviceName],
                        [lang==="hi"?"तारीख":"Date",          form.date ? new Date(form.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{weekday:"long",day:"numeric",month:"long"}) : "—"],
                        [lang==="hi"?"समय":"Time",             form.time || "—"],
                        [lang==="hi"?"अवधि":"Duration",       form.duration || "—"],
                        [lang==="hi"?"पता":"Address",         [form.house,form.street,form.area,form.pin].filter(Boolean).join(", ")||"—"],
                        [lang==="hi"?"संपर्क":"Contact",      `${form.name||"—"} · ${form.phone||"—"}`],
                      ].map(([k,v]) => (
                        <div key={k} style={{ display:"flex", padding:"11px 18px", borderBottom:`1px solid ${C.border}`, background:C.white }}>
                          <div style={{ fontSize:13, color:C.textMuted, minWidth:90 }}>{k}</div>
                          <div style={{ fontSize:13, color:C.text, fontWeight:500 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <label style={S.label}>{t("book_payment")}</label>
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                      {PAYMENT_OPTS.map(pm => (
                        <label key={pm.id} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", borderRadius:10, border:`1.5px solid ${form.payment===pm.id?C.primary:C.border}`, background:form.payment===pm.id?C.primaryLight:C.white, cursor:"pointer" }}>
                          <input type="radio" checked={form.payment===pm.id} onChange={()=>update({payment:pm.id})} style={{ accentColor:C.primary, width:18, height:18 }} />
                          <span style={{ fontSize:20 }}>{pm.icon}</span>
                          <span style={{ fontSize:14, fontWeight:form.payment===pm.id?700:400, color:form.payment===pm.id?C.primary:C.text }}>{pm.label}</span>
                        </label>
                      ))}
                    </div>
                    <div style={{ marginTop:20, background:"#fffbeb", border:"1px solid #fcd34d", borderRadius:10, padding:"12px 16px", fontSize:13, color:"#92400e", lineHeight:1.7 }}>
                      ℹ️ {lang==="hi" ? "बुकिंग के बाद SMS आएगा। मिस्त्री आने से पहले कॉल करेगा।" : "After booking, you will get an SMS. The worker will call before arriving."}
                    </div>
                  </div>
                )}
              </div>

              {/* Summary strip */}
              {form.serviceName && (
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, padding:"12px 20px", background:C.primaryLight, border:`1px solid ${C.primary}30`, borderRadius:10, marginTop:16, fontSize:13, color:C.primary }}>
                  {form.serviceName && <span>✓ {form.serviceName}</span>}
                  {form.date && <span>· {new Date(form.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short"})}</span>}
                  {form.time && <span>· {form.time}</span>}
                  {form.area && <span>· {form.area}</span>}
                </div>
              )}

              {/* Nav buttons */}
              <div className="bk-nav-strip">
                <button onClick={() => setStep(s=>s-1)} disabled={step===0}
                  style={{ ...S.outlineBtn, padding:"12px 28px", opacity:step===0?.4:1 }}>
                  {t("book_prev")}
                </button>
                <button onClick={() => step < 3 ? setStep(s=>s+1) : setDone(true)} disabled={!canNext()}
                  style={{ ...S.primaryBtn, padding:"12px 36px", fontSize:15, opacity:canNext()?1:.4 }}>
                  {step === 3 ? t("book_confirm") : `${t("book_next")}: ${STEPS[step+1]} →`}
                </button>
              </div>
            </>
          ) : (
            /* SUCCESS */
            <div style={{ background:C.white, border:`1px solid ${C.border}`, borderRadius:16, padding:"40px 36px", textAlign:"center" }}>
              <div style={{ width:80, height:80, borderRadius:"50%", background:C.primaryLight, border:`3px solid ${C.primary}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", fontSize:36 }}>✓</div>
              <h2 style={{ fontSize:28, fontWeight:800, color:C.text, marginBottom:10 }}>{t("book_success")}</h2>
              <p style={{ fontSize:16, color:C.textMid, marginBottom:32, lineHeight:1.7 }}>{t("book_success_sub")}</p>
              <div style={{ background:C.bg, border:`1px solid ${C.border}`, borderRadius:12, padding:20, maxWidth:360, margin:"0 auto 28px", textAlign:"left" }}>
                {[
                  [lang==="hi"?"बुकिंग ID":"Booking ID",   `MJ-${Math.random().toString(36).slice(2,8).toUpperCase()}`],
                  [lang==="hi"?"सेवा":"Service",            form.serviceName],
                  [lang==="hi"?"समय":"Schedule",            `${form.time}, ${form.date && new Date(form.date).toLocaleDateString(lang==="hi"?"hi-IN":"en-IN",{day:"numeric",month:"short"})}`],
                  [lang==="hi"?"स्थिति":"Status",           "🟢 " + (lang==="hi"?"कन्फर्म":"Confirmed")],
                ].map(([k,v]) => (
                  <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:`1px solid ${C.border}` }}>
                    <span style={{ fontSize:13, color:C.textMuted }}>{k}</span>
                    <span style={{ fontSize:13, fontWeight:600, color:C.text, fontFamily:k.includes("ID")?"monospace":"inherit" }}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:12, justifyContent:"center" }}>
                <button onClick={() => navigate("/dashboard")} style={{ ...S.primaryBtn, padding:"12px 28px", fontSize:15 }}>{t("dash_overview")} →</button>
                <button onClick={() => navigate("/")} style={{ ...S.outlineBtn, padding:"12px 24px", fontSize:15 }}>{lang==="hi"?"होम":"Home"}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const S = {
  stepTitle: { fontSize:22, fontWeight:800, color:"#1A1A1A", marginBottom:24 },
  label:     { fontSize:13, fontWeight:600, color:"#7A7A7A", display:"block", marginBottom:8, textTransform:"uppercase", letterSpacing:".05em" },
  input:     { width:"100%", padding:"11px 14px", borderRadius:8, border:"1.5px solid #E0DED8", fontSize:14, fontFamily:"inherit", color:"#1A1A1A", outline:"none", boxSizing:"border-box" },
  select:    { width:"100%", padding:"11px 14px", borderRadius:8, border:"1.5px solid #E0DED8", fontSize:14, fontFamily:"inherit", color:"#1A1A1A", background:"#fff", cursor:"pointer" },
  textarea:  { width:"100%", padding:"11px 14px", borderRadius:8, border:"1.5px solid #E0DED8", fontSize:14, fontFamily:"inherit", color:"#1A1A1A", resize:"none", boxSizing:"border-box" },
  svcOpt:    { padding:"20px 16px", borderRadius:12, border:"1.5px solid", cursor:"pointer", textAlign:"center", fontFamily:"inherit", transition:"all .15s", position:"relative" },
  dateChip:  { padding:"10px 0", borderRadius:10, border:"1.5px solid", cursor:"pointer", textAlign:"center", fontFamily:"inherit" },
  primaryBtn:{ padding:"10px 22px", borderRadius:8, border:"none", background:"#2D7A4F", color:"#fff", fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit" },
  outlineBtn:{ padding:"10px 18px", borderRadius:8, border:"1.5px solid #E0DED8", background:"#fff", color:"#4A4A4A", fontSize:14, cursor:"pointer", fontFamily:"inherit" },
  langBtn:   { display:"flex", alignItems:"center", gap:6, padding:"7px 14px", borderRadius:8, border:"1.5px solid #2D7A4F", background:"#E8F5EE", color:"#2D7A4F", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"inherit" },
};
