import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ArrowLeft, MapPin, Instagram, Coffee, Menu as MenuIcon } from 'lucide-react';
import { cafes } from './data/cafes';

function Home() {
  return <main className="home-shell">
    <nav className="topbar"><a className="wordmark" href="/">NUVORA<span>®</span></a><span className="nav-note">DIGITAL MENU STUDIO</span><a className="nav-link" href="#collection">Explore <ArrowUpRight size={15}/></a></nav>
    <section className="hero">
      <p className="eyebrow">A NEW WAY TO EXPERIENCE MENUS</p>
      <h1>Every menu<br/><i>tells a story.</i></h1>
      <p className="hero-copy">We create distinctive digital menu experiences for places with their own point of view.</p>
      <a className="dark-button" href="#collection">Explore the collection <ArrowUpRight size={16}/></a>
      <div className="hero-stamp">CURATED<br/>DIGITAL<br/>EXPERIENCES</div>
    </section>
    <section className="collection" id="collection">
      <div className="section-head"><div><p className="eyebrow">THE COLLECTION</p><h2>Places to <i>discover.</i></h2></div><span>01 — 0{cafes.length}</span></div>
      <div className="cafe-grid">{cafes.map((cafe, i)=><a className="cafe-card" href={'/'+cafe.slug} key={cafe.slug}>
        <div className="card-image"><img src={cafe.cover} alt={cafe.name}/><span className="card-number">0{i+1}</span><span className="card-arrow"><ArrowUpRight/></span></div>
        <div className="card-meta"><div><h3>{cafe.name}</h3><p>{cafe.subtitle}</p></div><span>{cafe.location}</span></div>
      </a>)}</div>
    </section>
    <footer className="footer"><span>NUVORA®</span><span>Designed with intention. Served digitally.</span><span>© 2026</span></footer>
  </main>
}

function MenuPage({ cafe }) {
  const [active, setActive] = useState(cafe.categories[0]?.id);
  const selected = useMemo(()=>cafe.categories.find(c=>c.id===active),[cafe,active]);
  return <main className={`menu-page ${cafe.theme}`}>
    <nav className="menu-nav"><a href="/" className="back-link"><ArrowLeft size={16}/> NUVORA</a><span className="menu-nav-label">DIGITAL MENU</span><span className="open-mark">{cafe.mark}</span></nav>
    <header className="menu-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(0,0,0,.50),rgba(0,0,0,.08)),url(${cafe.cover})`}}>
      <div className="menu-hero-inner"><p className="eyebrow">{cafe.subtitle}</p><h1>{cafe.name}</h1><p>{cafe.description}</p><span className="location"><MapPin size={14}/>{cafe.location}</span></div>
    </header>
    <section className="menu-content">
      <div className="menu-intro"><p className="eyebrow">MADE FOR YOUR MOMENT</p><h2>Something<br/><i>to enjoy.</i></h2><p>Explore our menu, thoughtfully prepared and served fresh.</p></div>
      <div className="category-tabs">{cafe.categories.map(cat=><button key={cat.id} className={active===cat.id?'active':''} onClick={()=>setActive(cat.id)}>{cat.name}</button>)}</div>
      <div className="menu-section-title"><h2>{selected?.name}</h2><span>{selected?.items.length} ITEMS</span></div>
      <div className="product-grid">{selected?.items.map(item=><article className="product-card" key={item.name}><div className="product-image"><img src={item.image} alt={item.name}/></div><div className="product-info"><div><h3>{item.name}</h3><p>{item.description}</p></div><strong>{item.price} <small>OMR</small></strong></div></article>)}</div>
      <div className="menu-bottom"><span>{cafe.name}</span><span>Thank you for being here.</span><a href="/"><Instagram size={16}/> NUVORA</a></div>
    </section>
  </main>
}

export default function App() {
  const slug = window.location.pathname.split('/').filter(Boolean)[0];
  const cafe = cafes.find(c=>c.slug===slug);
  return cafe ? <MenuPage cafe={cafe}/> : <Home/>;
}