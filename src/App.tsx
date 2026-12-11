import { ArrowDownRight, ArrowUpRight, Activity, MapPin, ShieldCheck, Waves } from 'lucide-react';

const capabilities = [
  { icon: MapPin, title: 'See the whole picture', text: 'Bring scattered infrastructure reports together on one living city map.' },
  { icon: Activity, title: 'Understand what repeats', text: 'Connect nearby and recurring issues to reveal patterns that individual complaints can hide.' },
  { icon: ShieldCheck, title: 'Turn insight into action', text: 'Give civic teams a clearer way to verify, prioritise, assign and resolve problems.' },
];

function App() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar glass-surface">
        <a className="brand" href="#top" aria-label="CityPulse home">
          <span className="brand-mark"><Waves size={19} strokeWidth={2.2} /></span>
          <span>citypulse<span className="brand-period">.</span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#why">Why CityPulse</a>
          <a href="#how">How it works</a>
          <a href="#platform">Platform</a>
        </nav>
        <a className="nav-cta" href="#platform">Explore the platform <ArrowUpRight size={15} /></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow glass-surface"><span className="status-dot" /> A clearer picture of every city</div>
          <h1>See the signals.<br /><span>Shape the city.</span></h1>
          <p className="hero-description">A city is more than the problems reported in it. CityPulse connects those signals to reveal what is happening, where it keeps happening, and what needs attention next.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#platform">Discover CityPulse <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#how">Explore how it works <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-line" /> From individual reports to city-wide understanding</div>
        </div>

        <div className="city-stage" aria-label="Abstract visual representing a connected city">
          <div className="stage-orbit orbit-a" />
          <div className="stage-orbit orbit-b" />
          <div className="stage-glow" />
          <div className="city-disc">
            <div className="disc-grid" />
            <div className="city-block block-one"><i /><i /><i /></div>
            <div className="city-block block-two"><i /><i /><i /><i /></div>
            <div className="city-block block-three"><i /><i /></div>
            <div className="city-block block-four"><i /><i /><i /></div>
            <div className="city-road road-one" />
            <div className="city-road road-two" />
            <div className="city-road road-three" />
            <span className="map-pulse pulse-one" />
            <span className="map-pulse pulse-two" />
            <span className="map-pulse pulse-three" />
          </div>
          <div className="floating-card report-card glass-surface"><span className="card-icon"><MapPin size={15} /></span><span><b>Street issue detected</b><small>Connected to nearby reports</small></span><span className="card-indicator" /></div>
          <div className="floating-card insight-card glass-surface"><span className="insight-kicker">CITY INSIGHT</span><b>Recurring hotspot</b><small>Patterns becoming visible</small><div className="insight-bars"><i /><i /><i /><i /><i /><i /><i /></div></div>
          <div className="stage-caption">ONE CITY. CONNECTED SIGNALS.</div>
        </div>
        <div className="hero-bottom"><span>01 / A NEW WAY TO SEE YOUR CITY</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
      </section>

      <section className="intro-section" id="why">
        <div className="section-label">THE CITYPULSE APPROACH</div>
        <div className="intro-grid"><h2>Don't just collect<br />complaints. <span>Connect them.</span></h2><p>One damaged road is a report. Ten reports around the same junction may reveal a pattern. CityPulse helps turn individual observations into a shared understanding of city infrastructure.</p></div>
      </section>

      <section className="capabilities" id="how">
        {capabilities.map(({ icon: Icon, title, text }, index) => (
          <article className="capability-card glass-surface" key={title}>
            <div className="capability-top"><span>0{index + 1}</span><Icon size={21} /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </section>

      <section className="platform-section" id="platform">
        <div><div className="section-label">BUILT FOR SHARED PROGRESS</div><h2>A better view.<br /><span>A more responsive city.</span></h2></div>
        <p>CityPulse brings citizens, civic intelligence and municipal teams into one connected workflow — from the first report to visible resolution.</p>
        <a className="primary-button" href="mailto:hello@citypulse.example">Bring CityPulse to your city <ArrowUpRight size={17} /></a>
      </section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark"><Waves size={17} /></span><span>citypulse<span className="brand-period">.</span></span></a><span>A city that understands its problems.</span><span>© {new Date().getFullYear()} CityPulse</span></footer>
    </main>
  );
}

export default App;
