import Navbar from '../components/Navbar';
import Hero from '../sections/Hero';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';
import { Section, Reveal, Tags } from '../components/ui';
import { FaCode, FaDesktop, FaServer, FaDatabase, FaScrewdriverWrench, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa6';
import { skills, internships, education, certs, links } from '../data';
const icons = [FaCode, FaDesktop, FaServer, FaDatabase, FaScrewdriverWrench];
const List = ({ items }) => <div className="grid">{items.map(([h, s, d, t], i) => <Reveal key={h} delay={i * .08}><article className="card"><h3>{h}</h3><p>{s}</p><small>{d}</small>{t && <p>{t}</p>}</article></Reveal>)}</div>;
export default () => <><Navbar /><main><Hero />
  <Section id="about" title="About me"><Reveal><p>I am an MCA student and aspiring Full-Stack Developer with a foundation in frontend and backend development.</p>
    <p>I have practical project experience developing web applications using React.js, Node.js, Express.js and MongoDB. I am interested in building responsive applications, developing REST APIs, database integration and exploring AI-assisted software solutions.</p>
    <p>I am continuously improving my programming and problem-solving skills and looking for an opportunity to begin my career in the IT industry.</p></Reveal></Section>
  <Section id="skills" title="Technical skills"><div className="grid">{Object.entries(skills).map(([k, v], i) => <Reveal key={k} delay={i * .08}><article className="card skill"><h3>{(() => { const Icon = icons[i]; return <Icon aria-hidden="true" />; })()} {k}</h3><Tags items={v} /></article></Reveal>)}</div></Section>
  <Projects />
  <Section id="experience" title="Internship experience"><List items={internships} /></Section>
  <Section id="education" title="Education"><List items={education} /></Section>
  <Section id="certifications" title="Certifications"><List items={certs} /></Section>
  <Section id="achievement" title="Achievement"><List items={[['Certificate of Appreciation','Vellore District Welfare of Differently Abled Persons Department','June–July 2024','Recognized for volunteering in UDID portal updating activities as an undergraduate student.']]} /></Section>
  <Contact /></main>
  <footer><p>Nivetha M, Full-Stack Developer</p><div className="row"><a href={links.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a><a href={'mailto:' + links.email}><FaEnvelope /> {links.email}</a></div><p>© {new Date().getFullYear()} Nivetha M</p></footer></>;
