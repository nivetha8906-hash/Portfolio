import { motion } from 'framer-motion';
export const Reveal = ({ children, delay = 0, className }) => <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay }}>{children}</motion.div>;
export const Section = ({ id, title, children }) => <section id={id}><Reveal><h2>{title}</h2></Reveal>{children}</section>;
export const Button = ({ href, children, ghost, ...p }) => href ? <a className={ghost ? 'btn ghost' : 'btn'} href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })} {...p}>{children}</a> : <span className="btn off" aria-disabled="true">{children} (soon)</span>;
export const Tags = ({ items }) => <ul className="tags">{items.map((t, i) => <motion.li key={t} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .05 }}>{t}</motion.li>)}</ul>;
