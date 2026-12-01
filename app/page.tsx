const services = [
  { n: '01', icon: '☀', title: 'Solar & Inverter Systems', desc: 'Reliable solar power solutions, inverter installations, battery integration, system configuration and fault diagnosis.', tags: ['Solar design', 'Inverter setup', 'Battery systems'] },
  { n: '02', icon: '⌂', title: 'Smart Home Automation', desc: 'Intelligent control of lighting, access, switches, locks and connected devices for more convenient spaces.', tags: ['Smart switches', 'Smart locks', 'Home automation'] },
  { n: '03', icon: '◉', title: 'CCTV & Security Systems', desc: 'Security camera planning, installation, recorder configuration and practical guidance for safer properties.', tags: ['IP cameras', 'DVR / NVR', 'Remote viewing'] },
  { n: '04', icon: 'ϟ', title: 'Electrical Engineering', desc: 'Electrical installation, wiring, diagnostics, troubleshooting and technical solutions for residential and commercial projects.', tags: ['Wiring', 'Fault diagnosis', 'Electrical piping'] },
];
const training = ['Solar installation & inverter systems', 'CCTV installation and configuration', 'Wired smart home automation', 'Electrical installation and practical skills'];
const projects = [
  { title: 'Solar & energy systems', label: 'POWER ENGINEERING', image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9f?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Smart access & automation', label: 'CONNECTED LIVING', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=85' },
  { title: 'CCTV & surveillance', label: 'SECURITY TECHNOLOGY', image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=85' },
];

export default function Home() {
  return <main>
    <div className="topline"><span>ENGINEERING PRACTICE. REAL-WORLD SOLUTIONS.</span><span>ABUJA, NIGERIA&nbsp; · &nbsp;0701 101 3333</span></div>
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="brand-mark">DE<span>+</span></span><span className="brand-name">DE-EBUMARS<small>INNOVATION LTD</small></span></a>
      <nav><a href="#services">Services</a><a href="#work">Our expertise</a><a href="#training">Training</a><a href="#about">About</a></nav>
      <a className="nav-cta" href="https://wa.me/2347011013333" target="_blank">Let's talk <b>↗</b></a>
    </header>

    <section className="hero" id="home">
      <div className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content wrap">
        <div className="eyebrow light"><i /> THE FUTURE IS BUILT, NOT WISHED FOR</div>
        <h1>Engineering a<br/><em>smarter</em> way to live.</h1>
        <p>From dependable solar power to intelligent buildings and security systems, we turn engineering knowledge into solutions that work in the real world.</p>
        <div className="hero-actions"><a className="btn primary" href="https://wa.me/2347011013333" target="_blank">Discuss your project <span>↗</span></a><a className="text-link" href="#services">Explore what we do <span>↓</span></a></div>
        <div className="hero-foot"><span>01 / ENGINEERING SOLUTIONS</span><span>POWER · SECURITY · AUTOMATION · TRAINING</span></div>
      </div>
      <div className="hero-stamp"><span>DE</span><small>SYMBOL OF<br/>ENGINEERING</small></div>
    </section>

    <section className="intro wrap" id="about">
      <div className="intro-label"><span className="eyebrow"><i/> WHO WE ARE</span><span className="vertical-note">BUILT ON KNOWLEDGE. DRIVEN BY INNOVATION.</span></div>
      <div className="intro-copy"><h2>Technology should make everyday life <em>work better.</em></h2><p>At De-Ebumars Innovation Ltd, we bring electrical engineering, practical training and emerging technologies together. We help homes, businesses and aspiring technicians understand, install and get more from the systems that power modern life.</p><a className="under-link" href="#training">Discover our approach <span>↗</span></a></div>
      <div className="intro-stat"><strong>01</strong><span>One mission:<br/>make technology<br/>practical and useful.</span></div>
    </section>

    <section className="services-section" id="services"><div className="wrap"><div className="section-head"><div><span className="eyebrow"><i/> WHAT WE DO</span><h2>Engineering for<br/><em>everyday impact.</em></h2></div><p>Integrated technical services for the spaces where people live, work, learn and grow.</p></div>
      <div className="service-grid">{services.map(s=><article className="service-card" key={s.n}><div className="service-top"><span>{s.n} / SOLUTIONS</span><b>{s.icon}</b></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
    </div></section>

    <section className="work-section wrap" id="work"><div className="section-head"><div><span className="eyebrow"><i/> OUR EXPERTISE</span><h2>Practical skill.<br/><em>Precision delivery.</em></h2></div><p>Explore the technology and systems at the heart of our work. Every project begins with understanding the need and ends with a solution designed to perform.</p></div>
      <div className="work-grid">{projects.map((p,i)=><article className="work-card" key={p.title}><div className="work-img" style={{backgroundImage:`url('${p.image}')`}}><span>0{i+1}</span></div><div className="work-meta"><small>{p.label}</small><h3>{p.title}</h3><a href="https://wa.me/2347011013333" target="_blank" aria-label={`Enquire about ${p.title}`}>↗</a></div></article>)}</div>
      <p className="image-note">Illustrative imagery. Replace with De-Ebumars' verified project photographs before launch.</p>
    </section>

    <section className="training-section" id="training"><div className="training-photo"/><div className="training-content"><span className="eyebrow light"><i/> DE-EBUMARS ACADEMY</span><h2>Learn the skill.<br/><em>Build the future.</em></h2><p>We believe practical knowledge creates opportunity. Our hands-on training helps learners build confidence with the tools, systems and techniques used in today's electrical and technology industries.</p><div className="training-list">{training.map((t,i)=><div key={t}><span>0{i+1}</span>{t}<b>↗</b></div>)}</div><a className="btn primary" href="https://wa.me/2347011013333?text=Hello%20De-Ebumars%2C%20I%27d%20like%20to%20enquire%20about%20your%20technical%20training." target="_blank">Enquire about training <span>↗</span></a></div></section>

    <section className="youtube-section wrap"><div className="youtube-icon">▶</div><div><span className="eyebrow"><i/> LEARN WITH US</span><h2>Engineering knowledge,<br/><em>shared openly.</em></h2><p>Watch practical tutorials, installation guides, live sessions and technical conversations on De Ebumars Tech Evolution.</p><a className="under-link" href="https://www.youtube.com/@De_ebumars" target="_blank">Visit our YouTube channel <span>↗</span></a></div><div className="youtube-count"><strong>1.5K+</strong><span>subscribers learning<br/>alongside us</span><strong>145</strong><span>videos and practical<br/>learning sessions</span></div></section>

    <section className="contact-section"><div className="wrap contact-inner"><div><span className="eyebrow light"><i/> START A CONVERSATION</span><h2>Have a project<br/>in <em>mind?</em></h2><p>Tell us what you need. Let's work out the right engineering solution together.</p></div><div className="contact-details"><a href="tel:+2347011013333"><small>CALL / WHATSAPP</small><strong>+234 701 101 3333 ↗</strong></a><div><small>VISIT US</small><strong>Suite D39A, Platinum Mega Mall,<br/>Jahi, Abuja, Nigeria</strong></div><a href="mailto:hello@de-ebumars.com"><small>ONLINE</small><strong>de-ebumars.com ↗</strong></a></div></div></section>
    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">DE<span>+</span></span><span className="brand-name">DE-EBUMARS<small>INNOVATION LTD</small></span></a><span>SYMBOL OF ENGINEERING</span><div><a href="https://www.instagram.com/de_ebumars" target="_blank">Instagram</a><a href="https://www.facebook.com/Ebumars" target="_blank">Facebook</a><a href="https://www.linkedin.com/company/de-ebumars-innovations-limited" target="_blank">LinkedIn</a><a href="https://www.youtube.com/@De_ebumars" target="_blank">YouTube</a></div><small>© {new Date().getFullYear()} De-Ebumars Innovation Ltd. All rights reserved.</small></footer>
  </main>;
}
