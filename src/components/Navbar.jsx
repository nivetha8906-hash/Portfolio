import { useEffect, useState } from 'react';
const ids = ['home','about','skills','projects','experience','education','contact'];
export default function Navbar() {
  const [active, setActive] = useState(''), [solid, setSolid] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 20);
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55%' });
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el); });
    addEventListener('scroll', scroll);
    return () => { io.disconnect(); removeEventListener('scroll', scroll); };
  }, []);
  return <nav className={solid || open ? 'solid' : ''}><a href="#home" className="logo">Nivetha M</a>
    <button aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
    <div className={open ? 'menu open' : 'menu'}>{ids.map(id => <a key={id} href={'#' + id} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{id[0].toUpperCase() + id.slice(1)}</a>)}</div></nav>;
}
