/* =====================================================================
FAQ — Erin Pompa
===================================================================== */

const CAL_URL = "https://calendar.app.google/4FLTt7E3PFsGrX6h8";
const openUrl = (url) => () => window.open(url, "_blank", "noopener");

const NAV_ITEMS = [
  { label: "About", href: "about.html" },
  { label: "Speaking", sub: [
    { label: "For Youth", href: "speaking.html" },
    { label: "For Educators & Adults", href: "speaking.html#adults" },
  ]},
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
  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 80,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: scrolled ? "12px 40px" : "20px 40px",
        background: (scrolled || menuOpen) ? "rgba(15,13,12,0.95)" : "rgba(15,13,12,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        transition: "all .25s cubic-bezier(.2,.8,.2,1)"
      }}>
        <a href="index.html" style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer", textDecoration: "none" }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.03em", fontSize: 20, color: "var(--white)", lineHeight: 1 }}>
            Erin <span style={{ color: "var(--pink)" }}>Pompa</span>
          </div>
        </a>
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
                  </button>
                </div>
              );
            }
            return (
              <a key={item.label} href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener"
                style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14.5, letterSpacing: "0.02em",
                  color: item.href === "faq.html" ? "var(--lime)" : "rgba(255,255,255,0.82)", whiteSpace: "nowrap" }}>
                {item.label}
              </a>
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
          {NAV_ITEMS.map(item => (
            <a key={item.label} href={item.href || "#"}
              target={item.href && item.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              className="mobile-menu-link"
              onClick={() => setMenuOpen(false)}
            >{item.label}</a>
          ))}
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

const FAQS = [
  {
    q: "Do you travel outside New Jersey?",
    a: "Yes! Erin speaks nationwide and beyond. While she's based in New Jersey, she regularly travels across the country for school assemblies, keynotes, and professional development events. As soon as you know you want to work with her, reach out — some clients book 1 to 2 years in advance."
  },
  {
    q: "Can you present virtually?",
    a: "Yes. Erin offers virtual presentations for schools, youth organizations, and professional development sessions."
  },
  {
    q: "What grade levels do you serve?",
    a: "Erin's youth programs serve grades 3 through 12. She also speaks to college students, adults, and organizations that serve youth — including teachers, counselors, student assistant coordinators, and staff."
  },
  {
    q: "How do you handle sensitive topics?",
    a: "As a former educator with deep experience in youth work, Erin always works with the school or organization beforehand to understand what conversations are appropriate. Students are always given the option to step out if they need to, and Erin actively directs young people to speak with their counselors and teachers for support. She always encourages getting help."
  },
  {
    q: "How far in advance should I book?",
    a: "We recommend reaching out at least 90 days before your event. That said, some schools and organizations book Erin 1 to 2 years in advance, especially for conferences. Contact us as soon as you know you're interested — dates go fast."
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the event format, travel requirements, and length of the program. Book a free call to discuss your needs and get a custom quote."
  },
];

const FAQItem = ({ q, a, index }) => {
  const [open, setOpen] = React.useState(false);
  return (
    <Reveal delay={index}>
      <div style={{
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        padding: "0"
      }}>
        <button
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          style={{
            width: "100%", textAlign: "left", background: "none", border: "none",
            cursor: "pointer", padding: "28px 0",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24
          }}>
          <span style={{
            fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(18px, 2vw, 24px)",
            textTransform: "uppercase", letterSpacing: "-0.02em", color: "var(--white)", lineHeight: 1.1
          }}>{q}</span>
          <span style={{
            flexShrink: 0, width: 40, height: 40, borderRadius: 999,
            border: "2px solid rgba(255,255,255,0.3)", display: "grid", placeItems: "center",
            color: "var(--lime)", transition: "transform .2s, background .2s",
            background: open ? "var(--lime)" : "transparent",
            transform: open ? "rotate(45deg)" : "none"
          }}>
            <Icon name="plus" size={18} color={open ? "var(--ink)" : "var(--lime)"} />
          </span>
        </button>
        {open && (
          <div style={{
            padding: "0 0 28px",
            fontFamily: "var(--font-body)", fontSize: "clamp(16px, 1.6vw, 19px)",
            lineHeight: 1.65, fontWeight: 500, color: "rgba(255,255,255,0.78)",
            maxWidth: 680
          }}>
            {a}
          </div>
        )}
      </div>
    </Reveal>
  );
};

const FAQ = () => (
  <div>
    <Nav />
    {/* Hero */}
    <section style={{
      background: "var(--ink)", color: "var(--white)",
      paddingTop: 160, paddingBottom: 80, minHeight: "40vh"
    }}>
      <div className="wrap">
        <Reveal>
          <Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 20 }}>FAQ</Kicker>
        </Reveal>
        <Reveal delay={1}>
          <h1 style={{
            fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.045em", fontSize: "clamp(52px, 8vw, 110px)", lineHeight: 0.88, margin: "0 0 24px"
          }}>
            Got <HL color="var(--lime)">questions?</HL>
          </h1>
        </Reveal>
        <Reveal delay={2}>
          <p style={{
            fontFamily: "var(--font-body)", fontSize: "clamp(17px, 1.9vw, 21px)",
            fontWeight: 500, lineHeight: 1.55, color: "var(--fg-on-dark1)", maxWidth: 540
          }}>
            Everything you need to know before booking Erin for a school assembly, keynote, or professional development event.
          </p>
        </Reveal>
      </div>
    </section>

    {/* FAQ accordion */}
    <section className="section" style={{ background: "var(--ink)", color: "var(--white)", paddingTop: 0 }}>
      <div className="wrap" style={{ maxWidth: 820 }}>
        {FAQS.map((item, i) => (
          <FAQItem key={i} q={item.q} a={item.a} index={i} />
        ))}
      </div>
    </section>

    {/* CTA */}
    <section className="section grain" style={{ background: "var(--ink)", color: "var(--white)", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <div className="spotlight" style={{ opacity: 0.7 }}></div>
      <div className="wrap" style={{ position: "relative", zIndex: 2 }}>
        <Reveal>
          <Kicker color="rgba(255,255,255,0.78)" slash="var(--lime)" style={{ marginBottom: 24, justifyContent: "center" }}>Still have questions?</Kicker>
        </Reveal>
        <Reveal delay={1}>
          <h2 style={{
            fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase",
            letterSpacing: "-0.04em", fontSize: "clamp(40px, 7vw, 96px)", lineHeight: 0.88, margin: "0 0 28px"
          }}>
            Let's <HL color="var(--pink)">talk.</HL>
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p style={{ fontSize: 20, lineHeight: 1.5, color: "var(--fg-on-dark2)", fontWeight: 500, maxWidth: 480, margin: "0 auto 36px" }}>
            Book a free call and we'll figure out what's right for your school or event.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <Button variant="pink" shape="blob" size="lg" onClick={openUrl(CAL_URL)}>Schedule your free call →</Button>
        </Reveal>
      </div>
    </section>

    {/* Footer */}
    <footer style={{ background: "#0f0d0c", color: "var(--white)", padding: "56px 40px 40px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 32 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.03em", fontSize: 26 }}>
            Erin <span style={{ color: "var(--pink)" }}>Pompa</span>
          </div>
          <div style={{ fontFamily: "var(--font-script)", fontWeight: 600, fontSize: 23, color: "var(--lime)", marginTop: 2 }}>the shift starts here.</div>
        </div>
      </div>
      <div style={{ maxWidth: 1240, margin: "36px auto 0", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,0.45)" }}>
        <span>Based in New Jersey · Serving schools and organizations nationwide.</span>
        <span>© 2026 Erin Pompa · TruthSpeaks 365</span>
      </div>
    </footer>
  </div>
);

ReactDOM.createRoot(document.getElementById("root")).render(<FAQ />);