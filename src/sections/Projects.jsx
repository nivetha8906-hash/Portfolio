import { Section, Reveal, Button, Tags } from '../components/ui';
import { projects } from '../data';
export default () => <Section id="projects" title="Featured projects"><div className="grid">{projects.map((p, i) =>
  <Reveal key={p.title} delay={i * .12} className={p.featured ? 'wide' : ''}><article className="card project">
    <div className="shots">{p.images.length ? p.images.map(([src, alt]) => <div className="shot" key={src}><img src={src} alt={alt} loading="lazy" /></div>) : <div className="shot empty">Screenshot coming soon</div>}</div>
    <div><small>{p.type}{p.status && <b>{p.status}</b>}</small><h3>{p.title}</h3><p>{p.text}</p><Tags items={p.tags} />
    <h4>{p.status ? 'Planned features' : 'Key features'}</h4><ul className="features">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
    <div className="row"><Button href={p.live}>Live Demo</Button><Button href={p.code} ghost>GitHub</Button></div></div></article></Reveal>)}</div></Section>;
