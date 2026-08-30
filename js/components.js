const iconPaths = {
  bolt: '<path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.6-4.6 2.2 2.2-4.6 4.6-2.2Z"/>',
  waves: '<path d="M3 12h2l2.1-6 3.7 12 2.4-8 1.8 4H21"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  github: '<path d="M15 22v-3.9c.04-1-.33-1.96-1.04-2.67 3.41-.38 7-1.67 7-7.55a5.86 5.86 0 0 0-1.56-4.06A5.47 5.47 0 0 0 19.25.5S18 .12 15 2.13a14.2 14.2 0 0 0-6 0C6 .12 4.75.5 4.75.5a5.47 5.47 0 0 0-.15 3.31 5.86 5.86 0 0 0-1.56 4.06c0 5.87 3.58 7.16 7 7.55A3.75 3.75 0 0 0 9 18.09V22"/><path d="M9 19c-3 .9-3-1.5-4.2-1.8"/>',
  linkedin: '<path d="M6.5 8.5v9M6.5 5.4v.1M10.5 17.5v-5c0-1.7 1.1-2.7 2.6-2.7 1.5 0 2.4 1 2.4 2.7v5M10.5 12.3c0-1.7 1.1-2.5 2.6-2.5 1.5 0 2.4.8 2.4 2.5M3 3h18v18H3z"/>',
  terminal: '<path d="m5 7 4 4-4 4M12 15h7"/><rect x="3" y="3" width="18" height="18" rx="2"/>',
  tower: '<path d="M12 3 5 21h14L12 3ZM8.4 12h7.2M6.2 17h11.6M9.7 7h4.6M12 3v18M8.2 21l3.8-9 3.8 9"/>',
  map: '<path d="m9 18-6-3V5l6 3 6-3 6 3v10l-6-3-6 3Z"/><path d="M9 8v10M15 5v10"/>',
  graduation: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11.2V16c3 2 7 2 10 0v-4.8M21 9v6"/>',
  building: '<path d="M4 21V5h11v16M15 10h5v11M8 9h3M8 13h3M8 17h3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  external: '<path d="M14 4h6v6M20 4 11 13"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
};

export const icon = (name, className = '') => `
  <svg class="icon ${className}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">
    ${iconPaths[name] || iconPaths.grid}
  </svg>`;

const navItems = [
  ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['education', 'Education'], ['contact', 'Contact'],
];

const skillItems = [
  { label: 'C', type: 'TECH', detail: 'Core programming foundations.' },
  { label: 'Python', type: 'TECH', detail: 'General-purpose programming and experimentation.' },
  { label: 'HTML', type: 'TECH', detail: 'Semantic web structure.' },
  { label: 'CSS', type: 'TECH', detail: 'Interface styling and responsive layouts.' },
  { label: 'Node.js', type: 'TECH', detail: 'JavaScript runtime fundamentals.' },
  { label: 'DBMS', type: 'TECH', detail: 'Database management concepts.' },
  { label: 'PLC', type: 'SYSTEM', detail: 'Industrial automation.' },
  { label: 'SCADA', type: 'SYSTEM', detail: 'Monitoring and control systems.' },
  { label: 'MATLAB', type: 'SYSTEM', detail: 'Engineering computation and analysis.' },
  { label: 'Proteus', type: 'SYSTEM', detail: 'Circuit simulation.' },
];

const towerBlueprint = () => `
  <svg class="tower-blueprint" viewBox="0 0 420 760" aria-hidden="true">
    <defs>
      <linearGradient id="tower-stroke" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4ed8ff" />
        <stop offset="50%" stop-color="#1476f5" />
        <stop offset="100%" stop-color="#0b50bc" />
      </linearGradient>
      <filter id="tower-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g class="tower-grid">
      <path d="M40 0v760M120 0v760M200 0v760M280 0v760M360 0v760" />
      <path d="M0 120h420M0 240h420M0 360h420M0 480h420M0 600h420M0 700h420" />
    </g>
    <path class="tower-frame" d="M200 68 126 738h148L200 68ZM148 560h104M162 430h76M175 310h50M186 210h28M154 560l92-130M246 560l-92-130M168 430l64-120M232 430l-64-120M178 310l44-100M222 310l-44-100" />
    <path class="tower-frame crossarms" d="M72 210h256M108 310h184M86 430h228" />
    <path class="tower-insulators" d="M72 210v34M328 210v34M108 310v34M292 310v34M86 430v34M314 430v34" />
    <g class="tower-wires">
      <path d="M72 244C16 320 0 450 0 540M328 244c56 76 72 206 72 296" />
      <path class="pulse-wire" d="M72 244C16 320 0 450 0 540" />
      <path class="pulse-wire delay" d="M328 244c56 76 72 206 72 296" />
    </g>
    <g class="tower-readouts">
      <text x="214" y="98">400kV</text>
      <text x="336" y="238">PHASE A</text>
      <text x="300" y="338">PHASE B</text>
      <text x="322" y="458">PHASE C</text>
      <path d="M206 94h-18M332 234h-18M296 334h-18M318 454h-18" />
    </g>
    <circle class="tower-beacon" cx="200" cy="68" r="4" />
  </svg>`;

const circuitDecoration = (variant = '') => `
  <svg class="circuit-decoration ${variant}" viewBox="0 0 580 210" aria-hidden="true">
    <path d="M4 154h84l28-29h107l37-37h80l31 31h205" />
    <path d="M49 44h83l26 27h86l37 37h78l26-25h150" />
    <path d="M27 192v-31m0 0h23m86-36v46m0 0h21m104-83v50m0 0h23m87-30v46m0 0h19m79-23v42m0 0h24" />
    <g class="circuit-dots"><circle cx="116" cy="125" r="4"/><circle cx="260" cy="88" r="4"/><circle cx="371" cy="119" r="4"/><circle cx="158" cy="71" r="4"/><circle cx="281" cy="108" r="4"/><circle cx="365" cy="83" r="4"/></g>
  </svg>`;

const statusRow = (number, label, value) => `
  <li><span class="status-number">${number}</span><span class="status-label">${label}</span><strong>${value}</strong></li>`;

const header = () => `
  <header class="site-header" id="top">
    <a class="brand" href="#home" aria-label="Akhilesh Yadav — home"><span>AY</span><i><b>Akhilesh Yadav</b><small>Electrical Engineer</small></i></a>
    <nav class="desktop-nav" aria-label="Main navigation">
      ${navItems.map(([id, label]) => `<a href="#${id}" data-nav-link>${label}</a>`).join('')}
    </nav>
    <div class="header-actions">
      <button class="theme-toggle compact" type="button" aria-label="Toggle theme" title="Toggle dark mode">
        <span class="theme-icon-dark">${icon('moon')}</span>
        <span class="theme-icon-light">${icon('sun')}</span>
        <span class="theme-label">Dark Mode</span>
      </button>
      <a class="header-contact" href="#contact">${icon('bolt')} <span>Get in touch</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Open navigation menu</span>${icon('menu')}</button>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <p class="eyebrow">Navigation / 01</p>
      ${navItems.map(([id, label], index) => `<a href="#${id}" data-mobile-link><small>0${index + 1}</small>${label}</a>`).join('')}
      <button class="theme-toggle" type="button" aria-label="Toggle theme">
        <span class="theme-icon-dark">${icon('moon')}</span>
        <span class="theme-icon-light">${icon('sun')}</span>
        <span class="theme-label">Dark Mode</span>
      </button>
    </div>
  </header>`;

const hero = () => `
  <section class="hero section-grid" id="home" aria-labelledby="hero-title">
    <div class="hero-grid-annotation" aria-hidden="true"><span>X-002</span><span>Y-400</span><span>50Hz / GRID</span></div>
    ${circuitDecoration('hero-circuit')}
    <div class="hero-copy reveal">
      <p class="eyebrow spark">${icon('bolt')} Powering the future</p>
      <h1 id="hero-title" aria-label="Akhilesh Yadav"><span>Akhilesh</span><span>Yadav</span></h1>
      <div class="hero-subtitle"><span>Electrical Engineering Student</span><i class="wave-chip">${icon('waves')}</i></div>
      <p class="hero-intro">B.Tech Electrical Engineering student focused on building strong foundations in Power Systems, Electrical Engineering and emerging engineering technologies.</p>
      <div class="hero-ctas">
        <a class="button button-primary magnetic" href="#projects"><span>Explore projects</span>${icon('arrow')}</a>
        <a class="button button-ghost magnetic" href="#contact"><span>Connect with me</span>${icon('arrow')}</a>
      </div>
    </div>
    <aside class="hero-status reveal" aria-label="Current profile status">
      <p class="eyebrow">Live system status</p>
      <ul>
        ${statusRow('01', 'Current focus', 'Power Systems')}
        ${statusRow('02', 'Field', 'Electrical Engineering')}
        ${statusRow('03', 'Status', '2nd Year Student')}
      </ul>
    </aside>
    <div class="portrait-stage" data-parallax="portrait">
      <div class="portrait-halo"></div>
      <div class="portrait-frame">
        <img src="assets/akhilesh-yadav-reference.png" alt="Portrait of Akhilesh Yadav" fetchpriority="high" />
        <span class="portrait-overlay" aria-hidden="true"></span>
      </div>
      <span class="portrait-tag tag-a">ENGINEERING<br />INTERFACE</span>
      <span class="portrait-tag tag-b">AY / 02<br />ACTIVE</span>
    </div>
    <button class="tower-stage interactive-target" type="button" aria-describedby="tower-hint" aria-label="Show transmission tower information" data-cursor-label="GRID">
      ${towerBlueprint()}
      <span class="tower-tooltip" id="tower-hint"><b>High voltage transmission</b><small>Power systems · grid infrastructure</small></span>
    </button>
    <div class="hero-baseline" aria-hidden="true"><span></span><span>36° 46′ N / POWER SYSTEMS</span><span>SCROLL TO EXPLORE</span></div>
  </section>`;

const sectionHeading = (no, kicker, title, body = '') => `
  <div class="section-heading reveal">
    <p class="eyebrow"><span>${no}</span>${kicker}</p>
    <h2>${title}</h2>
    ${body ? `<p>${body}</p>` : ''}
  </div>`;

const about = () => `
  <section class="about section section-grid" id="about" aria-labelledby="about-title">
    <span class="section-index" aria-hidden="true">01</span>
    ${sectionHeading('01', 'Profile / Electrical', 'About <em>me</em>')}
    <div class="about-body reveal">
      <p>I am Akhilesh Yadav, a 2nd year B.Tech Electrical Engineering student at Lovely Professional University. I am developing my foundation in Electrical Engineering with a strong interest in Power Systems, electrical technologies and practical engineering problem solving. I enjoy exploring how electrical systems work and building solutions that connect engineering concepts with real-world applications.</p>
      <a class="text-link" href="#contact">Begin a conversation ${icon('arrow')}</a>
    </div>
    <dl class="about-metadata reveal">
      <div><dt>Education</dt><dd>B.Tech Electrical Engineering</dd></div>
      <div><dt>University</dt><dd>Lovely Professional University</dd></div>
      <div><dt>Current year</dt><dd>2nd Year</dd></div>
    </dl>
    <div class="about-illustration reveal" aria-hidden="true">
      <div class="orbital-grid"></div>
      <svg viewBox="0 0 320 350">
        <path class="diagram-line" d="M160 31v284M39 175h242M78 93h163M78 256h163M98 47l124 256M222 47 98 303" />
        <circle cx="160" cy="175" r="66"/><circle cx="160" cy="175" r="30"/><circle cx="160" cy="31" r="7"/><circle cx="282" cy="175" r="7"/><circle cx="160" cy="315" r="7"/><circle cx="39" cy="175" r="7"/>
        <path class="diagram-pulse" d="M160 31v284"/>
      </svg>
      <small>FOUNDATION / <b>02</b></small>
    </div>
  </section>`;

const powerSystems = () => `
  <section class="power-systems section section-grid" id="power" aria-labelledby="power-title">
    <span class="section-index" aria-hidden="true">02</span>
    ${sectionHeading('02', 'Primary focus / Grid', 'Power <em>systems</em>', 'An evolving interest in the infrastructure that moves electrical energy from source to society.')}
    <div class="grid-visualization reveal" data-parallax="grid">
      <svg class="grid-map" viewBox="0 0 1040 460" role="img" aria-label="Abstract electrical grid visualization">
        <defs><linearGradient id="grid-line" x1="0" x2="1"><stop stop-color="#196ee8"/><stop offset=".5" stop-color="#a4e9ff"/><stop offset="1" stop-color="#196ee8"/></linearGradient></defs>
        <g class="map-wire-base"><path d="M90 281 281 174 493 267 723 112 920 198"/><path d="M90 281 261 368 493 267 735 354 920 198"/><path d="M281 174 345 358 493 267 595 82 723 112"/><path d="M723 112 735 354"/><path d="M261 368 80 416"/></g>
        <g class="map-wire-pulse"><path d="M90 281 281 174 493 267 723 112 920 198"/><path d="M90 281 261 368 493 267 735 354 920 198"/></g>
        <g class="map-node node-transmission"><circle cx="90" cy="281" r="17"/><path d="M90 249 77 305h26L90 249ZM81 280h18M78 293h24"/><text x="50" y="330">SOURCE</text></g>
        <g class="map-node node-transformer"><rect x="259" y="152" width="44" height="44" rx="3"/><path d="M270 174h22M276 164v20M286 164v20"/><text x="236" y="219">TRANSFORMER</text></g>
        <g class="map-node node-substation"><rect x="469" y="243" width="48" height="48" rx="3"/><path d="M478 266h30M483 255v22M494 255v22M505 255v22"/><text x="460" y="320">SUBSTATION</text></g>
        <g class="map-node node-city"><circle cx="723" cy="112" r="18"/><path d="M713 121v-19h20v19M717 121v-10h4v10M725 121v-10h4v10"/><text x="699" y="152">NETWORK</text></g>
        <g class="map-node node-end"><circle cx="920" cy="198" r="12"/><circle cx="920" cy="198" r="4"/><text x="897" y="230">LOAD</text></g>
      </svg>
      <div class="grid-component-list">
        <button type="button" class="grid-component" data-component="Transmission Line" data-detail="Transfers electrical energy across interconnected grid infrastructure."><span>01</span>Transmission line</button>
        <button type="button" class="grid-component" data-component="Transformer" data-detail="Voltage transformation within electrical power networks."><span>02</span>Transformer</button>
        <button type="button" class="grid-component" data-component="Substation" data-detail="Switching, protection and voltage transformation."><span>03</span>Substation</button>
      </div>
      <div class="grid-info" aria-live="polite"><span>Component / overview</span><b>Hover a grid component</b><p>Explore a few common parts of interconnected power infrastructure.</p></div>
    </div>
  </section>`;

const skills = () => `
  <section class="skills section section-grid" id="skills" aria-labelledby="skills-title">
    <span class="section-index" aria-hidden="true">03</span>
    ${sectionHeading('03', 'Control panel / Capabilities', 'Skills <em>matrix</em>', 'A connected view of programming foundations and electrical-engineering tools.')}
    <div class="skills-console reveal">
      <div class="console-topline"><span>SYSTEM / SKILL NETWORK</span><span class="system-online"><i></i> ONLINE</span></div>
      <svg class="skill-connections" viewBox="0 0 900 490" preserveAspectRatio="none" aria-hidden="true">
        <path d="M94 91 300 91 444 181 687 181M94 91 210 285 444 181M300 91 444 181 691 384M210 285 445 396 691 384M94 392 210 285M445 396 691 384M687 181 802 91"/>
        <path class="connection-pulse" d="M94 91 300 91 444 181 687 181M210 285 445 396 691 384"/>
      </svg>
      <div class="skill-nodes">
        ${skillItems.map((skill, index) => `<button class="skill-node skill-${index + 1}" type="button" data-skill="${skill.label}" data-type="${skill.type}" data-detail="${skill.detail}"><span>${String(index + 1).padStart(2, '0')}</span><b>${skill.label}</b><i></i></button>`).join('')}
      </div>
      <aside class="skill-info" aria-live="polite"><span>Selected capability</span><h3>Choose a node</h3><p>Hover or focus a skill to explore its role in the system.</p><small>NETWORK STATUS: STABLE</small></aside>
    </div>
  </section>`;

const projects = () => `
  <section class="projects section section-grid" id="projects" aria-labelledby="projects-title">
    <span class="section-index" aria-hidden="true">04</span>
    ${sectionHeading('04', 'Selected work / 01', 'A practical <em>signal</em>')}
    <article class="project-card reveal" data-tilt data-cursor-label="VIEW">
      <div class="project-card-head"><p class="eyebrow">Project 01</p><span class="project-status"><i></i> Concept showcase</span></div>
      <div class="project-copy">
        <h3>Physical Deterioration<br />Detecting Sensor</h3>
        <p>A sensor-based engineering project focused on detecting physical deterioration and providing an approach for monitoring changes in physical conditions.</p>
        <div class="project-actions">
          <button type="button" class="button button-disabled" disabled aria-disabled="true">${icon('external')} Project image pending</button>
          <button type="button" class="text-link muted" disabled aria-disabled="true">GitHub / demo unavailable ${icon('arrow')}</button>
        </div>
      </div>
      <div class="sensor-visual" aria-label="Abstract project visualization: sensor then signal then processing then detection" role="img">
        <p class="eyebrow">Abstract monitoring flow</p>
        <svg viewBox="0 0 670 310" aria-hidden="true">
          <path class="sensor-route" d="M88 154h124l56-58h124l56 58h137"/>
          <path class="sensor-route-alt" d="M88 154h124l56 58h124l56-58h137"/>
          <path class="sensor-pulse" d="M88 154h124l56-58h124l56 58h137"/>
          <g class="sensor-node"><circle cx="88" cy="154" r="38"/><path d="M73 154h30M88 139v30"/><text x="60" y="223">SENSOR</text></g>
          <g class="sensor-node"><rect x="230" y="58" width="76" height="76" rx="3"/><path d="M248 96h40M268 76v40"/><text x="242" y="177">SIGNAL</text></g>
          <g class="sensor-node"><rect x="392" y="58" width="76" height="76" rx="3"/><path d="M408 77h44v38h-44zM414 84h10m4 0h18m-32 10h27m-27 10h20"/><text x="379" y="177">PROCESSING</text></g>
          <g class="sensor-node"><circle cx="585" cy="154" r="38"/><path d="m568 155 11 11 24-27"/><text x="552" y="223">DETECTION</text></g>
        </svg>
        <span class="sensor-caption">Technical visualization — conceptual only</span>
      </div>
      <div class="project-corner project-corner-a" aria-hidden="true"></div><div class="project-corner project-corner-b" aria-hidden="true"></div>
    </article>
  </section>`;

const education = () => `
  <section class="education section section-grid" id="education" aria-labelledby="education-title">
    <span class="section-index" aria-hidden="true">05</span>
    ${sectionHeading('05', 'Learning path / Present', 'Education <em>network</em>')}
    <div class="education-layout reveal">
      <div class="education-line" aria-hidden="true"><span></span><i class="line-pulse"></i></div>
      <article class="education-card start"><span class="edu-point"></span><p class="eyebrow">2023 — present</p><h3>Lovely Professional University</h3><p>B.Tech in Electrical Engineering</p></article>
      <article class="education-card current"><span class="edu-point"></span><p class="eyebrow">Current position</p><h3>2nd Year Student</h3><p>Building foundations in power systems and electrical engineering.</p></article>
      <aside class="education-note"><span>NETWORK / 05</span><b>Knowledge travels forward.</b><p>Each point marks an active part of an ongoing engineering learning path.</p></aside>
    </div>
  </section>`;

const contact = () => `
  <section class="contact section section-grid" id="contact" aria-labelledby="contact-title">
    ${circuitDecoration('contact-circuit')}
    <span class="section-index" aria-hidden="true">06</span>
    <div class="contact-main reveal">
      <p class="eyebrow">06 / Start a connection</p>
      <h2 id="contact-title">Let's<br /><em>connect.</em></h2>
      <p>Interested in engineering, power systems and practical technology? Let's connect.</p>
      <a class="button button-primary magnetic" href="mailto:akhileshyadav972113@gmail.com"><span>Email me</span>${icon('arrow')}</a>
    </div>
    <address class="contact-links reveal">
      <a href="mailto:akhileshyadav972113@gmail.com"><span>${icon('mail')}</span><i><small>Email</small>akhileshyadav972113@gmail.com</i>${icon('arrow')}</a>
      <a href="https://github.com/Akhileshyadav9721138362" target="_blank" rel="noreferrer"><span>${icon('github')}</span><i><small>GitHub</small>github.com/Akhileshyadav9721138362</i>${icon('external')}</a>
      <a href="https://www.linkedin.com/in/akhilesh-yadav-618a7938a/" target="_blank" rel="noreferrer"><span>${icon('linkedin')}</span><i><small>LinkedIn</small>linkedin.com/in/akhilesh-yadav-618a7938a</i>${icon('external')}</a>
    </address>
    <div class="contact-grid-readout" aria-hidden="true"><span>HV LINK ESTABLISHED</span><span>AY / POWER SYSTEMS</span><span>50Hz</span></div>
  </section>`;

const footer = () => `
  <footer class="site-footer">
    <p><b>AY</b> — Akhilesh Yadav</p><p>Electrical Engineering</p><p>Building knowledge. Powering ideas. <span class="mini-wave">${icon('waves')}</span></p>
  </footer>`;

export const page = () => `
  ${header()}
  <main id="main-content">
    ${hero()}
    ${about()}
    ${powerSystems()}
    ${skills()}
    ${projects()}
    ${education()}
    ${contact()}
  </main>
  ${footer()}`;
