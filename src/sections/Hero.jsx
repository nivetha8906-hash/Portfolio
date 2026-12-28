import { motion } from 'framer-motion';
import { Button } from '../components/ui';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { links } from '../data';
const up = d => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: .6 } });
export default () => <header id="home" className="hero"><div className="orb" aria-hidden="true" />
  <motion.h1 {...up(0)}>NIVETHA M</motion.h1><motion.p className="role" {...up(.15)}>Full-Stack Developer</motion.p>
  <motion.p initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: .3, duration: .9 }}>Building modern, responsive and user-focused web applications using the MERN stack.</motion.p>
  <motion.div className="row" {...up(.45)}><Button href="#projects">View My Projects</Button>
    <Button href={links.resume} ghost download>Download Resume</Button><Button href="#contact" ghost>Contact Me</Button></motion.div>
  <div className="row"><a href={links.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a></div></header>;
