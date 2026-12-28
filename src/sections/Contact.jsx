import { FaEnvelope, FaPhone, FaLocationDot, FaLinkedin, FaGithub } from 'react-icons/fa6';
import { Section, Reveal, Button } from '../components/ui';
import { links } from '../data';
export default () => <Section id="contact" title="Contact me"><Reveal><address className="card">
  <h3>Nivetha M</h3>
  <p><FaEnvelope /> <a href={'mailto:' + links.email}>{links.email}</a></p>
  <p><FaPhone /> <a href={'tel:' + links.phone.replaceAll(' ', '')}>{links.phone}</a></p>
  <p><FaLocationDot /> {links.location}</p>
  <p><FaLinkedin /> <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a></p>
  <p><FaGithub /> <a href={links.github} target="_blank" rel="noreferrer">GitHub profile</a></p>
  <div className="row"><Button href={'mailto:' + links.email}>Email Me</Button></div></address></Reveal></Section>;
