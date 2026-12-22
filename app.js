(function(){
  "use strict";
  const C=window.PORTFOLIO_CONTENT;
  if(!C) throw new Error("Portfolio content failed to load.");
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const arrow=(down)=>'<span class="arrow-icon'+(down?' down':'')+'" aria-hidden="true">'+(down?'↓':'↗')+'</span>';
  const external=(url,label,className)=>'<a class="'+(className||'')+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';

  function retroPreview(){
    return '<img class="retro98-screenshot" src="assets/retro98-showcase.webp" alt="Retro98 running with its classic desktop, windows and utilities" loading="lazy" decoding="async">';
  }
  function featuredArt(project){
    if(project.preview==="glyph") return '<div class="preview-shell preview-glyph"><div class="mock-top"><span class="mock-dots"><i></i><i></i><i></i><i></i><i></i></span><b>NIDHRYXOS</b><span>WIFI ▮▮▮</span></div><div class="mock-desktop"><div class="mock-side"><b>01</b><b>02</b><b>03</b><b>04</b></div><div class="mock-main"><small>WAYLAND SESSION</small><strong>09:47</strong><span>Welcome back.</span><div class="mock-tiles"><i>Files</i><i>Settings</i><i>Terminal</i></div></div></div><div class="mock-bottom"><span>CPU 18%</span><span>RAM 4.2 GB</span><span>ARCH / X86_64</span></div></div>';
    if(project.preview==="cipher") return '<div class="preview-shell preview-cipher"><div class="watch-stage"><div class="watch-strap"></div><div class="watch-body"><div class="watch-screen"><small>WATCH MODE</small><strong>10:08</strong><span>MON · 22 DEC</span><i></i><b>81% BATTERY</b></div></div></div><div class="pin-stage"><small>LAUNCHER MODE</small><b>ENTER PIN</b><div class="pin-dots"><i></i><i></i><i></i><i></i></div><div class="pin-grid"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i><i>•</i><i>0</i><i>⌫</i></div></div></div>';
    if(project.preview==="oneglyph") return '<div class="preview-shell preview-one"><div class="phone-preview"><img src="assets/oneglyph-phone-preview.svg" alt="Nothing Phone rear panel with its single Glyph light" loading="lazy"><span class="glyph-pulse"></span><small>NOTHING PHONE (3a) LITE</small></div><div class="glyph-modes"><small>ONE DOT / MODES</small><b>music</b><b>notify</b><b class="active">morse</b><b>timer</b><b>charge</b><strong>·−·· · −−− −·</strong></div></div>';
    if(project.preview==="tv") return '<div class="preview-shell preview-tv"><div class="tv-frame"><div class="tv-screen"><div class="tv-topbar"><b>publivore</b><span>HOME　 SEARCH　 LIBRARY</span></div><div class="tv-hero-tile"><small>FEATURED / NOW PLAYING</small><b>Explore something<br>worth watching.</b><i>▶</i></div><div class="tv-row-title">Recommended</div><div class="tv-tiles"><i></i><i class="focus-tile"></i><i></i><i></i></div><div class="tv-row-title">Continue watching</div><div class="tv-tiles short"><i></i><i></i><i></i></div></div></div></div>';
    if(project.preview==="retro") return '<div class="preview-shell preview-retro">'+retroPreview()+'</div>';
    return '<div class="preview-shell preview-generic"><span>'+esc(project.name)+'</span><b>IN DEVELOPMENT</b></div>';
  }
  function featureMarkup(project){
    let links='';
    if(project.release)links+=external(project.release,'Download APK '+arrow(false),'work-link secondary');
    links+=external(project.url,'Source '+arrow(false),'work-link primary');
    if(project.site)links+=external(project.site,'Website '+arrow(false),'work-link secondary');
    const details=project.details.slice(0,2).map(d=>'<li>'+esc(d)+'</li>').join('');
    const tech=project.tech.map(t=>'<span>'+esc(t)+'</span>').join('');
    return '<article class="work-card featured-work-card" data-reveal>'+
      '<div class="work-card-art"><div class="work-card-art-top"><span>'+esc(project.number)+' / '+esc(project.kind)+'</span><span>PROJECT PREVIEW</span></div>'+
      '<div class="feature-preview" data-preview="'+esc(project.preview)+'">'+featuredArt(project)+(project.previewNote?'<div class="preview-disclaimer">'+esc(project.previewNote)+'</div>':'')+'</div>'+
      '<a class="work-card-open" href="'+esc(project.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+esc(project.name)+' source">'+arrow(false)+'</a></div>'+
      '<div class="work-card-content"><div class="work-card-meta"><span>'+esc(project.kind)+'</span><span class="work-status '+(project.solidState?'solid':'')+'">'+(project.solidState?'':'<i></i>')+esc(project.state)+'</span></div>'+
      '<h3>'+esc(project.name)+'</h3><p class="work-card-tagline">'+esc(project.tagline)+'</p><p class="work-card-description">'+esc(project.description)+'</p>'+
      '<ul class="work-card-details">'+details+'</ul><div class="work-card-bottom"><div class="work-tech">'+tech+'</div><div class="work-card-links">'+links+'</div></div></div></article>';
  }
  function appArt(type){
    if(type==="wave")return '<div class="art-wave">'+Array.from({length:22},(_,i)=>'<i style="--bar:'+(18+Math.abs(Math.sin(i*.7))*58+(i%4)*5)+'%"></i>').join('')+'<div class="mini-player"><span>NOW PLAYING</span><b>Ⅱ</b></div></div>';
    if(type==="shield")return '<div class="art-shield"><span>◈</span><div><b>PIN</b><b>FINGERPRINT</b><b>FACE AUTH</b></div></div>';
    if(type==="clock")return '<div class="art-clock"><div class="clock-face"><i class="hand hour"></i><i class="hand minute"></i><i class="hand second"></i><b></b></div><small>YOUR LOCAL TIME</small><strong class="clock-digital">10:10</strong></div>';
    if(type==="desktop")return '<div class="art-desktop"><div class="desktop-mini-bar"><b>GLYPH</b><span>● ● ●</span></div><div class="desktop-mini-content"><div class="desktop-mini-dock"><i>⌂</i><i>▤</i><i>⌘</i><i>⚙</i></div><div class="desktop-mini-widget"><strong>10:08</strong><small>ARCH LINUX</small></div><div class="desktop-mini-row"><span>AMOLED BLACK</span><span>NOCTALIA</span></div></div></div>';
    return '<div class="art-terminal"><div class="art-terminal-head"><i></i><i></i><i></i><span>leon@arch:~</span></div><code>$ avenueboot Win11.iso /dev/sdb</code><code>→ checking ISO… <b>Windows ✓</b></code><code>→ writing <b>████████ 100%</b></code><code>✓ safe to remove.</code></div>';
  }
  function appMarkup(project){
    return '<article class="work-card compact-work-card" data-reveal><div class="compact-art-wrap"><div class="compact-art">'+appArt(project.art)+'</div></div>'+
      '<div class="work-card-content"><div class="work-card-meta"><span>'+esc(project.kind)+'</span><span class="work-status '+(project.solidStatus?'solid':'')+'">'+(project.solidStatus?'':'<i></i>')+esc(project.status)+'</span></div>'+
      '<h3>'+esc(project.name)+'</h3><p class="work-card-description">'+esc(project.description)+'</p><div class="work-card-bottom"><div class="work-tech">'+project.tech.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div><div class="work-card-links">'+external(project.url,'Source '+arrow(false),'work-link primary')+'</div></div></div></article>';
  }

  function render(){
    const root=document.getElementById("app");
    const shapeOptions=[["cookie12","12-sided cookie"],["flower","Flower"],["sunny","Sunny"],["verySunny","Very sunny"],["burst","Soft burst"],["clover","Clover"],["gem","Gem"],["puffy","Puffy"],["heart","Heart"],["slanted","Slanted"],["bun","Bun"],["arch","Arch"]];
    const shapeButtons=shapeOptions.map((item,i)=>'<button type="button" data-shape-select="'+item[0]+'" aria-pressed="'+(i===0?'true':'false')+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+item[1]+'</button>').join('');
    const repoRows=C.repositoryIndex.map((p,i)=>'<a class="repo-row" href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer"><span class="repo-number">'+String(i+1).padStart(2,'0')+'</span><span class="repo-main"><b>'+esc(p.name)+'</b><small>'+esc(p.kind)+'</small></span><span class="repo-description">'+esc(p.description)+'</span><span class="repo-state">'+esc(p.status)+'</span><span class="repo-arrow">↗</span></a>').join('');
    const principles=[
      ["01 / PURPOSE","◎","One job, done well.","Build around a real use, not a feature checklist. Keep the interface out of the way."],
      ["02 / SYSTEMS","⌘","Respect the platform.","Understand the system beneath the surface and make its strengths work for the user."],
      ["03 / OPEN SOURCE","⌁","Build in the open.","Keep source, progress and limitations visible. Let the work speak for itself."],
      ["04 / CRAFT","✳","Mind the details.","Spacing, feedback, motion and accessibility are part of making software work."]
    ];
    const principleCards=principles.map(p=>'<article class="principle-card" data-reveal><small>'+p[0]+'</small><span class="principle-icon" aria-hidden="true">'+p[1]+'</span><h3>'+p[2]+'</h3><p>'+p[3]+'</p></article>').join('');
    const interestRows=C.about.interests.map((x,i)=>'<span><i>'+String(i+1).padStart(2,'0')+'</i>'+esc(x)+'</span>').join('');
    const environmentRows=C.about.environment.map(pair=>'<div><small>'+esc(pair[0])+'</small><b>'+esc(pair[1])+'</b></div>').join('');
    const toolGroups=C.about.tools.map(group=>'<div class="toolbox-group"><small>'+esc(group.title)+'</small><div>'+group.items.map(item=>'<span>'+esc(item)+'</span>').join('')+'</div></div>').join('');
    const labRows=C.lab.map((item,i)=>'<article class="lab-item" data-reveal><span class="lab-number">'+String(i+1).padStart(2,'0')+'</span><div class="lab-item-main"><small>'+esc(item[0])+' · '+esc(item[1])+'</small><h3>'+esc(item[2])+'</h3><p>'+esc(item[3])+'</p></div><span class="lab-arrow">↗</span></article>').join('');
    root.innerHTML=[
      '<a class="skip-link" href="#main">Skip to content</a>',
      '<header class="site-header" id="site-header"><nav class="main-nav wrap" aria-label="Main navigation">',
      '<a class="brand" href="#top" aria-label="Leon Sony home"><span class="brand-mark" aria-hidden="true">LS</span><span class="brand-copy"><b>Leon Sony</b><small>@jackson4rocks</small></span></a>',
      '<div class="desktop-links"><a href="#work" data-nav="work" class="active">Projects</a><a href="#principles" data-nav="principles">Principles</a><a href="#design" data-nav="design">Design</a><a href="#about" data-nav="about">About</a><a href="#contact" data-nav="contact">Contact</a></div>',
      '<div class="nav-actions">'+external(C.identity.github,'GitHub '+arrow(false),'github-pill')+'<button class="menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-sheet"><span></span><span></span><b>Menu</b></button></div></nav></header>',
      '<div class="mobile-sheet" id="mobile-sheet" aria-hidden="true"><div class="mobile-sheet-head"><span>Explore</span><button id="menu-close" type="button">Close ×</button></div>',
      '<nav class="mobile-sheet-links" aria-label="Mobile navigation"><a href="#work" data-menu-link="work"><small>01</small>Projects <span>↗</span></a><a href="#principles" data-menu-link="principles"><small>02</small>Principles <span>↗</span></a><a href="#design" data-menu-link="design"><small>03</small>Design <span>↗</span></a><a href="#about" data-menu-link="about"><small>04</small>About <span>↗</span></a><a href="#contact" data-menu-link="contact"><small>05</small>Contact <span>↗</span></a></nav>',
      '<div class="mobile-sheet-bottom"><p><i></i> Linux · Android · open source</p><div>'+external(C.identity.github,'GitHub '+arrow(false),'pill-button outline')+external('mailto:'+C.identity.email,'Email '+arrow(false),'pill-button white')+'</div></div></div>',
      '<main id="main" class="wrap"><section class="hero" id="top" aria-labelledby="hero-title"><div class="hero-grid"><div class="hero-copy">',
      '<div class="hero-eyebrow"><i></i> INDEPENDENT DEVELOPER <span>·</span> LINUX & ANDROID</div><h1 id="hero-title">Software,<br><em>made with care.</em></h1>',
      '<p class="hero-description">I am Leon — a developer working across Linux and Android. I build applications, desktop experiences and system-level tools, with a soft spot for thoughtful details and software that feels right to use.</p>',
      '<div class="hero-actions"><a class="pill-button white" href="#work">Explore projects '+arrow(true)+'</a>'+external(C.identity.github,'View GitHub '+arrow(false),'pill-button outline')+'</div>',
      '<div class="hero-traits"><span>Android</span><i></i><span>Linux</span><i></i><span>Open source</span><i></i><span>Systems</span></div></div>',
      '<div class="hero-visual" aria-label="Abstract monochrome shape representing Linux and Android development"><div class="hero-visual-top"><span>JACKSON4ROCKS</span><span>01 — 05</span></div>',
      '<div class="hero-art-orbit"><div class="hero-art-ring ring-one"></div><div class="hero-art-ring ring-two"></div><div class="hero-art-shape"><span>LS</span></div><span class="hero-orbit-label label-one">LINUX</span><span class="hero-orbit-label label-two">ANDROID</span><span class="hero-orbit-label label-three">LOW LEVEL</span></div>',
      '<div class="hero-visual-bottom"><b>Build · break · fix</b><span>LEON SONY / DEVELOPER</span></div></div></div>',
      '<div class="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span class="hero-note-line"></span><span>01 / SELECTED WORK</span></div></section>',
      '<section class="section work-section" id="work" aria-labelledby="work-title"><div class="section-intro"><div><div class="eyebrow">01 / PROJECTS</div><h2 id="work-title">A few things,<br><em>made with purpose.</em></h2></div><p>Apps, desktop software and tools. Each project has its own job, its own constraints and its own little details worth getting right.</p></div>',
      '<div class="featured-list work-grid">'+C.featured.map(featureMarkup).join('')+'</div>',
      '<div class="more-apps-heading"><div><div class="eyebrow">MORE WORK</div><h3>Small tools & <em>experiments.</em></h3></div><p>Other things I have built or am still exploring.</p></div>',
      '<div class="apps-grid work-grid">'+C.moreApps.map(appMarkup).join('')+'</div>',
      '<div class="repo-index"><div class="repo-index-heading"><h3>Also in the repositories</h3><span>MORE PROJECTS ↗</span></div><div class="repo-list">'+repoRows+'</div></div></section>',
      '<section class="section principles-section" id="principles" aria-labelledby="principles-title"><div class="section-intro"><div><div class="eyebrow">02 / PRINCIPLES</div><h2 id="principles-title">Good software<br><em>starts with care.</em></h2></div><p>The work may happen deep in a system, but the experience should feel clear, considered and human.</p></div><div class="principles-grid">'+principleCards+'</div></section>',
      '<section class="section design-section" id="design" aria-labelledby="design-title"><div class="section-intro"><div><div class="eyebrow">03 / SHAPE & MOTION</div><h2 id="design-title">Shapes that morph.<br><em>Motion that springs.</em></h2></div><p>A small study in expressive forms. Pick a shape and see the surface shift — monochrome, but never lifeless.</p></div>',
      '<div class="shape-playground"><div class="shape-display"><div class="shape-display-meta"><span>SHAPE PLAYGROUND</span><span>INTERACTIVE STUDY / 12 FORMS</span></div><div class="shape-display-stage"><div class="shape-orbit orbit-a"></div><div class="shape-orbit orbit-b"></div><div class="shape-stage" data-shape-stage data-shape="cookie12" aria-hidden="true"><span>LS</span></div></div><div class="shape-display-caption"><span>NOW SHOWING</span><b id="shape-current" aria-live="polite">12-sided cookie</b></div></div>',
      '<div class="shape-picker"><div class="shape-picker-heading"><b>Explore the shape family</b><span>SELECT A FORM</span></div><div class="shape-actions" role="group" aria-label="Choose an expressive shape">'+shapeButtons+'</div><p class="shape-picker-note">The form changes with a soft spring transition. The motion respects your device reduced-motion setting.</p></div></div></section>',
      '<section class="section about-section" id="about" aria-labelledby="about-title"><div class="section-intro"><div><div class="eyebrow">04 / A LITTLE ABOUT ME</div><h2 id="about-title">Curious about<br><em>every layer.</em></h2></div><p>'+esc(C.about.sideIntro)+'</p></div>',
      '<div class="about-layout"><div class="about-copy"><p class="about-lead">'+esc(C.about.intro)+'</p><p>'+esc(C.about.philosophy)+'</p><div class="interest-list">'+interestRows+'</div></div>',
      '<div class="about-side"><div class="environment-card"><div class="env-card-head"><b>My environment</b><span>~/.config</span></div><div class="env-list">'+environmentRows+'</div></div><div class="toolbox-card"><div class="eyebrow">TOOLBOX</div>'+toolGroups+'</div></div></div></section>',
      '<section class="section lab-section" id="lab" aria-labelledby="lab-title"><div class="section-intro"><div><div class="eyebrow">05 / IN PROGRESS</div><h2 id="lab-title">Still being<br><em>worked on.</em></h2></div><p>Some projects take a little longer. Here are a few directions currently in progress — not claims that a release is ready.</p></div><div class="lab-list">'+labRows+'</div></section>',
      '<section class="section contact-section" id="contact" aria-labelledby="contact-title"><div class="contact-panel"><div class="eyebrow">06 / GET IN TOUCH</div><h2 id="contact-title">Have an idea?<br><em>Let us make it work.</em></h2><p>'+esc(C.contact.body)+'</p>',
      '<a class="contact-email" href="mailto:'+esc(C.identity.email)+'"><span>'+esc(C.identity.email)+'</span><b>'+arrow(false)+'</b></a>',
      '<div class="contact-links"><a href="'+esc(C.identity.github)+'" target="_blank" rel="noopener noreferrer">GitHub / @Jackson4Rocks '+arrow(false)+'</a><a href="https://github.com/Jackson4Rocks?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories '+arrow(false)+'</a></div></div></section>',
      '</main><footer class="site-footer wrap"><div class="footer-wordmark">Leon <em>Sony.</em></div><div class="footer-bar"><span>© 2026 Leon Sony · Jackson4Rocks</span><span>'+esc(C.footer)+'</span><a href="#top">Back to top ↑</a></div></footer>'
    ].join('');
  }

  render();
  const header=document.getElementById("site-header");
  const navLinks=[...document.querySelectorAll("[data-nav]")];
  const menuLinks=[...document.querySelectorAll("[data-menu-link]")];
  const sections=["work","principles","design","about","contact"].map(id=>document.getElementById(id)).filter(Boolean);
  let frame=false;
  function onScroll(){
    if(frame)return;frame=true;
    requestAnimationFrame(()=>{header.classList.toggle("scrolled",(window.scrollY||0)>100);frame=false;});
  }
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window){
    const sectionObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          navLinks.forEach(link=>link.classList.toggle("active",link.dataset.nav===entry.target.id));
          menuLinks.forEach(link=>link.classList.toggle("active",link.dataset.menuLink===entry.target.id));
        }
      });
    },{rootMargin:"-43% 0px -50% 0px",threshold:0});
    sections.forEach(section=>sectionObserver.observe(section));
    const revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("revealed");revealObserver.unobserve(entry.target);}});
    },{threshold:.08,rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll("[data-reveal]").forEach((el,i)=>{el.style.setProperty("--reveal-delay",(i%2)*85+"ms");revealObserver.observe(el);});
  }else document.querySelectorAll("[data-reveal]").forEach(el=>el.classList.add("revealed"));

  const toggle=document.getElementById("menu-toggle");
  const sheet=document.getElementById("mobile-sheet");
  const close=document.getElementById("menu-close");
  function closeMenu(){sheet.classList.remove("open");sheet.setAttribute("aria-hidden","true");toggle.setAttribute("aria-expanded","false");document.body.classList.remove("menu-open");}
  function openMenu(){sheet.classList.add("open");sheet.setAttribute("aria-hidden","false");toggle.setAttribute("aria-expanded","true");document.body.classList.add("menu-open");close.focus();}
  toggle.addEventListener("click",()=>toggle.getAttribute("aria-expanded")==="true"?closeMenu():openMenu());
  close.addEventListener("click",closeMenu);
  sheet.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&sheet.classList.contains("open")){closeMenu();toggle.focus();}});

  const shapeStage=document.querySelector("[data-shape-stage]");
  const shapeControls=[...document.querySelectorAll("[data-shape-select]")];
  const shapeCurrent=document.getElementById("shape-current");
  if(shapeStage){
    shapeControls.forEach(button=>{
      button.addEventListener("click",()=>{
        shapeStage.dataset.shape=button.dataset.shapeSelect;
        if(shapeCurrent)shapeCurrent.textContent=button.textContent.replace(/^\s*\d+\s*/,"").trim();
        shapeControls.forEach(control=>control.setAttribute("aria-pressed",String(control===button)));
      });
    });
  }

  function updateClock(){
    const node=document.querySelector(".clock-digital");
    const hour=document.querySelector(".art-clock .hand.hour");
    const minute=document.querySelector(".art-clock .hand.minute");
    const second=document.querySelector(".art-clock .hand.second");
    if(!node)return;
    const now=new Date();
    node.textContent=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",hour12:false}).format(now);
    if(hour)hour.style.transform="rotate("+(now.getHours()%12*30+now.getMinutes()*.5)+"deg)";
    if(minute)minute.style.transform="rotate("+(now.getMinutes()*6)+"deg)";
    if(second)second.style.transform="rotate("+(now.getSeconds()*6)+"deg)";
  }
  updateClock();setInterval(updateClock,1000);
})();