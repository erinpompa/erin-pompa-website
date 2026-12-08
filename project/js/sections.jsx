/* =====================================================================
   SECTIONS – Erin Pompa homepage
   Flow: Nav · Hero · Logos · Reach · WhoSheServes · Reels ·
         Reviews · Schools · BookTeaser · CorporatePackage · BookCTA · Footer
   ===================================================================== */

const CAL_URL = "https://calendar.app.google/4FLTt7E3PFsGrX6h8";
const BOOK_URL = "https://webforms.pipedrive.com/f/clTep0VNxXRyL9v4qQAQH1MknN1K5SsbuThJFHcYabdZNS63Ki18JRtYVXQpC4UtRF";
const TS_URL = "https://truthspeaks365.com";
const openUrl = (url) => () => window.open(url, "_blank", "noopener");

/* ---------- NAV ---------- */
const NAV_ITEMS = [
  { label: "About", href: "about.html" },
  { label: "Speaking", sub: [
    { label: "For Youth & Schools", href: "speaking.html" },
    { label: "For Educators & Adults", href: "speaking.html#adults" },
    { label: "For Women's Events", href: "#women" },
  ]},
  { label: "The Book", href: "#thebook" },
  { label: "TruthSpeaks 365", href: "https://truthspeaks365.com" },
  { label: "FAQ", href: "faq.html" },
  { label: "Contact", href: "contact.html" },
];
const Nav = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [openDd, setOpenDd] = React.useState(null);
  const [mobileExp, setMobileExp] = React.useState(null);
  React.useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);
  React.useEffect(() => {
    if (!openDd) return;
    const close = (e) => { if (!e.target.closest('[data-dd]')) setOpenDd(null); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [openDd]);
  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 80,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: scrolled ? "12px 40px" : "20px 40px",
        background: (scrolled || menuOpen) ? "rgba(15,13,12,0.95)" : "transparent",
        backdropFilter: (scrolled || menuOpen) ? "blur(12px)" : "none",
        borderBottom: (scrolled || menuOpen) ? "1px solid rgba(255,255,255,0.08)" : "1px solid transparent",
        transition: "all .25s cubic-bezier(.2,.8,.2,1)"
      }}>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer", background: "none", border: "none", padding: 0 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: 20, color: "var(--white)", lineHeight: 1 }}>
            Erin <span style={{ color: "var(--pink)" }}>Pompa</span>
          </div>
        </button>
        <nav className="nav-links" style={{ display: "flex", alignItems: "center", gap: 30 }}>
          {NAV_ITEMS.map(item => {
            if (item.sub) {
              const isOpen = openDd === item.label;
              return (
                <div key={item.label} data-dd style={{ position: "relative" }}>
                  <button onClick={() => setOpenDd(isOpen ? null : item.label)} style={{
                    fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14.5, letterSpacing: "0.02em",
                    color: "rgba(255,255,255,0.82)", background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 5, padding: 0, whiteSpace: "nowrap"
                  }}>
                    {item.label}
                    <svg width="11" height="7" viewBox="0 0 11 7" fill="none" style={{ transition: "transform .2s", transform: isOpen ? "rotate(180deg)" : "none" }}>
                      <path d="M1 1l4.5 4.5L10 1" stroke="rgba(255,255,255,0.55)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {isOpen && (
                    <div style={{
                      position: "absolute", top: "calc(100% + 14px)", left: "50%", transform: "translateX(-50%)",
                      background: "rgba(15,13,12,0.97)", border: "1px solid rgba(255,255,255,0.13)",
                      borderRadius: 10, padding: "6px 0", minWidth: 230, zIndex: 200,
                      boxShadow: "0 12px 32px rgba(0,0,0,0.5)"
                    }}>
                      {item.sub.map(s => (
                        <a key={s.label} href={s.href} style={{
                          display: "block", padding: "11px 20px",
                          fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
                          color: "rgba(255,255,255,0.85)", textDecoration: "none",
                          borderLeft: "3px solid transparent", transition: "color .15s, padding-left .15s"
                        }}
                        onMouseEnter={e => { e.currentTarget.style.color = "var(--lime)"; e.currentTarget.style.borderLeftColor = "var(--lime)"; e.currentTarget.style.paddingLeft = "26px"; }}
                        onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.85)"; e.currentTarget.style.borderLeftColor = "transparent"; e.currentTarget.style.paddingLeft = "20px"; }}>
                          {s.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener" style={{
                fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14.5, letterSpacing: "0.02em",
                color: "rgba(255,255,255,0.82)", cursor: "pointer", whiteSpace: "nowrap"
              }}>{item.label}</a>
            );
          })}
          <Button variant="pink" shape="cutout" size="sm" onClick={openUrl("https://calendar.app.google/cvDWxLCAQ9Lv8SHr8")}>Book Erin</Button>
        </nav>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <Icon name={menuOpen ? "x" : "menu"} size={26} color="var(--white)" />
        </button>
      </header>
      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {NAV_ITEMS.map(item => {
            if (item.sub) {
              const isExp = mobileExp === item.label;
              return (
                <div key={item.label}>
                  <button onClick={() => setMobileExp(isExp ? null : item.label)} style={{
                    fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 26, letterSpacing: "-0.01em",
                    color: "var(--white)", background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    width: "100%", padding: "0", textAlign: "left"
                  }} className="mobile-menu-link">
                    <span>{item.label}</span>
                    <svg width="14" height="9" viewBox="0 0 14 9" fill="none" style={{ transition: "transform .2s", transform: isExp ? "rotate(180deg)" : "none", flexShrink: 0 }}>
                      <path d="M1 1l6 6 6-6" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {isExp && item.sub.map(s => (
                    <a key={s.label} href={s.href} className="mobile-menu-link"
                      onClick={() => setMenuOpen(false)}
                      style={{ fontSize: 20, color: "rgba(255,255,255,0.72)", paddingLeft: 20 }}>
                      {s.label}
                    </a>
                  ))}
                </div>
              );
            }
            return (
              <a key={item.label} href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="mobile-menu-link"
                onClick={() => setMenuOpen(false)}
              >{item.label}</a>
            );
          })}
          <div style={{ marginTop: 36, paddingTop: 8 }}>
            <Button variant="pink" shape="cutout" size="lg"
              onClick={() => { window.open(CAL_URL, "_blank", "noopener"); setMenuOpen(false); }}>
              Book Erin
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
iteSpace: "nowrap"
              }}>{item.label}</a>
            );
          })}
          <Button variant="pink" shape="cutout" size="sm" onClick={openUrl("PH_BOOK_CAL_URL")}>Book Erin</Button>
        </nav>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          <Icon name={menuOpen ? "x" : "menu"} size={26} color="var(--white)" />
        </button>
      </header>
      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          {NAV_ITEMS.map(item => {
            if (item.sub) {
              const isExp = mobileExp === item.label;
              return (
                <div key={item.label}>
                  <button onClick={() => setMobileExp(isExp ? null : item.label)} style={{
                    fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 26, letterSpacing: "-0.01em",
                    color: "var(--white)", background: "none", border: "none", cursor: "pointer",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    width: "100%", padding: "0", textAlign: "left"
                  }} className="mobile-menu-link">
                    <span>{item.label}</span>
                    <svg width="14" height="9" viewBox="0 0 14 9" fill="none" style={{ transition: "transform .2s", transform: isExp ? "rotate(180deg)" : "none", flexShrink: 0 }}>
                      <path d="M1 1l6 6 6-6" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {isExp && item.sub.map(s => (
                    <a key={s.label} href={s.href} className="mobile-menu-link"
                      onClick={() => setMenuOpen(false)}
                      style={{ fontSize: 20, color: "rgba(255,255,255,0.72)", paddingLeft: 20 }}>
                      {s.label}
                    </a>
                  ))}
                </div>
              );
            }
            return (
              <a key={item.label} href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                className="mobile-menu-link"
                onClick={() => setMenuOpen(false)}
              >{item.label}</a>
            );
          })}
          <div style={{ marginTop: 36, paddingTop: 8 }}>
            <Button variant="pink" shape="cutout" size="lg"
              onClick={() => { window.open(CAL_URL, "_blank", "noopener"); setMenuOpen(false); }}>
              Book Erin
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

/* ---------- HERO ---------- */
const Hero = () => {
  React.useEffect(() => {
    const VID = "guzhd-UOMiY";
    let watchdog = null;
    const start = () => {
      if (!window.YT || !window.YT.Player) return;
      new window.YT.Player("hero-yt", {
        videoId: VID,
        playerVars: { autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: VID,
          playsinline: 1, modestbranding: 1, rel: 0, disablekb: 1, fs: 0, iv_load_policy: 3, showinfo: 0 },
        events: {
          onReady: (e) => {
            const p = e.target; p.mute(); p.playVideo();
            try { p.getIframe().setAttribute("tabindex", "-1"); } catch (err) {}
            clearInterval(watchdog);
            watchdog = setInterval(() => {
              try { const d = p.getDuration(); if (d > 0 && p.getCurrentTime() >= d - 0.35) p.seekTo(0, true); } catch (err) {}
            }, 250);
          },
          onStateChange: (e) => {
            const YT = window.YT.PlayerState;
            if (e.data === YT.ENDED) { e.target.seekTo(0, true); e.target.playVideo(); }
            if (e.data === YT.PAUSED) { e.target.playVideo(); }
          },
        },
      });
    };
    if (window.YT && window.YT.Player) { start(); }
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev && prev(); start(); };
      if (!document.getElementById("yt-iframe-api")) {
        const s = document.createElement("script"); s.id = "yt-iframe-api"; s.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(s);
      }
    }
    return () => clearInterval(watchdog);
  }, []);
  return (
  <section style={{ background: "var(--ink)", color: "var(--white)", position: "relative",
    minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 120, paddingBottom: 96, overflow: "hidden" }}>
    <div className="video-bg" aria-hidden="true"><div id="hero-yt" className="yt-frame"></div></div>
    <div className="video-scrim"></div>
    <div className="spotlight" style={{ opacity: 0.75 }}></div>
    <div className="wrap" style={{ position: "relative", zIndex: 3, width: "100%" }}>
      <div style={{ maxWidth: 820 }}>
        <Reveal>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.045em", fontSize: "clamp(68px, 10vw, 150px)", lineHeight: 0.86, margin: 0 }}>
            Erin<br/>Pompa
          </h1>
        </Reveal>
        <Reveal delay={1}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", margin: "26px 0 24px" }}>
            {["Speaker", "Author", "Educator"].map((t, i) => (
              <React.Fragment key={t}>
                {i > 0 && <span style={{ color: "var(--pink)", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 26 }}>/</span>}
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase",
                  letterSpacing: "0.02em", fontSize: "clamp(18px, 2.4vw, 28px)", color: "var(--white)" }}>{t}</span>
              </React.Fragment>
            ))}
          </div>
        </Reveal>
        <Reveal delay={2}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: "clamp(30px, 4.6vw, 58px)", lineHeight: 0.98, margin: "0 0 20px" }}>
            The <HL color="var(--lime)">shift</HL> starts here.
          </div>
        </Reveal>
        <Reveal delay={3}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(17px, 1.9vw, 20px)", fontWeight: 500,
            lineHeight: 1.55, color: "var(--fg-on-dark1)", maxWidth: 580, margin: "0 0 34px" }}>
            I speak to youth, to the adults who serve them, and to women — and I'm here to shift the perspective in the room. <Script color="var(--lime)" style={{ fontSize: "1.3em" }}>Every time.</Script>
          </p>
        </Reveal>
        <Reveal delay={4}>
          <Button variant="pink" shape="blob" size="lg" onClick={openUrl(CAL_URL)}>Schedule a call →</Button>
        </Reveal>
      </div>
    </div>
  </section>
  );
};

/* ---------- WHO SHE'S SERVED (logos) ---------- */
const LOGOS = [
  { f: "4-h-Logo.png", n: "4-H" }, { f: "abraham-logo.png", n: "Abraham" },
  { f: "Absurbypark-Logo.png", n: "Asbury Park" }, { f: "ASAP-logo.png", n: "ASAP" },
  { f: "BayonneLogo.png", n: "Bayonne" }, { f: "BergenSchools-logo.png", n: "Bergen Schools" },
  { f: "Boys-and-girls-club-logo.png", n: "Boys & Girls Club" }, { f: "Brick-schools-logo.png", n: "Brick Schools" },
  { f: "CASL-logo.png", n: "CASL" }, { f: "CGTI-Logo.png", n: "CGTI" },
  { f: "Charter-high-school-logo.png", n: "Charter High School" }, { f: "Clearview-schools-logo.png", n: "Clearview Schools" },
  { f: "coalition-logo.png", n: "Coalition" }, { f: "Cranford-high-school-logo.png", n: "Cranford High School" },
  { f: "CT-Logo.png", n: "CT" }, { f: "deal-high-school-logo.png", n: "Deal High School" },
  { f: "Deptford-logo.png", n: "Deptford" }, { f: "east-brunswick-logo.png", n: "East Brunswick" },
  { f: "Edison-logo.png", n: "Edison" }, { f: "ELKS-logo.png", n: "Elks" },
  { f: "empower-logo.png", n: "Empower" }, { f: "Girls-inc-logo.png", n: "Girls Inc." },
  { f: "Glassboro-logo.png", n: "Glassboro" }, { f: "HOSA-logo.png", n: "HOSA" },
  { f: "John-p-logo.png", n: "John P." }, { f: "Kawameh-logo.png", n: "Kawameh" },
  { f: "Krieva-logo.png", n: "Krieva" }, { f: "LMTI-logo.png", n: "LMTI" },
  { f: "logo.png", n: "Partner" }, { f: "logobranch-logo.png", n: "Branch" },
  { f: "Maple-MD-Logo.png", n: "Maple MD" }, { f: "MASC-Logo.png", n: "MASC" },
  { f: "Michigan-Stuco-logo.png", n: "Michigan StuCo" }, { f: "middlesex-college-logo.png", n: "Middlesex College" },
  { f: "Milestone-logo.png", n: "Milestone" }, { f: "NA4SA-Logo.png", n: "NA4SA" },
  { f: "NH-College-logo.png", n: "NH College" }, { f: "NHASC-Logo.png", n: "NHASC" },
  { f: "NJAC-LOGO.png", n: "NJAC" }, { f: "NJCDC-Logo.png", n: "NJCDC" },
  { f: "NM-FFA.png", n: "NM FFA" }, { f: "North-Arlington-HS-logo.png", n: "North Arlington HS" },
  { f: "North-Highschool-logo.png", n: "North High School" }, { f: "OASC-logo.png", n: "OASC" },
  { f: "Passaic-logo.png", n: "Passaic" }, { f: "Passaic-schools-logo.png", n: "Passaic Schools" },
  { f: "Paulsboro-logo.png", n: "Paulsboro" }, { f: "Penns-grove-logo.png", n: "Penns Grove" },
  { f: "PPS-Logo.png", n: "PPS" }, { f: "Preferred-logo.png", n: "Preferred" },
  { f: "Prevention-logo.png", n: "Prevention" }, { f: "Prth-logo.png", n: "PRTH" },
  { f: "River-Dell-logo.png", n: "River Dell" }, { f: "Rose-Hulman-Logo.png", n: "Rose-Hulman" },
  { f: "RYLA-Logo.png", n: "RYLA" }, { f: "SCSCA-logo.png", n: "SCSCA" },
  { f: "seeds-of-change-logo.png", n: "Seeds of Change" }, { f: "Shepard-logo.png", n: "Shepard" },
  { f: "Shore-regional-logo.png", n: "Shore Regional" }, { f: "Snowball-logo.png", n: "Snowball" },
  { f: "Sussex-tech-logo.png", n: "Sussex Tech" }, { f: "Tenafly-logo.png", n: "Tenafly" },
  { f: "the-bridge-logo.jpg", n: "The Bridge" }, { f: "Trenton-logo.png", n: "Trenton" },
  { f: "Umes-logo.png", n: "UMES" }, { f: "Veterans-elementary-logo.png", n: "Veterans Elementary" },
  { f: "Veterans-Md-logo.png", n: "Veterans MD" }, { f: "VT-hosa-logo.png", n: "VT HOSA" },
  { f: "waldwick-logo.jpg", n: "Waldwick" }, { f: "Westfield-schools-logo.png", n: "Westfield Schools" },
  { f: "Willingboro-logo.png", n: "Willingboro" }, { f: "Winslow-logo.png", n: "Winslow" },
  { f: "Woodbridge-Logo.png", n: "Woodbridge" }, { f: "York-college-logo.png", n: "York College" },
  { f: "young-leaders-in-action-logo.png", n: "Young Leaders in Action" },
];
const Logos = () => {
  const row = [...LOGOS, ...LOGOS];
  return (
    <section className="section" style={{ background: "var(--white)", color: "var(--ink)", paddingTop: 72, paddingBottom: 72, overflow: "hidden" }}>
      <div className="wrap">
        <Reveal><Kicker color="var(--ink)" style={{ marginBottom: 14 }}>Where I've been</Kicker></Reveal>
        <Reveal delay={1}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: "clamp(26px, 3.1vw, 40px)", lineHeight: 1.06, margin: "0 0 36px" }}>
            Schools. Organizations. <HL color="var(--lime)">Conferences.</HL>
          </h2>
        </Reveal>
      </div>
      <Reveal delay={2}>
        <div className="logo-marquee" role="list" aria-label="Organizations Erin has worked with">
          <div className="logo-marquee-track">
            {row.map((l, i) => (
              <div className="logo-tile" role="listitem" key={i}>
                <img src={"uploads/logos/" + l.f} alt={l.n} decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

/* ---------- REACH STATS ---------- */
const REACH_STATS = [
  { num: "30,563", label: "Students served" },
  { num: "2,937", label: "Adults served" },
  { num: "91.20%", label: "Student engagement rate" },
  { num: "∞", label: "Perspective shifts" },
];
const Reach = () => (
  <section className="section" style={{ background: "var(--ink)", color: "var(--white)", paddingTop: 72, paddingBottom: 72 }}>
    <div className="wrap">
      <Reveal><Kicker style={{ marginBottom: 14 }}>The reach</Kicker></Reveal>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "32px 24px", marginTop: 36 }}>
        {REACH_STATS.map((s, i) => (
          <Reveal key={i} delay={i}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
                letterSpacing: "-0.03em", fontSize: "clamp(32px, 4vw, 56px)", lineHeight: 1,
                color: i % 2 === 0 ? "var(--lime)" : "var(--pink)", marginBottom: 8 }}>{s.num}</div>
              <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
                letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.7)" }}>{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- WHO SHE SERVES (3 tracks) ---------- */
const AUDIENCES = [
  { num: "01", key: "youth", label: "Youth", hl: "var(--sky)", href: "speaking.html",
    line: (<>School assembly and keynote speaker for grades 3-12 — empowering students to build resilience, lead with confidence, and shift <Script color="var(--lime)" style={{ fontSize: "1.25em" }}>how they see themselves.</Script></>),
    formats: ["Keynotes", "Assemblies", "Workshops", "Leadership Days"], cta: "Book for your school" },
  { num: "02", key: "adults", label: "Professional Dev", hl: "var(--lime)", href: "speaking.html#adults",
    line: (<>Keynote and training speaker for educators, SACs, counselors, and advisors — helping the people who pour into students <Script color="var(--pink)" style={{ fontSize: "1.25em" }}>pour back into themselves.</Script></>),
    formats: ["Staff In-Service", "PD Trainings", "Conferences", "Retreats"], cta: "Book for your team" },
  { num: "03", key: "women", label: "Women", hl: "var(--pink)", href: "#women",
    line: (<>Keynote speaker for women's ERGs, women's networks, and leadership conferences — here to <Script color="var(--white)" style={{ fontSize: "1.25em" }}>shift the perspective in the room.</Script></>),
    formats: ["Keynotes", "ERG Events", "Women's Networks", "Leadership Conferences"], cta: "Book for your event" },
];
const AudienceCard = ({ num, label, hl, line, formats, cta, delay, href }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <Reveal delay={delay}>
      <button onClick={() => { if (href) window.location.href = href; }} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{ textAlign: "left", width: "100%", cursor: "pointer", background: hl, border: "none",
          borderRadius: "var(--radius-lg)", padding: "32px 30px",
          transform: hover ? "translateY(-5px)" : "none", transition: "transform .18s cubic-bezier(.2,.8,.2,1)",
          display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={{ fontFamily: "var(--font-body)", fontWeight: 900, fontSize: 12, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "var(--ink)", opacity: 0.5 }}>{num}</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.03em",
          fontSize: "clamp(32px, 4.5vw, 52px)", lineHeight: 0.9, color: "var(--ink)" }}>{label}</span>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.55, fontWeight: 600, color: "var(--ink)", flex: 1 }}>{line}</span>
        <span style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
          {formats.map(f => (
            <span key={f} style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 11, letterSpacing: "0.04em",
              textTransform: "uppercase", color: "var(--ink)", background: "rgba(255,255,255,0.55)", border: "2px solid var(--ink)", borderRadius: 999, padding: "4px 10px", whiteSpace: "nowrap" }}>{f}</span>
          ))}
        </span>
        <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 15, color: "var(--ink)", display: "inline-flex", alignItems: "center", gap: 7, textDecoration: "underline", textUnderlineOffset: 4, marginTop: 4 }}>
          {cta} <Icon name="arrow-right" size={16} />
        </span>
      </button>
    </Reveal>
  );
};
const WhoSheServes = () => (
  <section id="audiences" className="section grain" style={{ background: "var(--ink)", color: "var(--white)", position: "relative" }}>
    <div className="wrap">
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <Reveal><Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 14 }}>Who I serve</Kicker></Reveal>
        <Reveal delay={1}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: "clamp(38px, 5.5vw, 64px)", lineHeight: 0.95, margin: "0 0 16px" }}>
            Three rooms. <HL color="var(--lime)">One mission.</HL>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 20, color: "rgba(255,255,255,0.6)", maxWidth: 520, margin: "0 auto", fontWeight: 500 }}>
            Every room is different. The energy is always the same.
          </p>
        </Reveal>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }} className="cards-3">
        {AUDIENCES.map((a, i) => <AudienceCard key={a.key} {...a} delay={i + 1} />)}
      </div>
    </div>
  </section>
);

/* ---------- THE REELS ---------- */
const REEL_ID = "vV7Fi1ZZaJE";
const Reels = () => {
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    if (!playing) return;
    const start = () => {
      if (!window.YT || !window.YT.Player) return;
      new window.YT.Player("reel-yt", {
        videoId: REEL_ID,
        playerVars: { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1, controls: 1, fs: 1 },
        events: { onReady: (e) => { try { e.target.unMute(); e.target.setVolume(100); e.target.playVideo(); } catch (err) {} } },
      });
    };
    if (window.YT && window.YT.Player) { start(); }
    else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev && prev(); start(); };
      if (!document.getElementById("yt-iframe-api")) {
        const s = document.createElement("script"); s.id = "yt-iframe-api"; s.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(s);
      }
    }
  }, [playing]);
  return (
  <section id="reel" className="section" style={{ background: "var(--white)", color: "var(--ink)" }}>
    <div className="wrap">
      <Reveal><Kicker color="var(--ink)" style={{ marginBottom: 14 }}>See me work a room</Kicker></Reveal>
      <Reveal delay={1}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
          letterSpacing: "-0.03em", fontSize: "clamp(34px, 5vw, 60px)", lineHeight: 0.95, margin: "0 0 36px" }}>
          Grab the <HL color="var(--pink)">popcorn.</HL>
        </h2>
      </Reveal>
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
        <div>
          <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "var(--ink)", opacity: 0.5, marginBottom: 12 }}>Youth reel</div>
          <Reveal delay={1}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "var(--radius-lg)", border: "3px solid var(--ink)",
              boxShadow: "8px 8px 0 var(--pink)", overflow: "hidden", display: "grid", placeItems: "center",
              background: "linear-gradient(160deg, #1a1816, #0f0d0c)" }}>
              {playing ? (
                <div id="reel-yt" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}></div>
              ) : (
                <button onClick={() => setPlaying(true)} aria-label="Play Erin's youth speaking reel" style={{
                  position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, cursor: "pointer", padding: 0,
                  backgroundImage: `linear-gradient(rgba(11,9,8,0.28), rgba(11,9,8,0.40)), url(uploads/7Q5A9814.webp)`,
                  backgroundSize: "cover", backgroundPosition: "center 38%", display: "grid", placeItems: "center" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 72, height: 72, borderRadius: 999, background: "var(--pink)", border: "3px solid var(--ink)",
                      display: "grid", placeItems: "center", boxShadow: "4px 4px 0 var(--ink)" }}>
                      <Icon name="play" size={28} color="var(--ink)" />
                    </div>
                    <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.85)" }}>Watch the reel</span>
                  </div>
                </button>
              )}
            </div>
          </Reveal>
        </div>
        <div>
          <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.16em",
            textTransform: "uppercase", color: "var(--ink)", opacity: 0.5, marginBottom: 12 }}>Adults & women's reel</div>
          <Reveal delay={2}>
            <div style={{ position: "relative", aspectRatio: "16 / 9", borderRadius: "var(--radius-lg)", border: "3px solid var(--ink)",
              boxShadow: "8px 8px 0 var(--lime)", overflow: "hidden", display: "grid", placeItems: "center",
              background: "linear-gradient(160deg, #1a1816, #0f0d0c)" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 24, textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: 999, background: "var(--lime)", border: "3px solid var(--ink)",
                  display: "grid", placeItems: "center", boxShadow: "4px 4px 0 var(--ink)" }}>
                  <Icon name="film" size={24} color="var(--ink)" />
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
                  fontSize: 22, letterSpacing: "-0.02em", color: "var(--white)" }}>Coming Soon</div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,0.55)", fontWeight: 500, maxWidth: 220, margin: 0 }}>
                  Adults and women's reel dropping in 2025.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
  );
};

/* ---------- WHAT PEOPLE ARE SAYING ---------- */
const YOUTH_REVIEWS = [
  { q: "Erin is an absolutely wonderful speaker. The way she connected so quickly with our students was impressive. I first had her speak to our high school students, and her story is relatable and powerful. Our students were so moved that I needed her to come speak at our middle school too. I've never received so many thank-you's from staff for bringing her in. Powerful words from a powerful woman.", who: "Beverly Gross", role: "SAC · Asbury Park School District" },
  { q: "Meeting Erin and her team was such a pleasure. We brought her to a conference and an auditorium-style workshop for high schoolers, and each time was a huge success. She connects with teens and builds a rapport that has them truly participating and thinking deeply about the issues she speaks about.", who: "Agnieszka Kajrukszto", role: "Program Director · Children's Aid and Family Services, NJ" },
];
const PD_REVIEWS = [
  { q: "Erin was an amazing presenter and a fabulous professional to work with. She was the keynote speaker at the ASAP NJ Conference, and from our first conversation her energy was beaming. She literally inflated the room with life and light. Any school or business would be lucky to have Erin as a presenter.", who: "Toni Anthony", role: "ASAP NJ Conference Coordinator · Cranford High School SAC" },
  { q: "Erin captivated an audience of over 250 of our members. She even outranked the food in our participant surveys, which is truly a first. Her message of resilience and of making healthy, positive decisions is exactly what our future health professionals need. We would love to have her back as a permanent fixture at our conferences.", who: "Jessica Enright", role: "Program Coordinator · VT HOSA Future Health Professionals" },
];

const ReviewCard = ({ q, who, role, accent }) => (
  <div style={{ background: "var(--surface-dark)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "var(--radius-lg)", padding: "30px 28px", display: "flex", flexDirection: "column" }}>
    <Icon name="quote" size={28} color={accent || "var(--lime)"} />
    <p style={{ fontSize: 16, lineHeight: 1.55, fontWeight: 500, color: "var(--white)", margin: "14px 0 20px", flex: 1 }}>{q}</p>
    <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 15, color: accent || "var(--lime)", letterSpacing: "0.02em" }}>{who}</div>
    <div style={{ fontSize: 13, color: "var(--fg-on-dark2)", marginTop: 3 }}>{role}</div>
  </div>
);

const Reviews = () => (
  <section id="reviews" className="section grain" style={{ background: "var(--ink)", color: "var(--white)", position: "relative" }}>
    <div className="wrap">
      <Reveal><Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 16 }}>What people are saying</Kicker></Reveal>
      <Reveal delay={1}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
          letterSpacing: "-0.03em", fontSize: "clamp(38px, 6vw, 84px)", lineHeight: 0.92, margin: "0 0 48px" }}>
          Don't just take <HL color="var(--pink)">my word</HL> for it.
        </h2>
      </Reveal>

      {/* Youth reviews */}
      <Reveal delay={1}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ width: 28, height: 28, borderRadius: 999, background: "var(--sky)", border: "2px solid var(--ink)", flexShrink: 0 }}></div>
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>In the youth room</span>
        </div>
      </Reveal>
      <Reveal delay={1}>
        <div style={{ background: "var(--surface-dark)", border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: "var(--radius-lg)", padding: "36px 40px", marginBottom: 28 }}>
          <Icon name="quote" size={32} color="var(--sky)" />
          <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.45, fontWeight: 600, color: "var(--white)", margin: "14px 0 22px" }}>
            Erin is an <HL color="var(--sky)">absolutely wonderful speaker.</HL> The way she connected so quickly with our students was impressive. Her story is <HL color="var(--sky)">relatable and powerful.</HL> Our students were so moved that I needed her to come speak at our middle school too. I've never received so many thank-you's from staff for bringing her in. <HL color="var(--sky)">Powerful words from a powerful woman.</HL>
          </p>
          <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 16, color: "var(--sky)" }}>Beverly Gross</div>
          <div style={{ fontSize: 14, color: "var(--fg-on-dark2)", marginTop: 2 }}>SAC · Asbury Park School District</div>
        </div>
      </Reveal>
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginBottom: 48 }}>
        {YOUTH_REVIEWS.map((t, i) => (
          <Reveal key={i} delay={i + 1}><ReviewCard {...t} accent="var(--sky)" /></Reveal>
        ))}
      </div>

      {/* PD reviews */}
      <Reveal delay={1}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ width: 28, height: 28, borderRadius: 999, background: "var(--lime)", border: "2px solid var(--ink)", flexShrink: 0 }}></div>
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>In the professional development room</span>
        </div>
      </Reveal>
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginBottom: 44 }}>
        {PD_REVIEWS.map((t, i) => (
          <Reveal key={i} delay={i + 1}><ReviewCard {...t} accent="var(--lime)" /></Reveal>
        ))}
      </div>

      <Reveal delay={2}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button variant="pink" shape="cutout" size="lg" onClick={() => window.open("https://www.google.com/search?q=Erin+Pompa+reviews", "_blank")}>Read more reviews →</Button>
        </div>
      </Reveal>
    </div>
  </section>
);

/* ---------- BANNER ---------- */
const Banner = () => (
  <section style={{ background: "var(--lime)", color: "var(--ink)", borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)", padding: "clamp(52px, 7vw, 90px) 0" }}>
    <div className="wrap" style={{ textAlign: "center" }}>
      <Reveal>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.03em", fontSize: "clamp(44px, 8.5vw, 116px)", lineHeight: 0.88 }}>
          The shift<br/>starts here.
        </div>
      </Reveal>
    </div>
  </section>
);

/* ---------- THE BOOK ---------- */
const BookTeaser = () => (
  <section id="thebook" className="section grain" style={{ background: "var(--ink)", color: "var(--white)", position: "relative", overflow: "hidden" }}>
    <div className="wrap grid-2" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 64, alignItems: "center", position: "relative", zIndex: 2 }}>
      <Reveal style={{ position: "relative" }}>
        <div style={{ position: "relative", aspectRatio: "3 / 4", borderRadius: "var(--radius-md)", overflow: "hidden", transform: "rotate(-3deg)", border: "3px solid var(--ink)", boxShadow: "12px 12px 0 var(--lime)" }}>
          <img src="uploads/IMG_4461.JPG" alt="Erin Pompa speaking" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", opacity: 0.7 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(22,20,19,0.25), rgba(22,20,19,0.72))" }}></div>
        </div>
        <div style={{ position: "absolute", top: -14, right: -10, transform: "rotate(7deg)",
          background: "var(--pink)", color: "var(--ink)", borderRadius: 6, padding: "8px 18px", border: "2px solid var(--ink)",
          fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", boxShadow: "4px 4px 0 var(--ink)" }}>
          Coming 2027
        </div>
      </Reveal>
      <div>
        <Reveal><Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 18 }}>The book</Kicker></Reveal>
        <Reveal delay={1}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: "clamp(36px, 5.5vw, 70px)", lineHeight: 0.92, margin: "0 0 6px" }}>
            Quieting<br/>Your <Pop color="var(--lime)">Beast.</Pop>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <div style={{ fontFamily: "var(--font-body)", fontWeight: 800, fontSize: "clamp(14px, 1.6vw, 18px)", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--lime)", marginBottom: 24 }}>
            Take the Opposite Action
          </div>
        </Reveal>
        <Reveal delay={2}>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: "var(--fg-on-dark2)", fontWeight: 500, maxWidth: 500, margin: "0 0 12px" }}>
            We all have a beast. The thing that hypnotizes you, takes you over, and controls you — and it's a liar. The key is to confront it. Do the work. Take the opposite action.
          </p>
          <p style={{ fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.3, color: "var(--white)", fontWeight: 700, maxWidth: 460, margin: "0 0 32px" }}>
            <Script color="var(--lime)" style={{ fontSize: "1.25em" }}>Is your beast leading, or are you?</Script>
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <Button variant="lime" shape="cutout" size="lg" onClick={openUrl(BOOK_URL)}>Join the waitlist →</Button>
            <button onClick={openUrl(CAL_URL)} style={{
              fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 14, color: "rgba(255,255,255,0.65)",
              background: "none", border: "none", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 4, padding: 0
            }}>Bulk orders for organizations →</button>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ---------- CORPORATE PACKAGE ---------- */
const CorporatePackage = () => (
  <section id="women" className="section" style={{ background: "var(--pink)", color: "var(--ink)" }}>
    <div className="wrap">
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center" }}>
        <div>
          <Reveal><Kicker color="var(--ink)" style={{ marginBottom: 14 }}>Women's events & corporate</Kicker></Reveal>
          <Reveal delay={1}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
              letterSpacing: "-0.03em", fontSize: "clamp(36px, 5.5vw, 68px)", lineHeight: 0.92, margin: "0 0 20px" }}>
              Book the keynote.<br/>Bundle <HL color="var(--white)">the book.</HL>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p style={{ fontSize: 19, lineHeight: 1.55, fontWeight: 500, maxWidth: 520, margin: "0 0 14px" }}>
              Erin brings her keynote to your women's ERG, women's network, or leadership conference — and every attendee walks out with a copy of <strong>Quieting Your Beast: Take the Opposite Action.</strong>
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.5, color: "rgba(15,13,12,0.68)", fontWeight: 500, maxWidth: 480, margin: "0 0 32px" }}>
              Designed for Financial Services, Consulting, Healthcare, Tech, and beyond. One keynote. One book. One room that leaves different.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <Button variant="white" shape="cutout" size="lg" onClick={openUrl(CAL_URL)}>Inquire about booking →</Button>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <div style={{ background: "var(--ink)", color: "var(--white)", borderRadius: "var(--radius-lg)", padding: "40px 36px", border: "2.5px solid var(--ink)", boxShadow: "10px 10px 0 rgba(15,13,12,0.25)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.02em", fontSize: 18, color: "var(--lime)", marginBottom: 22 }}>What's included</div>
            {[
              { icon: "mic", label: "Keynote or workshop (45–90 min)" },
              { icon: "book-open", label: "Bulk copies of Quieting Your Beast" },
              { icon: "phone", label: "Pre-event customization call" },
              { icon: "users", label: "Q&A and audience engagement" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: i < 3 ? 16 : 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: 999, background: "var(--pink)", border: "2px solid rgba(255,255,255,0.1)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={item.icon} size={15} color="var(--ink)" />
                </div>
                <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 16, color: "rgba(255,255,255,0.9)" }}>{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ---------- TRUTHSPEAKS 365 ---------- */
const Schools = () => (
  <section id="schools" className="section" style={{ background: "var(--white)", color: "var(--ink)" }}>
    <div className="wrap">
      <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center" }}>
        <div>
          <Reveal><Kicker color="var(--ink)" style={{ marginBottom: 14 }}>TruthSpeaks 365</Kicker></Reveal>
          <Reveal delay={1}>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 17, color: "var(--ink-500)", marginBottom: 16 }}>
              On a mission to elevate female voices.
            </div>
          </Reveal>
          <Reveal delay={1}>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
              letterSpacing: "-0.03em", fontSize: "clamp(38px, 5.4vw, 64px)", lineHeight: 0.92, margin: "0 0 10px" }}>
              More women.<br/>More <HL color="var(--lime)">voices.</HL>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(18px, 2.4vw, 24px)", letterSpacing: "-0.02em", color: "var(--ink)", marginBottom: 20 }}>
              Using our stories to impact youth.
            </div>
          </Reveal>
          <Reveal delay={2}>
            <p style={{ fontSize: 19, lineHeight: 1.55, color: "var(--ink-700)", fontWeight: 500, maxWidth: 480, margin: "0 0 28px" }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "1.4em", letterSpacing: "-0.01em" }}><HL color="var(--lime)">TruthSpeaks 365</HL></span> empowers young people to build resilience, lead with confidence, and make healthy, responsible choices.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <Button variant="white" shape="cutout" size="lg" onClick={openUrl(TS_URL)}>Bring us to your school →</Button>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <div style={{ background: "var(--ink)", color: "var(--white)", borderRadius: "var(--radius-lg)", padding: "44px 38px", border: "2.5px solid var(--ink)", boxShadow: "10px 10px 0 var(--pink)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(72px, 12vw, 128px)", lineHeight: 0.9, color: "var(--pink)", letterSpacing: "-0.04em" }}>70%</div>
            <p style={{ fontSize: 18, lineHeight: 1.5, color: "var(--fg-on-dark2)", fontWeight: 500, margin: "14px 0 0" }}>
              of professional speakers are men. That's exactly the gap we're here to close. One keynote, one assembly, one training, one student, one adult. At a time.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

/* ---------- BOOK ERIN CTA ---------- */
const BookCTA = () => (
  <section className="section grain" style={{ background: "var(--ink)", color: "var(--white)", position: "relative", overflow: "hidden", textAlign: "center" }}>
    <div className="spotlight" style={{ opacity: 0.7 }}></div>
    <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
      <Reveal><Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 24, justifyContent: "center" }}>Let's work together</Kicker></Reveal>
      <Reveal delay={1}>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
          letterSpacing: "-0.04em", fontSize: "clamp(48px, 9vw, 128px)", lineHeight: 0.86, margin: "0 0 28px" }}>
          Ready to <HL color="var(--pink)">shift</HL><br/>the room?
        </h2>
      </Reveal>
      <Reveal delay={2}>
        <p style={{ fontSize: 21, lineHeight: 1.5, color: "var(--fg-on-dark2)", fontWeight: 500, maxWidth: 560, margin: "0 auto 36px" }}>
          Schools. Educators. Women's events. ERGs. Youth organizations. Conferences. Let's talk.
        </p>
      </Reveal>
      <Reveal delay={3}>
        <Button variant="pink" shape="blob" size="lg" onClick={openUrl(CAL_URL)}>Schedule your free call now →</Button>
      </Reveal>
    </div>
  </section>
);

/* ---------- FOOTER ---------- */
const Footer = () => (
  <footer style={{ background: "#0f0d0c", color: "var(--white)", padding: "56px 40px 40px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
    <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 32 }}>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.03em", fontSize: 26 }}>
          Erin <span style={{ color: "var(--pink)" }}>Pompa</span>
        </div>
        <div style={{ fontFamily: "var(--font-script)", fontWeight: 600, fontSize: 23, color: "var(--lime)", marginTop: 2 }}>the shift starts here.</div>
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        {[{ n: "instagram", h: "https://www.instagram.com/theerinpompa/", l: "Instagram" }, { n: "facebook", h: "https://www.facebook.com/erinpspeaks", l: "Facebook" }, { n: "linkedin", h: "https://www.linkedin.com/in/erinpompa/", l: "LinkedIn" }, { n: "youtube", h: "https://www.youtube.com/@ErinPompa-gg3ds", l: "YouTube" }].map(s => (
          <a key={s.h} href={s.h} target="_blank" rel="noopener" aria-label={"Erin on " + s.l} style={{ width: 46, height: 46, borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.25)", display: "grid", placeItems: "center", textDecoration: "none", color: "var(--white)" }}><SocialIcon name={s.n} size={19} /></a>
        ))}
      </div>
    </div>
    <div style={{ maxWidth: 1240, margin: "36px auto 0", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
      fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
      <span>Based in New Jersey · Serving schools and organizations nationwide.</span>
      <span>© 2026 Erin Pompa · TruthSpeaks 365</span>
      <span>Speaker · Author · Educator</span>
    </div>
  </footer>
);

Object.assign(window, { Nav, Hero, Logos, Reach, Reels, Reviews, WhoSheServes, Banner, BookTeaser, CorporatePackage, Schools, BookCTA, Footer });
