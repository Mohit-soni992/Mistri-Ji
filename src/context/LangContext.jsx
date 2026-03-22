import { createContext, useContext, useState, useEffect } from "react";

// ── All app text in both languages ──────────────────────
export const TRANSLATIONS = {
  en: {
    // Navbar
    nav_find:       "Find Workers",
    nav_bookings:   "My Bookings",
    nav_worker:     "Worker Login",
    nav_book:       "Book Now",
    nav_brand:      "MistriJi",
    nav_city:       "· Jodhpur",

    // Hero
    hero_badge:     "Available Now in Jodhpur",
    hero_title1:    "Find Skilled Workers",
    hero_title2:    "Near You, Right Now",
    hero_sub:       "Electrician, plumber, carpenter and more — all verified, rated and ready to work in Jodhpur.",
    hero_placeholder:"e.g. electrician, plumber, AC repair...",
    hero_search:    "Search",

    // Stats
    stat1_num:  "2,000+", stat1_label: "Jobs Done",
    stat2_num:  "500+",   stat2_label: "Verified Workers",
    stat3_num:  "4.8★",   stat3_label: "Average Rating",
    stat4_num:  "12 min", stat4_label: "Avg Response",

    // Services
    services_title: "Our Services",
    services_sub:   "All workers verified and rated by real customers in Jodhpur",

    // How it works
    hiw_title:   "How It Works",
    hiw_sub:     "Book a worker in 3 easy steps",
    hiw1_title:  "Search Service",
    hiw1_desc:   "Choose what work you need — electrician, plumber, painter and more.",
    hiw2_title:  "Pick a Worker",
    hiw2_desc:   "See verified workers nearby with ratings, price and reviews.",
    hiw3_title:  "Job Done!",
    hiw3_desc:   "Worker arrives, completes the job. Pay by cash or UPI.",

    // Trust
    trust_title:  "Why Trust MistriJi?",
    trust_sub:    "Built for the people of Jodhpur",
    trust1_title: "Verified Workers",   trust1_desc: "Every worker is ID verified before joining.",
    trust2_title: "Rated & Reviewed",   trust2_desc: "Real ratings from real customers after every job.",
    trust3_title: "Fair Pricing",       trust3_desc: "Transparent pricing. No hidden charges. Pay after work.",
    trust4_title: "Safe & Secure",      trust4_desc: "Your details are private and protected.",
    trust5_title: "24/7 Support",       trust5_desc: "Call us anytime. We resolve issues quickly.",
    trust6_title: "Fast Response",      trust6_desc: "Most workers respond within 15 minutes.",

    // CTA
    cta_title:   "Need a Worker Today?",
    cta_sub:     "500+ verified mistri ready in Jodhpur. Book in under 2 minutes.",
    cta_btn1:    "Book a Worker →",
    cta_btn2:    "Browse Workers",

    // Footer
    footer_copy: "© 2025 MistriJi · All rights reserved",

    // Services list
    svc1: "Electrician", svc1_h: "बिजली मिस्त्री", svc1_d: "Wiring, fan, switches, inverter",
    svc2: "Plumber",     svc2_h: "पाइप मिस्त्री",  svc2_d: "Pipe, tap, motor, drain",
    svc3: "Carpenter",   svc3_h: "बढ़ई",            svc3_d: "Furniture, door, window",
    svc4: "Painter",     svc4_h: "पेंटर",           svc4_d: "Wall paint, whitewash",
    svc5: "AC Repair",   svc5_h: "AC मिस्त्री",     svc5_d: "Service, gas refill, install",
    svc6: "Mason",       svc6_h: "राज मिस्त्री",    svc6_d: "Plaster, tiles, flooring",
    svc7: "Welder",      svc7_h: "वेल्डर",          svc7_d: "Gate, grill, railing",
    svc8: "Cooler/Fan",  svc8_h: "कूलर मिस्त्री",  svc8_d: "Service, pad, motor repair",

    // Workers page
    workers_title:  "Find Workers in Jodhpur",
    workers_found:  "verified workers found near you",
    workers_search: "Search by name or service...",
    workers_filter: "Filters",
    workers_clear:  "Clear all",
    workers_area:   "Area",
    workers_sort:   "Sort By",
    workers_rating: "Minimum Rating",
    workers_price:  "Max Price",
    workers_avail:  "Available right now only",
    workers_all:    "All",
    workers_none:   "No workers found",
    workers_none_sub:"Try changing filters or search terms",
    workers_clear2: "Clear Filters",
    workers_view:   "View Profile",
    workers_book:   "Book Now",
    sort_rating:    "Highest Rating",
    sort_price:     "Lowest Price",
    sort_jobs:      "Most Experience",

    // Booking
    book_step1:     "What service do you need?",
    book_step2:     "When do you need the worker?",
    book_step3:     "Where should the worker come?",
    book_step4:     "Confirm Your Booking",
    book_desc:      "Describe the work (optional)",
    book_desc_ph:   "E.g. Fan wiring is broken, 2 rooms need work...",
    book_date:      "Select Date",
    book_time:      "Select Time Slot",
    book_duration:  "Estimated Duration",
    book_name:      "Full Name *",
    book_phone:     "Mobile Number *",
    book_house:     "House / Flat No. *",
    book_street:    "Street / Mohalla",
    book_landmark:  "Landmark (optional)",
    book_pin:       "Pincode",
    book_area:      "Area / Colony *",
    book_payment:   "Payment Mode",
    book_prev:      "← Previous",
    book_confirm:   "✓ Confirm Booking",
    book_next:      "Next",
    book_success:   "Booking Confirmed!",
    book_success_sub:"Your worker will be assigned shortly.",
    book_today:     "Today",
    book_tomorrow:  "Tomorrow",
    book_onwards:   "onwards",

    // Dashboard
    dash_total:     "Total Bookings",
    dash_completed: "Completed",
    dash_ongoing:   "Ongoing",
    dash_upcoming:  "Upcoming",
    dash_active:    "Active Booking",
    dash_track:     "📍 Track Worker",
    dash_chat:      "💬 Chat",
    dash_new:       "+ New Booking",
    dash_overview:  "Overview",
    dash_bookings:  "My Bookings",
    dash_track_tab: "Track Worker",
    dash_profile:   "My Profile",
    dash_save:      "Save Changes",
    dash_saved:     "✓ Saved!",

    // Worker dashboard
    w_online:       "🟢 Online — customers can book you",
    w_offline:      "⚫ Offline — not accepting bookings",
    w_avail:        "Availability",
    w_earned:       "Total Earned",
    w_week:         "This Week",
    w_jobs:         "Jobs Done",
    w_active:       "Active Job",
    w_call:         "📞 Call Customer",
    w_complete:     "✓ Mark Complete",
    w_accept:       "✓ Accept",
    w_decline:      "✗ Decline",
    w_requests:     "new requests waiting",
    w_jobs_tab:     "My Jobs",
    w_earnings:     "Earnings",
    w_req_tab:      "Requests",
  },

  hi: {
    // Navbar
    nav_find:       "मिस्त्री खोजें",
    nav_bookings:   "मेरी बुकिंग",
    nav_worker:     "मिस्त्री लॉगिन",
    nav_book:       "अभी बुक करें",
    nav_brand:      "मिस्त्रीजी",
    nav_city:       "· जोधपुर",

    // Hero
    hero_badge:     "जोधपुर में अभी उपलब्ध",
    hero_title1:    "कुशल मिस्त्री खोजें",
    hero_title2:    "अभी, आपके पास",
    hero_sub:       "इलेक्ट्रीशियन, प्लंबर, कारपेंटर और भी — सभी वेरिफाइड, रेटेड और काम के लिए तैयार।",
    hero_placeholder:"जैसे — इलेक्ट्रीशियन, प्लंबर, AC रिपेयर...",
    hero_search:    "खोजें",

    // Stats
    stat1_num:  "2,000+", stat1_label: "काम पूरे हुए",
    stat2_num:  "500+",   stat2_label: "वेरिफाइड मिस्त्री",
    stat3_num:  "4.8★",   stat3_label: "औसत रेटिंग",
    stat4_num:  "12 मिनट",stat4_label: "औसत रिस्पॉन्स",

    // Services
    services_title: "हमारी सेवाएं",
    services_sub:   "सभी मिस्त्री जोधपुर के असली ग्राहकों द्वारा वेरिफाइड और रेटेड",

    // How it works
    hiw_title:   "कैसे काम करता है?",
    hiw_sub:     "3 आसान स्टेप में मिस्त्री बुक करें",
    hiw1_title:  "सेवा खोजें",
    hiw1_desc:   "जो काम चाहिए वो चुनें — इलेक्ट्रीशियन, प्लंबर, पेंटर और भी।",
    hiw2_title:  "मिस्त्री चुनें",
    hiw2_desc:   "पास के वेरिफाइड मिस्त्री देखें — रेटिंग, कीमत और रिव्यू के साथ।",
    hiw3_title:  "काम हो गया!",
    hiw3_desc:   "मिस्त्री आएगा, काम करेगा। कैश या UPI से भुगतान करें।",

    // Trust
    trust_title:  "मिस्त्रीजी पर भरोसा क्यों?",
    trust_sub:    "जोधपुर के लोगों के लिए बनाया गया",
    trust1_title: "वेरिफाइड मिस्त्री",   trust1_desc: "हर मिस्त्री की ID वेरिफिकेशन जरूरी है।",
    trust2_title: "रेटिंग और रिव्यू",     trust2_desc: "हर काम के बाद असली ग्राहकों की रेटिंग।",
    trust3_title: "उचित कीमत",            trust3_desc: "पारदर्शी कीमत। कोई छुपा शुल्क नहीं।",
    trust4_title: "सुरक्षित",             trust4_desc: "आपकी जानकारी पूरी तरह सुरक्षित है।",
    trust5_title: "24/7 सहायता",          trust5_desc: "कभी भी कॉल करें। हम मदद करेंगे।",
    trust6_title: "तेज़ रिस्पॉन्स",       trust6_desc: "ज़्यादातर मिस्त्री 15 मिनट में जवाब देते हैं।",

    // CTA
    cta_title:   "आज मिस्त्री चाहिए?",
    cta_sub:     "जोधपुर में 500+ वेरिफाइड मिस्त्री तैयार हैं। 2 मिनट में बुक करें।",
    cta_btn1:    "मिस्त्री बुक करें →",
    cta_btn2:    "मिस्त्री देखें",

    // Footer
    footer_copy: "© 2025 मिस्त्रीजी · सर्वाधिकार सुरक्षित",

    // Services list
    svc1: "इलेक्ट्रीशियन", svc1_h: "बिजली मिस्त्री", svc1_d: "वायरिंग, पंखा, स्विच, इन्वर्टर",
    svc2: "प्लंबर",        svc2_h: "पाइप मिस्त्री",  svc2_d: "पाइप, नल, मोटर, नाली",
    svc3: "बढ़ई",           svc3_h: "कारपेंटर",       svc3_d: "फर्नीचर, दरवाज़ा, खिड़की",
    svc4: "पेंटर",         svc4_h: "रंगाई",           svc4_d: "दीवार पेंट, सफेदी",
    svc5: "AC रिपेयर",     svc5_h: "AC मिस्त्री",     svc5_d: "सर्विस, गैस, इंस्टॉलेशन",
    svc6: "राज मिस्त्री",  svc6_h: "मेसन",            svc6_d: "प्लास्टर, टाइल्स, फ्लोरिंग",
    svc7: "वेल्डर",        svc7_h: "लोहार",           svc7_d: "गेट, ग्रिल, रेलिंग",
    svc8: "कूलर/पंखा",    svc8_h: "कूलर मिस्त्री",  svc8_d: "सर्विस, पैड, मोटर रिपेयर",

    // Workers page
    workers_title:  "जोधपुर में मिस्त्री खोजें",
    workers_found:  "वेरिफाइड मिस्त्री मिले",
    workers_search: "नाम या काम से खोजें...",
    workers_filter: "फ़िल्टर",
    workers_clear:  "सब हटाएं",
    workers_area:   "क्षेत्र",
    workers_sort:   "क्रमबद्ध करें",
    workers_rating: "न्यूनतम रेटिंग",
    workers_price:  "अधिकतम कीमत",
    workers_avail:  "अभी उपलब्ध",
    workers_all:    "सभी",
    workers_none:   "कोई मिस्त्री नहीं मिला",
    workers_none_sub:"फ़िल्टर बदलें या खोज हटाएं",
    workers_clear2: "फ़िल्टर हटाएं",
    workers_view:   "प्रोफाइल देखें",
    workers_book:   "अभी बुक करें",
    sort_rating:    "सबसे ज़्यादा रेटिंग",
    sort_price:     "सबसे कम कीमत",
    sort_jobs:      "सबसे ज़्यादा अनुभव",

    // Booking
    book_step1:     "आपको कौनसा काम चाहिए?",
    book_step2:     "मिस्त्री कब चाहिए?",
    book_step3:     "मिस्त्री कहाँ आए?",
    book_step4:     "बुकिंग कन्फर्म करें",
    book_desc:      "काम की जानकारी दें (वैकल्पिक)",
    book_desc_ph:   "जैसे — पंखे की वायरिंग खराब है, 2 कमरों में काम करना है...",
    book_date:      "तारीख चुनें",
    book_time:      "समय चुनें",
    book_duration:  "अनुमानित समय",
    book_name:      "पूरा नाम *",
    book_phone:     "मोबाइल नंबर *",
    book_house:     "घर / फ्लैट नंबर *",
    book_street:    "गली / मोहल्ला",
    book_landmark:  "लैंडमार्क (वैकल्पिक)",
    book_pin:       "पिनकोड",
    book_area:      "क्षेत्र / कॉलोनी *",
    book_payment:   "भुगतान का तरीका",
    book_prev:      "← पिछला",
    book_confirm:   "✓ बुकिंग कन्फर्म करें",
    book_next:      "आगे",
    book_success:   "बुकिंग कन्फर्म हो गई!",
    book_success_sub:"जल्द ही एक वेरिफाइड मिस्त्री मिलेगा।",
    book_today:     "आज",
    book_tomorrow:  "कल",
    book_onwards:   "से शुरू",

    // Dashboard
    dash_total:     "कुल बुकिंग",
    dash_completed: "पूरे हुए",
    dash_ongoing:   "चल रहे",
    dash_upcoming:  "आने वाले",
    dash_active:    "सक्रिय बुकिंग",
    dash_track:     "📍 मिस्त्री ट्रैक करें",
    dash_chat:      "💬 चैट करें",
    dash_new:       "+ नई बुकिंग",
    dash_overview:  "सारांश",
    dash_bookings:  "मेरी बुकिंग",
    dash_track_tab: "मिस्त्री ट्रैक करें",
    dash_profile:   "मेरी प्रोफाइल",
    dash_save:      "सेव करें",
    dash_saved:     "✓ सेव हो गया!",

    // Worker dashboard
    w_online:       "🟢 ऑनलाइन — ग्राहक बुक कर सकते हैं",
    w_offline:      "⚫ ऑफलाइन — बुकिंग स्वीकार नहीं",
    w_avail:        "उपलब्धता",
    w_earned:       "कुल कमाई",
    w_week:         "इस हफ्ते",
    w_jobs:         "काम पूरे",
    w_active:       "सक्रिय काम",
    w_call:         "📞 ग्राहक को कॉल करें",
    w_complete:     "✓ काम पूरा करें",
    w_accept:       "✓ स्वीकार करें",
    w_decline:      "✗ मना करें",
    w_requests:     "नई रिक्वेस्ट इंतज़ार में हैं",
    w_jobs_tab:     "मेरे काम",
    w_earnings:     "कमाई",
    w_req_tab:      "रिक्वेस्ट",
  },
};

// ── Context ──────────────────────────────────────────
const LangContext = createContext();

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("mistriji_lang") || "en");

  const toggle = () => {
    const next = lang === "en" ? "hi" : "en";
    setLang(next);
    localStorage.setItem("mistriji_lang", next);
  };

  const t = (key) => TRANSLATIONS[lang][key] || TRANSLATIONS["en"][key] || key;

  return (
    <LangContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
