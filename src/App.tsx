import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AtSign, Braces, Check,
  ChevronDown, Code2, Command, Database, Download, ExternalLink, Github,
  Globe2, Layers3, Linkedin, Mail, Menu, Moon, MousePointer2, Network,
  Palette, Send, Sparkles, Sun, X, Zap,
} from 'lucide-react';

type Project = { number: string; name: string; type: string; description: string; tags: string[]; status: string; visual: string; details: string[] };

const projects: Project[] = [
  {
    number: '01', name: 'SITENOVA', type: 'Digital product · Business websites',
    description: 'A website concept for independent restaurants — designed to bring menus, reservations and a polished online presence into one place.',
    tags: ['React', 'TypeScript', 'UI/UX', 'Responsive design'], status: 'IN DEVELOPMENT', visual: 'sitenova',
    details: ['Bilingual experience concept for Polish and English audiences', 'Restaurant menu and reservation journey', 'Owner-facing approval flow planned', 'Built around a clear, mobile-first customer experience'],
  },
  {
    number: '02', name: 'TAKU / PORTFOLIO', type: 'Personal brand · Frontend engineering',
    description: 'A responsive personal portfolio with interactive motion, thoughtful typography and a custom visual identity.',
    tags: ['React', 'TypeScript', 'CSS', 'Vite'], status: 'LIVE BUILD', visual: 'portfolio',
    details: ['Interactive portrait with pointer-based depth', 'Responsive navigation and mobile layout', 'Accessible motion and keyboard-friendly controls', 'Reusable components and structured content'],
  },
  {
    number: '03', name: 'NETWORK LAB NOTES', type: 'Academic lab · Networking',
    description: 'A practical learning log for network fundamentals, IP addressing and subnetting exercises using network simulation tools.',
    tags: ['TCP/IP', 'Subnetting', 'Cisco Packet Tracer'], status: 'LEARNING PROJECT', visual: 'network',
    details: ['IPv4 addressing and subnet calculations', 'Network topology practice', 'Troubleshooting notes and diagrams', 'Documented learning outcomes'],
  },
];

const skillGroups = [
  { title: 'FRONTEND & WEB', icon: Code2, level: 'BUILDING', skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Responsive UI'] },
  { title: 'PROGRAMMING', icon: Braces, level: 'PRACTISING', skills: ['Python', 'Java', 'C', 'Object-oriented programming', 'Algorithms'] },
  { title: 'DATA & SYSTEMS', icon: Database, level: 'FOUNDATIONS', skills: ['SQL', 'Relational databases', 'Data structures', 'Linux fundamentals'] },
  { title: 'CLOUD & WORKFLOW', icon: Layers3, level: 'LEARNING', skills: ['Git', 'GitHub', 'AWS fundamentals', 'Azure fundamentals', 'Vercel'] },
  { title: 'NETWORKS & SUPPORT', icon: Network, level: 'PRACTISING', skills: ['TCP/IP', 'Subnetting', 'Cisco Packet Tracer', 'Technical troubleshooting', 'Application support'] },
  { title: 'DESIGN & DELIVERY', icon: Palette, level: 'BUILDING', skills: ['Figma', 'UI/UX principles', 'Technical documentation', 'Problem solving'] },
];

const navItems = ['About', 'Projects', 'Skills', 'Journey', 'Contact'];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [copied, setCopied] = useState(false);
  const portraitRef = useRef<HTMLDivElement>(null);
  const filteredProjects = activeFilter === 'ALL' ? projects : projects.filter((p) => p.status === activeFilter);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = portraitRef.current;
    if (!node) return;
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty('--tilt-x', `${-y * 9}deg`);
      node.style.setProperty('--tilt-y', `${x * 11}deg`);
      node.style.setProperty('--glow-x', `${(x + 0.5) * 100}%`);
      node.style.setProperty('--glow-y', `${(y + 0.5) * 100}%`);
    };
    const reset = () => { node.style.setProperty('--tilt-x', '0deg'); node.style.setProperty('--tilt-y', '0deg'); };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', reset);
    return () => { node.removeEventListener('pointermove', move); node.removeEventListener('pointerleave', reset); };
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false); };
  const copyEmail = async () => {
    const email = 'takujakarasi@icloud.com';
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${email}`; }
  };

  return (
    <main className={dark ? 'site dark' : 'site light'}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="TAKU home"><span>TAKU<sup>®</sup></span><i /> <small>DIGITAL ENGINEER</small></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map((item) => <button key={item} onClick={() => scrollTo(item.toLowerCase())}>{item}</button>)}
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle colour theme">{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <a className="cv-button" href="/files/ADD-YOUR-CV.pdf" target="_blank" rel="noreferrer"><Download size={15} /> CV</a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> COMPUTER SCIENCE <b>·</b> SOFTWARE <b>·</b> DIGITAL SOLUTIONS</div>
          <p className="hero-kicker">HELLO, I'M TAKU.</p>
          <h1>I engineer ideas into <em>digital experiences.</em></h1>
          <p className="hero-description">I’m a Computer Science professional in the making, drawn to thoughtful design, useful technology and solving real-world problems through digital products.</p>
          <div className="hero-buttons"><button className="button button-primary" onClick={() => scrollTo('projects')}>Explore my work <ArrowUpRight size={17} /></button><button className="button button-ghost" onClick={() => scrollTo('contact')}><Mail size={16} /> Let’s connect</button></div>
          <div className="hero-meta"><div><strong>01</strong><span>Curiosity-led<br/>engineering</span></div><div><strong>02</strong><span>Design-minded<br/>problem solving</span></div><div><strong>03</strong><span>Always<br/>building</span></div></div>
        </div>

        <div className="portrait-column">
          <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
          <div className="portrait-card" ref={portraitRef} aria-label="Interactive portrait of Taku">
            <div className="portrait-inner"><img src={`${import.meta.env.BASE_URL}images/taku-portrait.png`} alt="Portrait of Takundanashe Jakarasi, known as Taku" /><div className="portrait-shine" /></div>
            <div className="portrait-label"><span className="live-dot"/> TAKU / DIGITAL ENGINEER</div>
            <div className="portrait-index">FIG. 01 — THE BUILDER</div>
          </div>
          <div className="floating-note note-top"><Sparkles size={14}/><span>Curiosity in motion</span></div>
          <div className="floating-note note-bottom"><span className="note-number">01</span><span>MAKE IT<br/><b>MEAN SOMETHING.</b></span></div>
          <span className="vertical-caption">DESIGN · DEVELOP · DELIVER</span>
        </div>
        <div className="hero-scroll" onClick={() => scrollTo('about')} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollTo('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></div>
        <div className="hero-side-index">01 <i /> 05</div>
      </section>

      <div className="ticker"><div className="ticker-track">{['THOUGHTFUL TECHNOLOGY','DIGITAL CRAFT','BUILD WITH INTENTION','CURIOUS BY DESIGN','THOUGHTFUL TECHNOLOGY','DIGITAL CRAFT','BUILD WITH INTENTION','CURIOUS BY DESIGN'].map((t, i) => <span key={i}>{t}<b>✳</b></span>)}</div></div>

      <section className="section about-section" id="about">
        <div className="section-heading" data-reveal><div className="section-index">01 / THE PERSON</div><span className="section-rule"/><span className="section-aside">A LITTLE CONTEXT</span></div>
        <div className="about-grid">
          <div data-reveal><p className="display-statement">Not just how it <em>looks.</em><br/>How it <em>works.</em></p></div>
          <div className="about-text" data-reveal><p className="lead">I’m Takundanashe Jakarasi — Taku. I’m studying Computer Science at WSEI University in Lublin, Poland, and building toward a career in software and digital technology.</p><p>I’m interested in the space where technology meets people: interfaces that feel effortless, systems that solve practical problems, and products that make everyday work better.</p><p>This portfolio is a living record of what I’m learning, creating and improving — with the process and the details left visible.</p><div className="signature">TAKU<span>®</span></div></div>
        </div>
        <div className="about-facts" data-reveal><div><span>BASED IN</span><strong>Lublin, Poland</strong></div><div><span>FOCUS</span><strong>Software · Web · Systems</strong></div><div><span>APPROACH</span><strong>Learn. Build. Refine.</strong></div><div><span>STATUS</span><strong><i className="live-dot"/> Open to opportunities</strong></div></div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading" data-reveal><div className="section-index">02 / SELECTED WORK</div><span className="section-rule"/><span className="section-aside">IDEAS MADE TANGIBLE</span></div>
        <div className="projects-intro" data-reveal><h2>Work in <em>progress.</em><br/>Progress that <em>matters.</em></h2><p>A selection of digital builds, experiments and practical learning projects. Each one is an opportunity to turn a question into something useful.</p></div>
        <div className="project-filters" data-reveal>{['ALL','IN DEVELOPMENT','LIVE BUILD','LEARNING PROJECT'].map((filter) => <button key={filter} className={activeFilter === filter ? 'active' : ''} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
        <div className="project-list">{filteredProjects.map((project) => <button className="project-row" key={project.number} onClick={() => setActiveProject(project)} data-reveal>
          <span className="project-number">{project.number}</span><div className={`project-art ${project.visual}`}><div className="art-window"><div className="art-top"><i/><i/><i/><span>{project.visual === 'sitenova' ? 'SITENOVA / PREVIEW' : project.visual === 'network' ? 'NETWORK / LAB' : 'TAKU / PORTFOLIO'}</span></div>{project.visual === 'sitenova' ? <div className="sitenova-art"><small>HOSPITALITY / DIGITAL</small><b>Make room<br/><em>for more.</em></b><span>MENU　 RESERVATIONS　 ABOUT</span></div> : project.visual === 'network' ? <div className="network-art"><div className="network-node n1">ROUTER</div><div className="network-node n2">SWITCH</div><div className="network-node n3">CLIENT 01</div><div className="network-node n4">CLIENT 02</div><div className="network-lines"/></div> : <div className="portfolio-art"><b>TAKU<sup>®</sup></b><span>DIGITAL ENGINEER</span><i>I engineer ideas into digital experiences.</i></div>}</div></div>
          <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="project-status"><i/> {project.status}</span></div><span className="project-arrow"><ArrowUpRight size={22}/></span>
        </button>)}</div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading" data-reveal><div className="section-index">03 / TECHNICAL TOOLKIT</div><span className="section-rule"/><span className="section-aside">ALWAYS EXPANDING</span></div>
        <div className="skills-intro" data-reveal><h2>Tools are useful.<br/><em>Knowing why</em> is powerful.</h2><p>My toolkit is growing through coursework, practical projects and independent learning. I’m intentional about showing what I’m practising — not just listing buzzwords.</p></div>
        <div className="skills-grid">{skillGroups.map((group, i) => { const Icon = group.icon; return <article className="skill-card" key={group.title} data-reveal style={{ transitionDelay: `${i * 65}ms` }}><div className="skill-card-top"><Icon size={20}/><span>{group.level}</span></div><h3>{group.title}</h3><div className="skill-chips">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="skill-card-index">0{i + 1}</div></article>; })}</div>
        <p className="skills-note"><span className="live-dot"/> Skill levels reflect current learning and practice; they are not formal certifications.</p>
      </section>

      <section className="section journey-section" id="journey">
        <div className="section-heading" data-reveal><div className="section-index">04 / THE JOURNEY</div><span className="section-rule"/><span className="section-aside">FOUNDATIONS → FUTURE</span></div>
        <div className="journey-grid"><div data-reveal><h2>Building the<br/><em>next chapter.</em></h2><p className="journey-copy">A career is built through consistent practice, real projects and the willingness to keep asking better questions.</p></div><div className="timeline" data-reveal><div className="timeline-item"><span>01 / EDUCATION</span><h3>Computer Science</h3><p>WSEI University · Lublin, Poland</p><small>Undergraduate studies</small></div><div className="timeline-item"><span>02 / EXPERIENCE</span><h3>Travel technology & support</h3><p>Experience in travel operations and IT support environments, including Amex GBT.</p><small>Professional experience</small></div><div className="timeline-item"><span>03 / CURRENT DIRECTION</span><h3>Software engineering</h3><p>Developing stronger foundations in TypeScript, React, Python, SQL, Git and software delivery.</p><small>In progress · 2026—2027</small></div></div></div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-orb"/><div className="section-index" data-reveal>05 / START A CONVERSATION</div><div className="contact-content" data-reveal><p>HAVE A PROJECT, ROLE OR IDEA?</p><h2>Let’s make<br/><em>something matter.</em></h2><button className="contact-mail" onClick={copyEmail}>{copied ? <><Check size={18}/> Email copied</> : <><AtSign size={18}/> Add your email to connect <ArrowUpRight size={18}/></>}</button><span className="contact-hint">Replace the placeholder email in <code>src/App.tsx</code> before publishing.</span></div><div className="contact-bottom"><a className="brand" href="#home"><span>TAKU<sup>®</sup></span><i/><small>DIGITAL ENGINEER</small></a><span>DESIGNED WITH INTENTION · BUILT TO EVOLVE</span><button onClick={() => scrollTo('home')}>BACK TO TOP <ArrowUpRight size={14}/></button></div></section>

      <footer className="footer"><span>© {new Date().getFullYear()} TAKUNDANASHE JAKARASI</span><span>INDEPENDENTLY BUILT · LUBLIN, PL</span><span>ALL RIGHTS RESERVED</span></footer>

      {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)} role="presentation"><article className="project-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close project details"><X/></button><span className="section-index">PROJECT / {activeProject.number}</span><p className="project-type">{activeProject.type}</p><h2>{activeProject.name}</h2><p className="modal-description">{activeProject.description}</p><div className="modal-details">{activeProject.details.map((detail) => <div key={detail}><Check size={15}/>{detail}</div>)}</div><div className="tag-list">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="modal-status"><i/> {activeProject.status}</div><p className="modal-footnote">This case study is a work-in-progress description. Add repository and live-demo links as each project is published.</p></article></div>}
      <div className="cursor-crosshair"><MousePointer2 size={12}/></div>
    </main>
  );
}

export default App;
