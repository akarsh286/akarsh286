import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import Geometry from './Geometry';
import {projects,ProjectArt} from './projects';
import {Icon} from './Icons';
const email='akarshshukla.018@gmail.com';
const profiles={GitHub:'https://github.com/akarsh286',LinkedIn:'https://www.linkedin.com/in/akarsh-shukla-22654b372/',LeetCode:'https://leetcode.com/u/Akarshshukla/'};
const resume='./assets/Akarsh_Shukla_Resume.pdf';
function External({children,...props}){return <a target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;}
function Header(){
  const [menu,setMenu]=useState(false);
  const menuButton=useRef(null);
  useEffect(()=>{
    function dismiss(e){if(e.key==='Escape'&&menu){setMenu(false);menuButton.current?.focus();}}
    window.addEventListener('keydown',dismiss);return()=>window.removeEventListener('keydown',dismiss);
  },[menu]);
  return <header className="site-header"><div className="wrap header-row">
    <a href="#home" className="brand" onClick={()=>setMenu(false)} aria-label="Akarsh Shukla, home"><span className="monogram">a.</span><span>Akarsh Shukla</span></a>
    <nav id="main-nav" aria-label="Main navigation" className={menu?'nav-links open':'nav-links'}>{[['Work','work'],['Test lab','lab'],['Experience','experience'],['About','about']].map(([label,id])=><a href={'#'+id} key={id} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
    <a className="header-contact" href="#contact" onClick={()=>setMenu(false)}><Icon name="mail" size={16}/> Get in touch</a>
    <button ref={menuButton} className="menu-button" aria-expanded={menu} aria-controls="main-nav" aria-label={menu?'Close navigation':'Open navigation'} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
  </div></header>;
}
function Hero(){return <section id="home" className="wrap hero" aria-labelledby="intro-title">
  <div className="hero-copy"><div className="role"><span/>Software engineer</div><h1 id="intro-title">Akarsh<br/>Shukla<span className="stop">.</span></h1>
  <p className="intro">I build collaborative web apps with FastAPI and React. At Landis+Gyr, I test the software behind smart meters.</p>
  <div className="hero-actions"><a className="button primary" href="#work"><Icon name="grid" size={16}/>Explore my work</a><a className="button secondary" href={resume} download="Akarsh_Shukla_Resume.pdf"><Icon name="download" size={17}/>Résumé</a></div>
  <p className="place"><Icon name="location" size={15}/>Greater Noida, India · B.Tech CSE, class of 2027</p></div><Geometry/>
</section>;}
function ProjectDialog({project,onClose}){
  const ref=useRef(null);
  useEffect(()=>{const d=ref.current,previous=document.activeElement;d.showModal();document.body.classList.add('dialog-open');return()=>{document.body.classList.remove('dialog-open');d.close();previous?.focus();};},[]);
  return <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();onClose();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();}}}>
    <div className="dialog-top"><span className="meta">{project.category}</span><button autoFocus className="icon-button" aria-label="Close project details" onClick={onClose}><Icon name="close"/></button></div>
    <h2 id="dialog-title">{project.name}</h2><p className="dialog-intro">{project.context}</p><h3>What I built</h3><ul>{project.decisions.map(x=><li key={x}>{x}</li>)}</ul><h3>Outcome</h3><p>{project.outcome}</p><div className="dialog-actions">{project.live&&<External className="button primary" href={project.live}>Live demo</External>}<External className={project.live?"button secondary":"button primary"} href={project.code}><Icon name="github" size={17}/>Source code</External></div>
  </dialog>;
}
function Work(){
  const [project,setProject]=useState(null);
  return <section id="work" className="work section"><div className="wrap">
    <div className="section-head"><div><h2>Selected work<span className="stop">.</span></h2></div><External className="text-link" href={profiles.GitHub}><Icon name="github" size={17}/>View GitHub</External></div>
    <div className="project-grid">{projects.map(p=><article className="project-card" key={p.id}>
      <button className="project-cover" onClick={()=>setProject(p)} aria-label={'Explore '+p.name}><ProjectArt id={p.id}/></button>
      <div className="project-body"><p className="meta">{p.category}</p><h3><button onClick={()=>setProject(p)}>{p.name}</button></h3><p className="project-summary">{p.summary}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><button className="text-link" onClick={()=>setProject(p)}>Project details <Icon name="plus" size={14}/></button><External href={p.live||p.code}>{p.live?"Live demo":"Source code"}</External></div></div>
    </article>)}</div></div>{project&&<ProjectDialog onClose={()=>setProject(null)} project={project}/>}</section>;
}
function Lab(){
  const [reading,setReading]=useState('40');
  const [minimum,setMinimum]=useState('30');
  const [result,setResult]=useState(null);
  function run(e){
    e.preventDefault();
    const current=Number(reading), prior=Number(minimum);
    const valid=reading.trim()!=='' && minimum.trim()!=='' && [current,prior].every(n=>Number.isFinite(n)&&n>=0);
    setResult(!valid?'Rejected · Both readings must be non-negative numbers.':current<prior?'Flagged · The cumulative reading fell. Investigate a reset or replacement before billing.':current===prior?'Review · No change in usage. Check the reporting interval before treating this as a fault.':'Passed · Consumption increased by '+Number((current-prior).toFixed(3))+' kWh.');
  }
  return <section id="lab" className="lab section"><div className="wrap split"><div className="section-intro"><p className="meta">Interactive QA sample</p><h2>Test a meter reading<span className="stop">.</span></h2><p>A small browser demo inspired by smart-meter testing. Try a rising, unchanged, or falling cumulative reading.</p></div><form onSubmit={run} className="lab-panel"><h3>Reading validation</h3><div className="lab-inputs">{[['Previous reading',minimum,setMinimum],['Current reading',reading,setReading]].map(([label,value,set])=><label key={label}>{label} (kWh)<input type="text" inputMode="decimal" value={value} onChange={e=>{set(e.target.value);setResult(null);}}/></label>)}</div><button className="button primary" type="submit">Run check →</button><p role="status">{result||'Awaiting check'}</p></form></div></section>;
}
function Experience(){return <section id="experience" className="experience section"><div className="wrap split"><div className="section-intro"><h2>Experience<span className="stop">.</span></h2></div><article className="job"><div className="job-meta"><span>Jun 2026 – Present</span><span>Noida, India</span></div><h3>Landis+Gyr</h3><p className="job-role">Software Engineering Intern</p><p>I build Python automation for smart-meter software and investigate failures in system integration tests.</p><ul className="impact"><li><strong>169 test cases</strong><span>Analyzed a regression suite and ran independent tests in parallel with Pabot.</span></li><li><strong>33,000+ records</strong><span>Indexed Robot Framework records for a local prototype that drafts tests from user stories.</span></li></ul></article></div></section>;}
function About(){return <section id="about" className="section about"><div className="wrap split"><div className="section-intro"><h2>About me<span className="stop">.</span></h2></div><div className="about-body"><p className="about-lead">I like figuring out why an edit arrives late, why a test fails only in parallel, or why a preview breaks on an unexpected input.</p><p>I’m a final-year computer science student at Lloyd Institute of Engineering and Technology, graduating in 2027. My work spans backend development, web interfaces, and test automation.</p>
    <dl className="skills"><div><dt>Backend</dt><dd>Python, Java, FastAPI, SQL, WebSockets</dd></div><div><dt>Frontend</dt><dd>React, Next.js, JavaScript, TypeScript</dd></div><div><dt>Automation</dt><dd>Playwright, Robot Framework, Pabot, Docker</dd></div></dl>
    <p className="about-note"><External href={profiles.LeetCode}>400+ LeetCode problems</External><span aria-hidden="true">/</span>GenIgnite Hackathon finalist</p></div></div></section>}
function Contact(){const [status,setStatus]=useState('');const timer=useRef(0);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  async function copy(){try{await navigator.clipboard.writeText(email);setStatus('Email copied');}catch{setStatus('Select the email address to copy it.');}clearTimeout(timer.current);timer.current=setTimeout(()=>setStatus(''),3000);}
  return <footer id="contact"><div className="wrap"><div className="contact-top"><h2>Get in touch<span className="stop">.</span></h2><p>I’m open to backend and full-stack software engineering roles.</p><div className="mail-row"><a href={'mailto:'+email}>{email}</a><button className="copy" aria-label="Copy email address" title="Copy email address" onClick={copy}><Icon name={status==='Email copied'?'check':'copy'} size={18}/></button></div><span className="copy-status" role="status">{status}</span></div><div className="footer-bottom"><span>Akarsh Shukla</span><nav aria-label="Social profiles">{Object.entries(profiles).map(([title,url])=><External key={title} href={url}>{title}</External>)}</nav></div></div></footer>;
}
function App(){return <><a className="skip" href="#work">Skip to projects</a><Header/><main><Hero/><Work/><Lab/><Experience/><About/></main><Contact/></>;}
createRoot(document.getElementById('root')).render(<App/>);
