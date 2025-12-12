"use client";
import React, { useState, useEffect } from "react";

export default function RitualHub() {
  // theme: "light" | "darkA" | "darkB" | "ritualC"
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  // run once: inject Manrope + animations + theme CSS
  useEffect(() => {
    // inject font + base styles + theme vars
    const style = document.createElement("style");
    style.id = "ritualhub-styles";
    style.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap');

      :root {
        --transition: 200ms ease;
        --radius: 12px;
        --card-shadow: 0 6px 18px rgba(10,10,10,0.06);
      }

      /* Theme variables (defaults = light) */
      [data-theme="light"]{
        --bg: #ffffff;
        --surface: #ffffff;
        --muted: #6b7280;
        --text: #0b1220;
        --card: #ffffff;
        --border: #e6e6e6;
        --accent: #f6d94a; /* Ritual yellow accent */
        --overlay: rgba(0,0,0,0.35);
      }

      /* Theme A: Pure Black */
      [data-theme="darkA"]{
        --bg: #000000;
        --surface: #060606;
        --muted: #9aa0a6;
        --text: #ffffff;
        --card: #0a0a0a;
        --border: #161616;
        --accent: #f6d94a;
        --overlay: rgba(0,0,0,0.45);
      }

      /* Theme B: Soft Dark Gray */
      [data-theme="darkB"]{
        --bg: #111111;
        --surface: #141414;
        --muted: #c1c6cc;
        --text: #f3f4f6;
        --card: #1a1a1a;
        --border: #1f1f1f;
        --accent: #f6d94a;
        --overlay: rgba(0,0,0,0.4);
      }

      /* Theme C2: Ritual Purple (selected) */
      [data-theme="ritualC"]{
        --bg: #1c1938;
        --surface: linear-gradient(180deg, #201b3a 0%, #15122b 100%);
        --muted: #b9b5d4;
        --text: #f6f3ff;
        --card: #232033;
        --border: #2b2740;
        --accent: #ffd94d;
        --overlay: rgba(6,6,20,0.45);
      }

      html, body, #root {
        height: 100%;
        margin: 0;
        background: var(--bg);
        color: var(--text);
        font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      /* container defaults */
      .ritual-container {
        min-height: 100vh;
        background: var(--bg);
        transition: background var(--transition), color var(--transition);
      }

      header.ritual-header{
        transition: background var(--transition), border-color var(--transition);
        border-bottom: 1px solid var(--border);
        background: color-mix(in srgb, var(--bg) 90%, transparent);
        backdrop-filter: blur(6px);
      }

      .logo-pill {
        width: 38px; height: 38px; border-radius: 999px;
        display:flex; align-items:center; justify-content:center;
        background: var(--accent); color: #000; font-weight:700;
      }

      h1, h2, h3 { transition: color var(--transition); }

      /* cards */
      .card {
        background: var(--card);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        box-shadow: var(--card-shadow);
        transition: transform 220ms ease, box-shadow 220ms ease, background var(--transition), border-color var(--transition);
      }
      .card:hover { transform: translateY(-6px); box-shadow: 0 12px 30px rgba(2,6,23,0.12); }

      /* small / compact sizes */
      .text-sm { font-size: 0.85rem; }
      .text-base { font-size: 0.95rem; }
      .text-lg { font-size: 1.02rem; }
      .title-xl { font-size: 1.6rem; }
      .title-2xl { font-size: 2.1rem; }

      /* avatar */
      .avatar-sm { width: 72px; height: 72px; border-radius: 999px; object-fit: cover; }

      /* hero sizing */
      .hero { height: 64vh; min-height: 360px; max-height: 820px; border-radius: 14px; overflow: hidden; }

      /* animations */
      @keyframes fadeIn { from { opacity: 0; transform: translateY(8px);} to { opacity:1; transform: translateY(0);} }
      .animate-fadeIn { animation: fadeIn 0.56s ease-out both; }
      @keyframes fadeInDelay { from { opacity: 0; transform: translateY(10px);} to { opacity:1; transform: translateY(0);} }
      .animate-fadeInDelay { animation: fadeInDelay 0.82s ease-out both; }
      @keyframes slideDown { from { opacity: 0; transform: translateY(-8px);} to { opacity:1; transform: translateY(0);} }
      .animate-slideDown { animation: slideDown 0.28s ease-out both; }

      /* responsive */
      @media (max-width: 768px) {
        .title-2xl { font-size: 1.25rem; }
        .title-xl { font-size: 1rem; }
        .hero { height: 50vh; min-height: 260px; }
      }

      /* small utility */
      .muted { color: var(--muted); }
      .accent { color: var(--accent); }
      .accent-bg { background: var(--accent); }

      /* theme toggle button */
      .theme-btn {
        border-radius: 10px;
        padding: 6px 10px;
        font-weight: 600;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);

    // apply initial theme from localStorage / system
    const stored = localStorage.getItem("ritual_theme");
    if (stored) setTheme(stored);
    else {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTheme(prefersDark ? "darkB" : "light");
    }

    return () => {
      // don't remove style on unmount (keeps working during SPA nav). optional cleanup omitted.
    };
  }, []);

  // Apply data-theme on root container (body not needed)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme === "ritualC" ? "ritualC" : theme);
    try {
      localStorage.setItem("ritual_theme", theme);
    } catch (e) {}
  }, [theme]);

  // small team + product data
  const team = [
    { name: "Niraj Pant", role: "Co-founder", img: "/0.jpg", twitter: "https://twitter.com/niraj" },
    { name: "Akilesh Potti", role: "Co-founder", img: "/1.jpg", twitter: "https://twitter.com/akileshpotti" },
    { name: "Val Alexander", role: "Core Team", img: "/core.jpg", twitter: "https://x.com/bunsdev?s=21" },
    { name: "Josh Simenhoff", role: "Community Growth", img: "/2.jpg", twitter: "https://x.com/joshsimenhoff?s=21" },
    { name: "Jez (Ritual)", role: "Technical Moderator", img: "/3.jpg", twitter: "https://x.com/jez_cryptoz?s=21" },
    { name: "Stefan", role: "Moderator", img: "/4.jpg", twitter: "https://x.com/0xmadscientist?s=11" },
    { name: "Major Project", role: "Moderator", img: "/5.jpg", twitter: "https://x.com/majorproject5?s=21" },
    { name: "Dunken", role: "Moderator", img: "/6.jpg", twitter: "https://x.com/dunken9718?s=21" }
  ];

  // inline icons
  const icons = {
    twitter: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M19.633 7.997c.013.18.013.36.013.54 0 5.49-4.18 11.82-11.82 11.82-2.35 0-4.53-.69-6.36-1.88.33.04.66.06 1 .06 1.95 0 3.75-.66 5.18-1.79-1.82-.03-3.35-1.24-3.88-2.9.25.04.5.06.76.06.37 0 .74-.05 1.08-.14-1.9-.38-3.33-2.06-3.33-4.08v-.05c.56.31 1.2.5 1.88.52-1.12-.75-1.88-2.03-1.88-3.48 0-.76.2-1.47.56-2.08 2.04 2.51 5.1 4.16 8.54 4.34-.06-.3-.1-.62-.1-.94 0-2.28 1.85-4.13 4.13-4.13 1.19 0 2.27.5 3.03 1.3.94-.18 1.84-.52 2.65-.98-.31.97-.97 1.78-1.84 2.28.84-.1 1.65-.32 2.4-.65-.56.83-1.28 1.56-2.1 2.14z"/>
      </svg>
    ),
    discord: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M20 4a19.8 19.8 0 0 0-4.89-1.51.07.07 0 0 0-.08.04c-.21.37-.44.85-.6 1.23a18.3 18.3 0 0 0-5 0 12 12 0 0 0-.6-1.23.07.07 0 0 0-.08-.04A19.8 19.8 0 0 0 4 4a.06.06 0 0 0-.03.03C.66 9.14-.41 14.17.13 19.14a.08.08 0 0 0 .03.05A19.9 19.9 0 0 0 6 21.4a.07.07 0 0 0 .08-.03c.46-.63.87-1.3 1.23-2a.07.07 0 0 0-.04-.1 13 13 0 0 1-1.86-.9.07.07 0 0 1 0-.12c.12-.09.25-.18.37-.27a.07.07 0 0 1 .07 0 14.1 14.1 0 0 0 12 0 .07.07 0 0 1 .07 0c.12.09.24.18.37.27a.07.07 0 0 1 0 .12 12.6 12.6 0 0 1-1.86.9.07.07 0 0 0-.04.1c.36.7.77 1.37 1.23 2a.07.07 0 0 0 .08.03 19.9 19.9 0 0 0 5.84-2.21.08.08 0 0 0 .03-.05c.58-5 .07-10-2.77-15.11A.06.06 0 0 0 20 4zm-11.53 12c-1.18 0-2.15-1.06-2.15-2.37s.95-2.38 2.15-2.38 2.17 1.07 2.15 2.38c0 1.31-.95 2.37-2.15 2.37zm7.06 0c-1.18 0-2.15-1.06-2.15-2.37s.95-2.38 2.15-2.38 2.17 1.07 2.15 2.38c0 1.31-.95 2.37-2.15 2.37z"/>
      </svg>
    ),
    github: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden>
        <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.29 3.44 9.77 8.21 11.36.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.34-1.75-1.34-1.75-1.1-.76.08-.75.08-.75 1.22.09 1.86 1.26 1.86 1.26 1.08 1.85 2.84 1.31 3.53 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.37-5.47-6.1 0-1.35.47-2.45 1.24-3.31-.12-.3-.54-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0C19 5.4 20 5.72 20 5.72c.66 1.65.24 2.87.12 3.17.77.86 1.24 1.96 1.24 3.31 0 4.74-2.8 5.79-5.48 6.09.43.37.82 1.1.82 2.23v3.3c0 .32.22.7.82.58A12 12 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z"/>
      </svg>
    )
  };

  // products list (compact)
  const products = [
    { title: "Ritual Chain Visualized", link: "https://ritualvisualized.com/#ritual-chain", desc: "Architecture overview." },
    { title: "Documentation", link: "https://docs.ritual.net/", desc: "SDKs, guides." },
    { title: "Careers", link: "https://ritual.net/careers", desc: "Join the team." },
    { title: "Twitter", link: "https://twitter.com/ritualnet", desc: "Latest updates.", icon: icons.twitter },
    { title: "Discord", link: "https://discord.com/invite/ritual-net", desc: "Community chat.", icon: icons.discord },
    { title: "GitHub", link: "https://github.com/ritual-net", desc: "Open-source.", icon: icons.github }
  ];

  // cycle theme helper
  const cycleTheme = () => {
    const order = ["light", "darkA", "darkB", "ritualC"];
    const idx = order.indexOf(theme);
    const next = order[(idx + 1) % order.length];
    setTheme(next);
  };

  return (
    <div className="ritual-container" data-theme={theme}>

      {/* HEADER */}
      <header className="ritual-header w-full py-4 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Ritual" className="w-10 h-10 rounded-full object-cover" />
          <div>
            <div style={{fontWeight:700}}>RITUAL</div>
            <div className="muted text-sm">Open AI Infrastructure</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <nav className="flex gap-6 text-sm">
            <a href="https://ritual.net/about" className="muted">ABOUT</a>
            <a href="https://ritualvisualized.com/" className="muted">PRODUCT</a>
            <a href="https://ritual.net/team" className="muted">TEAM</a>
            <a href="https://ritual.net/careers" className="muted">CAREERS</a>
          </nav>

          <button
            onClick={cycleTheme}
            className="theme-btn"
            aria-label="Cycle theme"
            title="Cycle theme (Light → DarkA → DarkB → Ritual)"
          >
            Theme: <span style={{marginLeft:8, fontWeight:600}}>{ theme === "light" ? "Light" : theme === "darkA" ? "Dark A" : theme === "darkB" ? "Dark B" : "Ritual C" }</span>
          </button>
        </div>

        {/* mobile: hamburger + compact theme button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={cycleTheme}
            className="theme-btn text-sm"
            aria-label="Cycle theme"
            title="Cycle theme"
          >
            { theme === "light" ? "Light" : theme === "darkA" ? "DarkA" : theme === "darkB" ? "DarkB" : "Ritual" }
          </button>

          <button className="flex flex-col gap-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <span style={{display:"block", width:18, height:2, background: "var(--text)"}}></span>
            <span style={{display:"block", width:18, height:2, background: "var(--text)"}}></span>
            <span style={{display:"block", width:18, height:2, background: "var(--text)"}}></span>
          </button>
        </div>
      </header>

      {/* mobile nav */}
      {menuOpen && (
        <div className="md:hidden p-4 animate-slideDown card" style={{margin:12}}>
          <nav className="flex flex-col gap-3">
            <a href="https://ritual.net/about" onClick={() => setMenuOpen(false)} className="muted">ABOUT</a>
            <a href="https://ritualvisualized.com/" onClick={() => setMenuOpen(false)} className="muted">PRODUCT</a>
            <a href="https://ritual.net/team" onClick={() => setMenuOpen(false)} className="muted">TEAM</a>
            <a href="https://ritual.net/careers" onClick={() => setMenuOpen(false)} className="muted">CAREERS</a>
          </nav>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 py-8">

        {/* HERO */}
        <section id="about" className="hero card relative mb-8">
          <video src="/video.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
          <div style={{position:"absolute", inset:0, background: "var(--overlay)"}}></div>

          <div style={{position:"relative", zIndex:10, textAlign:"center", padding:"28px"}} >
            <h1 className="title-2xl" style={{color:"white", margin:0, fontWeight:800}}>Introducing Decentralized AI.</h1>
            <p className="muted text-base sm:text-2xl" style={{maxWidth:820,color:"white", margin:"14px auto 0"}}>Ritual is the network for open, verifiable, censorship-resistant AI infrastructure unlocking a new era of permissionless intelligence.</p>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" style={{marginBottom:28}}>
          <h2 className="text-center" style={{marginBottom:12, fontSize:20, fontWeight:700}}>Explore Ritual Products</h2>
 
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:12}}>
            {products.map((p, i) => (
              <a key={i} href={p.link} target="_blank" rel="noreferrer" className="card" style={{padding:16, display:"flex", gap:12, alignItems:"flex-start"}}>
                <div style={{width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",borderRadius:10, background:"var(--surface)"}}>
                  <div style={{color:"var(--muted)"}}>{p.icon ? p.icon : (i===0? "🔗" : i===1? "📘" : "💼")}</div>
                </div>
                <div>
                  <div style={{fontWeight:600, marginBottom:6}}>{p.title}</div>
                  <div className="muted text-sm">{p.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section id="team" style={{marginBottom:28}}>
          <h2 className="text-center" style={{marginBottom:12, fontSize:20, fontWeight:700}}>Meet the People Behind Ritual</h2>

          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:12}}>
            {team.map((m, idx) => (
              <div key={idx} className="card" style={{padding:16, textAlign:"center"}}>
                <img src={m.img} alt={m.name} className="avatar-sm" style={{margin:"0 auto 10px", border:"1px solid var(--border)"}} />
                <div style={{fontWeight:600}}>{m.name}</div>
                <div className="muted text-sm" style={{marginBottom:8}}>{m.role}</div>
                <a href={m.twitter} target="_blank" rel="noreferrer" className="muted text-sm">View on Twitter →</a>
              </div>
            ))}
          </div>
        </section>

        {/* CAREERS */}
        <section id="careers" className="text-center" style={{paddingTop:12, borderTop:"1px solid var(--border)"}}>
          <h3 style={{fontSize:18, fontWeight:700}}>Join the Team</h3>
          <a href="https://ritual.net/careers" target="_blank" rel="noreferrer" className="card" style={{display:"inline-block", padding:"8px 12px", marginTop:10}}>View Careers</a>
          <div className="muted text-sm text-center" style={{marginTop:12}}>© 2025 Ritual</div>
             <div className="footer-note text-center">
          Created by <a href="https://x.com/Maharshi_2207" target="_blank" style={{color:"var(--accent)",fontWeight:700}}>Maharshi Patel</a>
        </div>
        </section>

      </main>
    </div>
  );
}
