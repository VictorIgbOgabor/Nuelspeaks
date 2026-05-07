import { useState } from "react";

const ORANGE = "#F26522";
const ORANGE_DARK = "#D4541A";
const ORANGE_LIGHT = "#FFF0E8";
const DARK = "#1A1A2E";
const GRAY = "#6B7280";
const LIGHT_GRAY = "#F9FAFB";

const projects = [
  {
    id: 1,
    category: "Healthcare",
    title: "MediConnect Platform",
    description: "A unified telemedicine platform connecting 50,000+ patients with certified doctors across 12 regions.",
    tags: ["Health Tech", "Mobile", "API"],
    year: "2024",
    team: [
      { name: "Amara Diallo", role: "Lead Developer", img: "https://randomuser.me/api/portraits/women/44.jpg" },
      { name: "Kofi Mensah", role: "UX Designer", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    ],
    stats: { value: "50K+", label: "Patients Served" },
    color: "#4CAF50",
    icon: "🏥",
    featured: true,
  },
  {
    id: 2,
    category: "Transport",
    title: "UrbanMove Logistics",
    description: "Smart urban delivery and transport management system deployed across 8 major cities.",
    tags: ["Logistics", "IoT", "Dashboard"],
    year: "2024",
    team: [
      { name: "Fatima Nkosi", role: "Project Manager", img: "https://randomuser.me/api/portraits/women/68.jpg" },
      { name: "Samuel Osei", role: "Backend Dev", img: "https://randomuser.me/api/portraits/men/75.jpg" },
    ],
    stats: { value: "8 Cities", label: "Deployed In" },
    color: "#2196F3",
    icon: "🚗",
    featured: true,
  },
  {
    id: 3,
    category: "Construction",
    title: "BuildSmart Pro",
    description: "End-to-end construction project management software reducing costs by 30% for mid-size contractors.",
    tags: ["SaaS", "B2B", "Analytics"],
    year: "2023",
    team: [
      { name: "Robert Fox", role: "Architect", img: "https://randomuser.me/api/portraits/men/45.jpg" },
      { name: "Annette Black", role: "Engineer", img: "https://randomuser.me/api/portraits/women/29.jpg" },
    ],
    stats: { value: "30%", label: "Cost Reduction" },
    color: "#FF9800",
    icon: "🏗️",
    featured: false,
  },
  {
    id: 4,
    category: "Beauty & Wellness",
    title: "GlowBook App",
    description: "Booking and discovery platform for beauty professionals, growing to 15,000 active service providers.",
    tags: ["Marketplace", "Mobile", "Payments"],
    year: "2023",
    team: [
      { name: "Yemi Adeyemi", role: "Product Lead", img: "https://randomuser.me/api/portraits/women/55.jpg" },
      { name: "Theo Bernard", role: "Full Stack", img: "https://randomuser.me/api/portraits/men/22.jpg" },
    ],
    stats: { value: "15K+", label: "Providers" },
    color: "#E91E63",
    icon: "💆",
    featured: false,
  },
  {
    id: 5,
    category: "Restaurant",
    title: "TableFlow POS",
    description: "Cloud-based restaurant management and POS system trusted by 2,000+ restaurants across West Africa.",
    tags: ["POS", "Cloud", "Analytics"],
    year: "2023",
    team: [
      { name: "Nadia Traoré", role: "Designer", img: "https://randomuser.me/api/portraits/women/38.jpg" },
      { name: "Marcus Wills", role: "Dev Lead", img: "https://randomuser.me/api/portraits/men/60.jpg" },
    ],
    stats: { value: "2K+", label: "Restaurants" },
    color: "#9C27B0",
    icon: "🍽️",
    featured: false,
  },
  {
    id: 6,
    category: "Education",
    title: "LearnHub LMS",
    description: "Adaptive learning management system supporting 200+ schools with offline-first mobile access.",
    tags: ["EdTech", "Offline-First", "Mobile"],
    year: "2022",
    team: [
      { name: "Chioma Eze", role: "Tech Lead", img: "https://randomuser.me/api/portraits/women/12.jpg" },
      { name: "Ibrahim Sow", role: "Data Engineer", img: "https://randomuser.me/api/portraits/men/15.jpg" },
    ],
    stats: { value: "200+", label: "Schools" },
    color: "#00BCD4",
    icon: "📚",
    featured: false,
  },
];

const categories = ["All", "Healthcare", "Transport", "Construction", "Beauty & Wellness", "Restaurant", "Education"];

const teamMembers = [
  { name: "Amara Diallo", role: "CEO & Co-Founder", img: "https://randomuser.me/api/portraits/women/44.jpg", projects: 12 },
  { name: "Kofi Mensah", role: "CTO", img: "https://randomuser.me/api/portraits/men/32.jpg", projects: 18 },
  { name: "Fatima Nkosi", role: "Head of Design", img: "https://randomuser.me/api/portraits/women/68.jpg", projects: 15 },
  { name: "Samuel Osei", role: "Lead Engineer", img: "https://randomuser.me/api/portraits/men/75.jpg", projects: 20 },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeNav, setActiveNav] = useState("Home");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filtered = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);
  const featured = projects.filter(p => p.featured);

  const navItems = ["Home", "Projects", "Team", "Services"];

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: "#FAFAFA", minHeight: "100vh", color: DARK }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .card-hover { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(242,101,34,0.15) !important; }
        .pill-btn { transition: all 0.2s ease; cursor: pointer; border: none; }
        .pill-btn:hover { background: ${ORANGE} !important; color: white !important; }
        .nav-item { transition: all 0.2s ease; cursor: pointer; }
        .see-btn { transition: all 0.2s ease; }
        .see-btn:hover { background: ${ORANGE_DARK} !important; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; }
        .stat-pill { background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 6px 14px; border-radius: 20px; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-thumb { background: ${ORANGE}; border-radius: 4px; }
        .shimmer { background: linear-gradient(135deg, ${ORANGE} 0%, #FF9A3C 50%, ${ORANGE} 100%); background-size: 200% 200%; animation: shimmer 3s ease infinite; }
        @keyframes shimmer { 0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation: fadeUp 0.5s ease forwards; }
      `}</style>

      {/* Header */}
      <header style={{ background: "white", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: ORANGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "white", fontWeight: 900, fontSize: 18, fontFamily: "'Playfair Display', serif" }}>A</span>
          </div>
          <span style={{ fontWeight: 900, fontSize: 20, letterSpacing: -0.5, color: DARK }}>Allora<span style={{ color: ORANGE }}>.</span></span>
        </div>

        <nav style={{ display: "flex", gap: 4 }}>
          {navItems.map(item => (
            <button key={item} onClick={() => setActiveNav(item)} className="nav-item" style={{
              padding: "8px 16px", borderRadius: 20, border: "none", fontSize: 14, fontWeight: 700,
              background: activeNav === item ? ORANGE : "transparent",
              color: activeNav === item ? "white" : GRAY,
              fontFamily: "'Nunito', sans-serif",
            }}>{item}</button>
          ))}
        </nav>

        <button style={{ background: ORANGE, color: "white", border: "none", borderRadius: 20, padding: "9px 20px", fontWeight: 800, fontSize: 13, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
          Contact Us
        </button>
      </header>

      {/* Hero Banner */}
      <div style={{ margin: "24px 24px 0", borderRadius: 24, overflow: "hidden", position: "relative" }} className="shimmer">
        <div style={{ padding: "48px 40px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ maxWidth: 520 }}>
            <div style={{ background: "rgba(255,255,255,0.2)", display: "inline-block", padding: "4px 14px", borderRadius: 20, marginBottom: 16 }}>
              <span style={{ color: "white", fontSize: 12, fontWeight: 700, letterSpacing: 1 }}>🏆 AWARD-WINNING STUDIO</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: "white", fontSize: 44, lineHeight: 1.1, fontWeight: 800, marginBottom: 16 }}>
              We Build Digital<br />Solutions That<br /><em>Actually Work</em>
            </h1>
            <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 15, lineHeight: 1.6, marginBottom: 28, maxWidth: 420 }}>
              From healthcare to logistics — we design, develop, and deploy technology that transforms industries across Africa and beyond.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              <button style={{ background: "white", color: ORANGE, border: "none", borderRadius: 20, padding: "12px 28px", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                View Projects →
              </button>
              <button style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "2px solid rgba(255,255,255,0.4)", borderRadius: 20, padding: "12px 24px", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                Download Profile
              </button>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { val: "6+", label: "Years Active" },
              { val: "48", label: "Projects Done" },
              { val: "12", label: "Industries" },
              { val: "98%", label: "Client Satisfaction" },
            ].map(s => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.18)", backdropFilter: "blur(10px)", borderRadius: 16, padding: "20px 24px", textAlign: "center", border: "1px solid rgba(255,255,255,0.25)" }}>
                <div style={{ color: "white", fontSize: 28, fontWeight: 900, fontFamily: "'Playfair Display', serif" }}>{s.val}</div>
                <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 12, fontWeight: 600, marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Projects */}
      <div style={{ padding: "32px 24px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 4 }}>SPOTLIGHT</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700 }}>Featured Projects</h2>
          </div>
          <button style={{ color: ORANGE, background: "none", border: `2px solid ${ORANGE}`, borderRadius: 20, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>See All</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {featured.map(p => (
            <div key={p.id} className="card-hover" onMouseEnter={() => setHoveredProject(p.id)} onMouseLeave={() => setHoveredProject(null)}
              style={{ borderRadius: 20, overflow: "hidden", background: "white", boxShadow: "0 4px 20px rgba(0,0,0,0.07)", cursor: "pointer" }}>
              {/* Card top */}
              <div style={{ background: `linear-gradient(135deg, ${p.color}22, ${p.color}44)`, padding: "28px 24px", position: "relative" }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{p.icon}</div>
                <span style={{ background: p.color, color: "white", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20, letterSpacing: 0.5 }}>{p.category}</span>
                <div style={{ position: "absolute", top: 16, right: 16, background: "white", borderRadius: 12, padding: "4px 10px" }}>
                  <span style={{ color: GRAY, fontSize: 12, fontWeight: 600 }}>{p.year}</span>
                </div>
              </div>
              {/* Card body */}
              <div style={{ padding: "20px 24px 24px" }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, color: DARK }}>{p.title}</h3>
                <p style={{ color: GRAY, fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{p.description}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
                  {p.tags.map(t => <span key={t} className="tag" style={{ background: ORANGE_LIGHT, color: ORANGE }}>{t}</span>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: -6 }}>
                    {p.team.map((m, i) => (
                      <img key={m.name} src={m.img} alt={m.name} style={{ width: 32, height: 32, borderRadius: "50%", border: "2px solid white", marginLeft: i > 0 ? -8 : 0, objectFit: "cover" }} />
                    ))}
                    <span style={{ color: GRAY, fontSize: 12, fontWeight: 600, marginLeft: 10 }}>{p.team.length} specialists</span>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: p.color, fontWeight: 900, fontSize: 18 }}>{p.stats.value}</div>
                    <div style={{ color: GRAY, fontSize: 11 }}>{p.stats.label}</div>
                  </div>
                </div>
                <button className="see-btn" style={{ width: "100%", marginTop: 16, background: ORANGE, color: "white", border: "none", borderRadius: 12, padding: "12px", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                  See Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Projects */}
      <div style={{ padding: "32px 24px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div>
            <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 4 }}>OUR WORK</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700 }}>All Projects</h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 18 }}>⚙️</span>
            <span style={{ color: GRAY, fontSize: 13, fontWeight: 600 }}>Filter</span>
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className="pill-btn" style={{
              padding: "8px 18px", borderRadius: 20, fontSize: 13, fontWeight: 700,
              background: activeCategory === cat ? ORANGE : "white",
              color: activeCategory === cat ? "white" : GRAY,
              boxShadow: activeCategory === cat ? `0 4px 12px ${ORANGE}44` : "0 2px 8px rgba(0,0,0,0.06)",
              fontFamily: "'Nunito', sans-serif",
            }}>{cat}</button>
          ))}
        </div>

        {/* Project List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {filtered.map((p, idx) => (
            <div key={p.id} className="card-hover fade-up" style={{ background: "white", borderRadius: 18, padding: "20px 24px", display: "flex", alignItems: "center", gap: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.05)", animationDelay: `${idx * 0.07}s` }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: `${p.color}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>
                {p.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 800, fontSize: 16, color: DARK }}>{p.title}</span>
                  <span className="tag" style={{ background: `${p.color}22`, color: p.color }}>{p.category}</span>
                </div>
                <p style={{ color: GRAY, fontSize: 13, lineHeight: 1.5 }}>{p.description.slice(0, 80)}...</p>
                <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                  {p.tags.map(t => <span key={t} className="tag" style={{ background: ORANGE_LIGHT, color: ORANGE }}>{t}</span>)}
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ color: p.color, fontWeight: 900, fontSize: 22 }}>{p.stats.value}</div>
                <div style={{ color: GRAY, fontSize: 11, marginBottom: 12 }}>{p.stats.label}</div>
                <button className="see-btn" style={{ background: ORANGE, color: "white", border: "none", borderRadius: 10, padding: "8px 16px", fontWeight: 800, fontSize: 13, cursor: "pointer", fontFamily: "'Nunito', sans-serif", whiteSpace: "nowrap" }}>
                  See Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div style={{ padding: "32px 24px 0" }}>
        <div style={{ marginBottom: 20 }}>
          <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 4 }}>THE PEOPLE</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700 }}>All Specialists</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {teamMembers.map(m => (
            <div key={m.name} className="card-hover" style={{ background: "white", borderRadius: 18, padding: "24px 20px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
              <img src={m.img} alt={m.name} style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: `3px solid ${ORANGE}`, marginBottom: 12 }} />
              <div style={{ fontWeight: 800, fontSize: 15, color: DARK, marginBottom: 4 }}>{m.name}</div>
              <div style={{ color: GRAY, fontSize: 12, fontWeight: 600, marginBottom: 14 }}>{m.role}</div>
              <div style={{ background: ORANGE_LIGHT, borderRadius: 10, padding: "6px 0", marginBottom: 14 }}>
                <span style={{ color: ORANGE, fontWeight: 800, fontSize: 13 }}>{m.projects} Projects</span>
              </div>
              <button className="see-btn" style={{ width: "100%", background: ORANGE, color: "white", border: "none", borderRadius: 10, padding: "10px", fontWeight: 800, fontSize: 13, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
                See Details
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Services Banner */}
      <div style={{ margin: "32px 24px", borderRadius: 24, background: DARK, padding: "36px 32px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -30, right: -30, width: 160, height: 160, borderRadius: "50%", background: `${ORANGE}22` }} />
        <div style={{ position: "absolute", bottom: -20, left: 40, width: 100, height: 100, borderRadius: "50%", background: `${ORANGE}15` }} />
        <p style={{ color: ORANGE, fontWeight: 800, fontSize: 12, letterSpacing: 1, marginBottom: 8 }}>READY TO BUILD?</p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: "white", fontSize: 30, lineHeight: 1.2, marginBottom: 12 }}>
          Let's Turn Your<br />Idea Into Reality
        </h2>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, marginBottom: 24, maxWidth: 320 }}>
          Join 48+ organizations we've helped build transformative digital products.
        </p>
        <button style={{ background: ORANGE, color: "white", border: "none", borderRadius: 20, padding: "12px 28px", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "'Nunito', sans-serif" }}>
          Start a Project →
        </button>
      </div>

      {/* Bottom Nav */}
      <nav style={{ position: "sticky", bottom: 0, background: "white", borderTop: "1px solid #F0F0F0", padding: "12px 0 20px", display: "flex", justifyContent: "space-around" }}>
        {[
          { label: "Home", icon: "🏠" },
          { label: "History", icon: "🕐" },
          { label: "Services", icon: "⚡" },
          { label: "Account", icon: "👤" },
        ].map(item => {
          const isActive = item.label === "Home";
          return (
            <button key={item.label} style={{ background: "none", border: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer", fontFamily: "'Nunito', sans-serif", padding: "0 12px" }}>
              <div style={{ width: 40, height: 40, borderRadius: 14, background: isActive ? ORANGE : ORANGE_LIGHT, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                {item.icon}
              </div>
              <span style={{ fontSize: 11, fontWeight: 700, color: isActive ? ORANGE : GRAY }}>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
