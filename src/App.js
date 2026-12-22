import { useEffect, useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight, FiDownload, FiMapPin, FiMenu, FiX, FiPlus, FiMinus, FiActivity } from 'react-icons/fi';
import profile from './profile.json';
import { contactEndpoint } from './contact';

const { jobs, skills, dashboard } = profile;
const sections = ['About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];
const github = 'https://github.com/vinupaul';
const email = 'vpaul@rivier.edu';

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('About');
  useEffect(() => {
    function update() {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(bottom ? 'Contact' : sections.filter(name =>
        document.getElementById(name.toLowerCase()).getBoundingClientRect().top <= 150
      ).pop() || 'About');
    }
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, []);
  return <header onKeyDown={event => event.key === 'Escape' && setOpen(false)}>
    <div className="wrap bar">
      <a className="brand" href="#about" aria-label="Vinu Paul home" onClick={() => setOpen(false)}>VP<span>.</span></a>
      <nav className={open ? 'open' : ''}>{sections.map(name =>
        <a key={name} href={'#'+name.toLowerCase()} aria-current={active === name ? 'location' : undefined} onClick={() => setOpen(false)}>{name}</a>
      )}</nav>
      <a className="button resume" href="/resume/Vinu-Paul.pdf" download>Resume <FiDownload/></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
    </div>
  </header>;
}

function About() {
  return <section id="about" className="wrap hero">
    <div>
      <div className="label"><i/> Software Engineer</div>
      <h1>Vinu Paul<span>.</span></h1>
      <h2>Full Stack Development <span>·</span> Application Integration</h2>
      <p>I’m a Software Engineer at HyperBlox specializing in Linux systems, Docker deployments, and production reliability. With 5+ years of technical experience spanning full-stack development, API integration, and automation, I focus on building, deploying, and maintaining reliable software applications.</p>
      <div className="location"><FiMapPin/> New Hampshire </div>
      <div className="actions">
        <a className="button" href="#contact">Get in touch <FiArrowUpRight/></a>
        <a href={github} aria-label="GitHub"><FaGithub/></a>
        <a href="https://linkedin.com/in/vinupaul" aria-label="LinkedIn"><FaLinkedin/></a>
      </div>
    </div>
    <div className="portrait">
      <div className="dots"/>
      <img src="/images/mypicture.png" alt="Vinu Paul"/>
      <svg viewBox="0 0 90 90" aria-hidden="true">{Array.from({length:6}, (_,i) =>
        <path key={i} d="M45 3V87" transform={'rotate('+i*30+' 45 45)'} stroke="currentColor" strokeWidth="7"/>)}</svg>
    </div>
  </section>;
}

function Experience() {
  return <section id="experience"><div className="wrap">
    <h2>Experience<span>.</span></h2>
    {jobs.map(([role, company, dates, ...points], index) =>
      <details key={role} open={index === 0}>
        <summary><time>{dates}</time><strong>{role}</strong><em>{company}</em><FiPlus/><FiMinus/></summary>
        <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
      </details>
    )}
  </div></section>;
}

function Contact() {
  const [status, setStatus] = useState('');
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('Sending…');
    try {
      const response = await fetch(contactEndpoint, {method:'POST', body:new FormData(form)});
      if (!response.ok) throw new Error();
      form.reset();
      setStatus('Thanks for reaching out. Your message was sent.');
    } catch {
      setStatus('Unable to send. Please email me directly.');
    }
  }
  return <section id="contact"><div className="wrap split">
    <div><h2>Get in touch<span>.</span></h2><a href={'mailto:'+email}>{email} <FiArrowUpRight/></a>
      <p>New Hampshire<br/>U.S. permanent resident · No sponsorship required</p></div>
    <form onSubmit={submit}>
      <label>First name<input name="firstName" required/></label>
      <label>Last name<input name="lastName" required/></label>
      <label>Email<input type="email" name="email" required/></label>
      <label>Phone (optional)<input type="tel" name="phone"/></label>
      <label>Message<textarea name="message" rows="4" required/></label>
      <button className="button" disabled={status === 'Sending…'}>Send message <FiArrowUpRight/></button>
      <output>{status}</output>
    </form>
  </div></section>;
}

export default function App() {
  return <><Header/><main>
    <About/>
    <Experience/>
    <section id="projects"><div className="wrap">
      <h2>Projects<span>.</span></h2>
      <article><FiActivity/><h3>Server Monitoring Dashboard at Hyperblox</h3><p>{dashboard}</p></article>
      {[
        ['Climate Change Simulator','RivierProject','JavaScript, Chart.js'],
        // ['Property Management Site','mangals-property-site','MongoDB, Express, React, Node.js'],
        ['Portfolio Website','vinupaul.github.io','React, CSS']
      ].map(([title, repo, stack]) => <a className="project" key={repo} href={github+'/'+repo}><strong>{title}</strong><small>{stack}</small><FiArrowUpRight/></a>)}
    </div></section>
    <section id="skills"><div className="wrap"><h2>Skills<span>.</span></h2>
      <div className="grid">{Object.entries(skills).map(([title,list]) => <div key={title}><h3>{title}</h3><p>{list}</p></div>)}</div>
    </div></section>
    <section id="education"><div className="wrap split"><h2>Education<span>.</span></h2>
      <div><h3>Master of Science in Computer Science</h3><p>Rivier University · Nashua, NH · 2025<br/>Certificate of Academic Excellence</p></div>
    </div></section>
    <Contact/>
  </main></>;
}
