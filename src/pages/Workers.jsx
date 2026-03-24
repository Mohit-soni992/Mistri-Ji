import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const C = {
  bg: "#F7F6F2", white: "#FFFFFF", primary: "#2D7A4F",
  primaryLight: "#E8F5EE", text: "#1A1A1A", textMid: "#4A4A4A",
  textMuted: "#7A7A7A", border: "#E0DED8", danger: "#ef4444",
};

const ALL_WORKERS = [
  { id:1,  name:"Ramesh Suthar",    trade:"Electrician", area:"Sardarpura",    rating:4.9, jobs:312, price:250, avail:true,  skills:["Wiring","Fan Fitting","Inverter","Short Circuit"], bio:"10 saal ka experience. Ghar aur dukaan dono ka kaam. Same-day available.", reviews:[{name:"Suresh B.",stars:5,text:"Bahut acha kaam, time pe aaya."},{name:"Priya M.",stars:5,text:"Expert hai, recommend karunga."}], init:"RS" },
  { id:2,  name:"Deepak Kumawat",   trade:"Plumber",     area:"Ratanada",      rating:4.7, jobs:198, price:200, avail:true,  skills:["Pipe Fitting","Tap Repair","Motor","Drain Clean"],  bio:"Emergency mein bhi available. Har tarah ka plumbing kaam.", reviews:[{name:"Anjali K.",stars:5,text:"Quick response, sahi kaam."},{name:"Vikram S.",stars:4,text:"Good work."}], init:"DK" },
  { id:3,  name:"Mohan Lal",        trade:"Carpenter",   area:"Shastri Nagar", rating:4.8, jobs:145, price:350, avail:false, skills:["Furniture","Door Fitting","Almari","Bed Frame"],    bio:"15 saal ka experience woodwork mein. Custom furniture bhi.", reviews:[{name:"Rahul J.",stars:5,text:"Clean finish, mast kaam."},{name:"Seema P.",stars:5,text:"Very professional."}], init:"ML" },
  { id:4,  name:"Anwar Khan",       trade:"Painter",     area:"Paota",         rating:4.6, jobs:267, price:180, avail:true,  skills:["Wall Paint","Whitewash","Waterproof","Texture"],    bio:"Interior exterior sab. Colour suggestion free mein.", reviews:[{name:"Dinesh R.",stars:5,text:"Pura ghar paint, clean kaam."},{name:"Manisha T.",stars:4,text:"Good colors suggest kiye."}], init:"AK" },
  { id:5,  name:"Salim Ahmed",      trade:"AC Repair",   area:"Chopasni",      rating:4.9, jobs:423, price:450, avail:true,  skills:["Gas Refill","Servicing","Installation","PCB"],      bio:"Sabhi brands — Voltas, Daikin, LG, Samsung. Gas leak fix.", reviews:[{name:"Kavya S.",stars:5,text:"Fast service, AC bilkul sahi."},{name:"Amit G.",stars:5,text:"Expert technician."}], init:"SA" },
  { id:6,  name:"Bhura Ram",        trade:"Mason",       area:"Pal Road",      rating:4.5, jobs:89,  price:600, avail:true,  skills:["Plaster","Tile Work","Crack Repair","Flooring"],    bio:"Heavy construction bhi. Roof leakage specialist.", reviews:[{name:"Prakash N.",stars:5,text:"Seepage fix ho gayi."},{name:"Sunita K.",stars:4,text:"Sahi kaam."}], init:"BR" },
  { id:7,  name:"Irfan Sheikh",     trade:"Welder",      area:"Sardarpura",    rating:4.7, jobs:156, price:400, avail:false, skills:["Gate Welding","Grill","Iron Work","Railing"],        bio:"Iron aur steel ka sab kaam. Custom design bhi.", reviews:[{name:"Mahesh D.",stars:5,text:"Gate welding strong kiya."},{name:"Reena B.",stars:4,text:"Good work."}], init:"IS" },
  { id:8,  name:"Pappu Vishnoi",    trade:"Cooler/Fan",  area:"Ratanada",      rating:4.6, jobs:203, price:180, avail:true,  skills:["Cooler Service","Pad Change","Motor Repair","Fan"], bio:"Garmi se pehle service karwa lo. Fast aur affordable.", reviews:[{name:"Geeta S.",stars:5,text:"1 ghante mein chalu ho gaya."},{name:"Raju M.",stars:5,text:"Sasta aur acha."}], init:"PV" },
  { id:9,  name:"Suresh Bijlani",   trade:"Electrician", area:"Chopasni",      rating:4.8, jobs:278, price:220, avail:true,  skills:["Wiring","MCB","CCTV","Solar Panel","Backup"],       bio:"Solar panel installation bhi. Modern wiring expert.", reviews:[{name:"Tarun K.",stars:5,text:"Solar lagaye, bahut sahi."},{name:"Puja R.",stars:5,text:"Punctual, professional."}], init:"SB" },
  { id:10, name:"Chhotu Ram",       trade:"Plumber",     area:"Shastri Nagar", rating:4.4, jobs:134, price:150, avail:false, skills:["Tap","Geyser","Water Tank","Pipe Leak"],             bio:"Sabse sasti plumbing service. Chota ya bada koi bhi kaam.", reviews:[{name:"Vinod P.",stars:4,text:"Price kam tha, sahi kiya."},{name:"Anita S.",stars:5,text:"Trusted hai."}], init:"CR" },
  { id:11, name:"Gopal Sharma",     trade:"Painter",     area:"Pal Road",      rating:4.7, jobs:189, price:160, avail:true,  skills:["Interior","Exterior","Waterproof","Wood Polish"],    bio:"Colour combination free mein suggest karta hoon.", reviews:[{name:"Sanjay M.",stars:5,text:"Ghar sundar lag raha hai."},{name:"Rekha B.",stars:4,text:"Clean kaam."}], init:"GS" },
  { id:12, name:"Karim Mistry",     trade:"Mason",       area:"Sardarpura",    rating:4.8, jobs:211, price:550, avail:true,  skills:["RCC Work","Plaster","Tile","Waterproof Roof"],       bio:"Roof leakage specialist. Heavy construction bhi.", reviews:[{name:"Dilip K.",stars:5,text:"Leakage band ho gayi."},{name:"Meena S.",stars:5,text:"Clean finish."}], init:"KM" },
  { id:13, name:"Raju Welding",     trade:"Welder",      area:"Paota",         rating:4.5, jobs:98,  price:380, avail:true,  skills:["Gate","Grill","Window Guard","Staircase"],           bio:"Custom gates aur grills. Design free mein.", reviews:[{name:"Ashok R.",stars:4,text:"Design acha tha."},{name:"Sunita J.",stars:5,text:"Good quality."}], init:"RW" },
  { id:14, name:"Dinesh AC",        trade:"AC Repair",   area:"Ratanada",      rating:4.6, jobs:334, price:400, avail:false, skills:["All Brands","Gas Refill","Servicing","Remote"],       bio:"Koi bhi brand ho — thik kar dunga. Emergency available.", reviews:[{name:"Ritu G.",stars:5,text:"AC perfect ho gaya."},{name:"Arun P.",stars:4,text:"Fast service."}], init:"DA" },
  { id:15, name:"Shafiq Carpenter", trade:"Carpenter",   area:"Chopasni",      rating:4.9, jobs:167, price:320, avail:true,  skills:["Modular Kitchen","Wardrobe","Furniture","Custom"],   bio:"Modular furniture specialist. Designer look at low cost.", reviews:[{name:"Neha S.",stars:5,text:"Kitchen sundar bana."},{name:"Rohit K.",stars:5,text:"Best carpenter."}], init:"SC" },
];

const CATEGORIES = ["All", "Electrician", "Plumber", "Carpenter", "Painter", "AC Repair", "Mason", "Welder", "Cooler/Fan"];
const AREAS = ["All Areas", "Sardarpura", "Ratanada", "Shastri Nagar", "Paota", "Chopasni", "Pal Road"];

export default function Workers() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get("cat") || "All");
  const [area,     setArea]     = useState("All Areas");
  const [minRating,setMinRating]= useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [availOnly,setAvailOnly]= useState(false);
  const [search,   setSearch]   = useState(params.get("q") || "");
  const [sortBy,   setSortBy]   = useState("rating");
  const [modal,    setModal]    = useState(null);

  const filtered = ALL_WORKERS
    .filter(w => {
      const catOk    = category === "All" || w.trade === category;
      const areaOk   = area === "All Areas" || w.area === area;
      const ratingOk = w.rating >= minRating;
      const priceOk  = w.price <= maxPrice;
      const availOk  = !availOnly || w.avail;
      const searchOk = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.trade.toLowerCase().includes(search.toLowerCase());
      return catOk && areaOk && ratingOk && priceOk && availOk && searchOk;
    })
    .sort((a, b) => sortBy === "rating" ? b.rating - a.rating : sortBy === "price" ? a.price - b.price : b.jobs - a.jobs);

  const clearAll = () => { setCategory("All"); setArea("All Areas"); setMinRating(0); setMaxPrice(1000); setAvailOnly(false); setSearch(""); };

  return (
    <>
      <style>
        {`
          .wk-header { padding: 28px 32px; background: ${C.white}; border-bottom: 1px solid ${C.border}; }
          .wk-main-layout { display: grid; grid-template-columns: 240px 1fr; gap: 0; }
          .wk-sidebar { background: ${C.white}; border-right: 1px solid ${C.border}; padding: 24px 20px; position: sticky; top: 64px; height: calc(100vh - 64px); overflow-y: auto; }
          .wk-main { padding: 24px; }
          .wk-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
          .wk-modal-stats { display: grid; grid-template-columns: repeat(4, 1fr); background: ${C.bg}; border-radius: 10px; overflow: hidden; margin-bottom: 20px; }
          .wk-search-box { display: flex; margin-top: 16px; border: 1.5px solid ${C.border}; border-radius: 10px; overflow: hidden; max-width: 480px; background: ${C.white}; }
          .wk-filter-groups { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }

          @media (max-width: 1024px) {
            .wk-main-layout { grid-template-columns: 200px 1fr; }
            .wk-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (max-width: 768px) {
            .wk-header { padding: 24px 20px; }
            .wk-main-layout { grid-template-columns: 1fr; display: flex; flex-direction: column; }
            .wk-sidebar { position: static; height: auto; border-right: none; border-bottom: 1px solid ${C.border}; padding: 20px 20px 10px; display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; }
            .wk-sidebar > .sidebar-head { width: 100%; margin-bottom: 4px; display: none; } /* hide filter title on mobile */
            .wk-sidebar > div.filter-block { margin-bottom: 0; padding-bottom: 0; border-bottom: none; width: calc(50% - 8px); }
            .wk-grid { grid-template-columns: 1fr; }
            .wk-main { padding: 20px; }
            .wk-modal-stats { grid-template-columns: repeat(2, 1fr); }
            .wk-modal-stats > div { border-bottom: 1px solid ${C.border}; }
            .wk-modal-stats > div:nth-child(2n) { border-right: none !important; }
            .wk-search-box { max-width: 100%; }
            .wk-filter-groups { overflow-x: auto; flex-wrap: nowrap; padding-bottom: 8px; }
            .wk-filter-groups::-webkit-scrollbar { display: none; }
            .wk-filter-groups button { white-space: nowrap; flex-shrink: 0; }
          }
          @media (max-width: 480px) {
            .wk-sidebar > div.filter-block { width: 100%; }
          }
        `}
      </style>
      <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', Arial, sans-serif", color: C.text }}>

        {/* PAGE HEADER */}
        <div className="wk-header">
          <h1 style={{ fontSize: 26, fontWeight: 800, color: C.text, marginBottom: 4 }}>Find Workers in Jodhpur</h1>
          <p style={{ fontSize: 14, color: C.textMuted }}>{filtered.length} verified workers found near you</p>

          {/* Search */}
          <div className="wk-search-box">
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or service..." style={{ flex: 1, border: "none", outline: "none", padding: "11px 14px", fontSize: 14, fontFamily: "inherit", color: C.text }} />
            {search && <button onClick={() => setSearch("")} style={{ background: "none", border: "none", padding: "0 12px", cursor: "pointer", color: C.textMuted, fontSize: 16 }}>✕</button>}
          </div>

          {/* Category tabs */}
          <div className="wk-filter-groups">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{ padding: "6px 16px", borderRadius: 100, border: `1.5px solid ${category === c ? C.primary : C.border}`, background: category === c ? C.primaryLight : C.white, color: category === c ? C.primary : C.textMid, fontSize: 13, fontWeight: category === c ? 700 : 400, cursor: "pointer", fontFamily: "inherit", transition: "all .15s" }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="wk-main-layout">

          {/* SIDEBAR */}
          <aside className="wk-sidebar">
            <div className="sidebar-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: C.text }}>Filters</span>
              <button onClick={clearAll} style={{ fontSize: 12, color: C.primary, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>Clear all</button>
            </div>

            {/* Area */}
            <div className="filter-block" style={S.filterBlock}>
              <div style={S.filterLabel}>Area</div>
              <select value={area} onChange={e => setArea(e.target.value)} style={S.select}>
                {AREAS.map(a => <option key={a}>{a}</option>)}
              </select>
            </div>

            {/* Sort */}
            <div className="filter-block" style={S.filterBlock}>
              <div style={S.filterLabel}>Sort By</div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={S.select}>
                <option value="rating">Highest Rating</option>
                <option value="price">Lowest Price</option>
                <option value="jobs">Most Experience</option>
              </select>
            </div>

            {/* Min rating */}
            <div className="filter-block" style={S.filterBlock}>
              <div style={S.filterLabel}>Minimum Rating</div>
              {[[0,"All"],[4,"4+ ★★★★"],[4.5,"4.5+ ★★★★★"]].map(([v,l]) => (
                <label key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, cursor: "pointer", fontSize: 14, color: C.textMid }}>
                  <input type="radio" checked={minRating === v} onChange={() => setMinRating(v)} style={{ accentColor: C.primary }} />
                  {l}
                </label>
              ))}
            </div>

            {/* Max price */}
            <div className="filter-block" style={S.filterBlock}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={S.filterLabel}>Max Price</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: C.primary }}>₹{maxPrice}</span>
              </div>
              <input type="range" min={100} max={1000} step={50} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: "100%", accentColor: C.primary, marginTop: 8 }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: C.textMuted, marginTop: 4 }}>
                <span>₹100</span><span>₹1000</span>
              </div>
            </div>

            {/* Avail toggle */}
            <div className="filter-block" style={S.filterBlock}>
              <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, color: C.textMid }}>
                <input type="checkbox" checked={availOnly} onChange={e => setAvailOnly(e.target.checked)} style={{ accentColor: C.primary, width: 16, height: 16 }} />
                Available right now only
              </label>
            </div>
          </aside>

          {/* GRID */}
          <main className="wk-main">
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: C.textMid, marginBottom: 8 }}>No workers found</h3>
                <p style={{ color: C.textMuted, marginBottom: 20 }}>Try changing filters or search terms</p>
                <button onClick={clearAll} style={S.primaryBtn}>Clear Filters</button>
              </div>
            ) : (
              <div className="wk-grid">
                {filtered.map(w => (
                  <div key={w.id} style={S.workerCard}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = C.primary; e.currentTarget.style.boxShadow = "0 4px 16px rgba(45,122,79,0.1)"; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}
                  >
                    {/* Card header */}
                    <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14, paddingBottom: 14, borderBottom: `1px solid ${C.border}` }}>
                      <div style={{ width: 48, height: 48, borderRadius: 12, background: C.primaryLight, color: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, flexShrink: 0 }}>{w.init}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 2 }}>{w.name}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: C.primary, background: C.primaryLight, padding: "2px 8px", borderRadius: 100 }}>{w.trade}</span>
                          <span style={{ fontSize: 12, color: w.avail ? "#16a34a" : C.textMuted, fontWeight: 600 }}>{w.avail ? "🟢 Available" : "🔴 Busy"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 0, marginBottom: 14, background: C.bg, borderRadius: 8, overflow: "hidden" }}>
                      {[["⭐ " + w.rating, "Rating"], [w.jobs, "Jobs Done"], ["₹" + w.price, "Starting"]].map(([v, k]) => (
                        <div key={k} style={{ padding: "10px 0", textAlign: "center", borderRight: k !== "Starting" ? `1px solid ${C.border}` : "none" }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: C.text }}>{v}</div>
                          <div style={{ fontSize: 11, color: C.textMuted, marginTop: 2 }}>{k}</div>
                        </div>
                      ))}
                    </div>

                    {/* Location + skills */}
                    <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 10 }}>📍 {w.area}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                      {w.skills.slice(0, 3).map(sk => (
                        <span key={sk} style={{ fontSize: 11, padding: "3px 9px", borderRadius: 6, background: C.bg, border: `1px solid ${C.border}`, color: C.textMid }}>{sk}</span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div style={{ display: "flex", gap: 8 }}>
                      <button onClick={() => setModal(w)} style={{ ...S.outlineBtn, flex: 1, fontSize: 13, padding: "9px 0" }}>View Profile</button>
                      <button onClick={() => navigate("/booking")} style={{ ...S.primaryBtn, flex: 1, fontSize: 13, padding: "9px 0" }}>Book Now</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>

        {/* MODAL */}
        {modal && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => { if (e.target === e.currentTarget) setModal(null); }}>
            <div style={{ background: C.white, borderRadius: 16, width: 560, maxWidth: "100%", maxHeight: "88vh", overflowY: "auto", padding: 28, position: "relative" }}>
              {/* Modal header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                  <div style={{ width: 60, height: 60, borderRadius: 14, background: C.primaryLight, color: C.primary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 800 }}>{modal.init}</div>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>{modal.name}</div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.primary, background: C.primaryLight, padding: "3px 10px", borderRadius: 100 }}>{modal.trade}</span>
                    <div style={{ fontSize: 13, color: C.textMuted, marginTop: 4 }}>📍 {modal.area} · {modal.avail ? "🟢 Available" : "🔴 Busy"}</div>
                  </div>
                </div>
                <button onClick={() => setModal(null)} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8, width: 32, height: 32, cursor: "pointer", fontSize: 16, color: C.textMuted }}>✕</button>
              </div>

              {/* Stats */}
              <div className="wk-modal-stats">
                {[["⭐ " + modal.rating,"Rating"],[modal.jobs,"Jobs Done"],["₹" + modal.price,"Starting"],["4yr+","Exp"]].map(([v,k],i) => (
                  <div key={k} style={{ padding: "14px 0", textAlign: "center", borderRight: i<3?`1px solid ${C.border}`:"none" }}>
                    <div style={{ fontSize: 18, fontWeight: 700, color: C.text }}>{v}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, marginTop: 3 }}>{k}</div>
                  </div>
                ))}
              </div>

              {/* About */}
              <div style={{ marginBottom: 18 }}>
                <div style={S.modalSecTitle}>About</div>
                <p style={{ fontSize: 14, color: C.textMid, lineHeight: 1.7 }}>{modal.bio}</p>
              </div>

              {/* Skills */}
              <div style={{ marginBottom: 18 }}>
                <div style={S.modalSecTitle}>Skills</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {modal.skills.map(sk => <span key={sk} style={{ fontSize: 13, padding: "5px 12px", borderRadius: 8, background: C.bg, border: `1px solid ${C.border}`, color: C.textMid }}>{sk}</span>)}
                </div>
              </div>

              {/* Reviews */}
              <div style={{ marginBottom: 24 }}>
                <div style={S.modalSecTitle}>Customer Reviews</div>
                {modal.reviews.map((r, i) => (
                  <div key={i} style={{ background: C.bg, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 14px", marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{r.name}</span>
                      <span style={{ color: "#F59E0B", fontSize: 13 }}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</span>
                    </div>
                    <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.6 }}>{r.text}</p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => { setModal(null); navigate("/booking"); }} style={{ ...S.primaryBtn, flex: 1, padding: "12px 0", fontSize: 15 }}>Book This Worker</button>
                <button style={{ ...S.outlineBtn, padding: "12px 20px", fontSize: 15 }}>💬 Chat</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

const S = {
  primaryBtn:    { padding: "9px 20px", borderRadius: 8, border: "none", background: "#2D7A4F", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" },
  outlineBtn:    { padding: "9px 16px", borderRadius: 8, border: "1.5px solid #E0DED8", background: "#fff", color: "#4A4A4A", fontSize: 14, cursor: "pointer", fontFamily: "inherit" },
  filterBlock:   { marginBottom: 22, paddingBottom: 22, borderBottom: "1px solid #E0DED8" },
  filterLabel:   { fontSize: 12, fontWeight: 700, color: "#7A7A7A", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 },
  select:        { width: "100%", padding: "9px 12px", borderRadius: 8, border: "1.5px solid #E0DED8", fontSize: 14, fontFamily: "inherit", color: "#1A1A1A", background: "#fff", cursor: "pointer" },
  workerCard:    { background: "#fff", border: "1.5px solid #E0DED8", borderRadius: 12, padding: 20, transition: "border-color .2s, box-shadow .2s" },
  modalSecTitle: { fontSize: 12, fontWeight: 700, color: "#7A7A7A", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 10 },
};
