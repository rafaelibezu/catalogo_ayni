import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { products } from './products';
import './style.css';

const phone = '51921893937';
const wa = text => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
const money = price => price === null ? 'Consultar precio' : `S/ ${price.toFixed(2)}`;
const categories = ['Todos', ...new Set(products.map(product => product.category))];

function ProductMedia({ product }) {
  const media = product.media || [{ type: 'image', src: product.image, alt: product.name }];
  const [active, setActive] = useState(0);
  const item = media[active];
  const move = direction => setActive(index => (index + direction + media.length) % media.length);

  return <div className="photo">
    {item.type === 'video' ? <video src={item.src} poster={item.poster || product.image} controls playsInline preload="none" className="product-video" aria-label={`Video demostrativo de ${product.name}`} /> : <img src={item.src} alt={item.alt || product.name} loading="lazy" />}
    <span className={`status ${product.status}`}>{product.status === 'agotado' ? 'Agotado' : product.status === 'disponible' ? 'Disponible' : 'Consultar stock'}</span>
    {media.length > 1 && <>
      <button className="slider-arrow prev" onClick={() => move(-1)} aria-label="Contenido anterior">‹</button>
      <button className="slider-arrow next" onClick={() => move(1)} aria-label="Contenido siguiente">›</button>
      <div className="slider-dots" aria-label="Galería del producto">{media.map((mediaItem, index) => <button key={`${mediaItem.src}-${index}`} className={index === active ? 'active' : ''} onClick={() => setActive(index)} aria-label={mediaItem.type === 'video' ? 'Ver video demostrativo' : `Ver imagen ${index + 1}`} aria-current={index === active ? 'true' : undefined}>{mediaItem.type === 'video' ? '▶' : ''}</button>)}</div>
    </>}
  </div>;
}

function App() {
  const [cat, setCat] = useState('Todos');
  const [q, setQ] = useState('');
  const [hide, setHide] = useState(false);
  const visible = products.filter(product => (cat === 'Todos' || product.category === cat) && (!hide || product.status !== 'agotado') && `${product.name} ${product.description}`.toLowerCase().includes(q.toLowerCase()));

  return <>
    <div className="top">✦ Delivery gratis en Iquitos · Pago contraentrega</div>
    <header><a className="brand" href="#" aria-label="AYNI Store, inicio"><img className="brand-logo" src="/logo/ayni_logo.jpeg" alt="AYNI Store" /></a><a className="contact" href={wa('Hola AYNI Store, quisiera consultar su catálogo.')} target="_blank" rel="noreferrer">WhatsApp ↗</a></header>
    <main>
      <section className="hero"><div className="hero-copy"><span className="eyebrow">✦ COLECCIÓN DE TEMPORADA</span><h1>Pequeños detalles.<br/><em>Grandes momentos.</em></h1><p>Descubre favoritos para tu hogar, regalos y accesorios. Compra local, recibe en casa.</p><a className="primary" href="#catalogo">Explorar catálogo ↓</a></div><img src="/products/proyector.webp" alt="Proyector con decoración navideña" /></section>
      <section className="benefits"><span>♧ <b>Delivery gratis</b><small>En Iquitos</small></span><span>✓ <b>Pago al recibir</b><small>Compra con confianza</small></span><span>⌖ <b>Compra local</b><small>Bermúdez 931</small></span></section>
      <section id="catalogo">
        <div className="section-head"><div><span className="eyebrow">ENCUENTRA TU FAVORITO</span><h2>Nuestro catálogo</h2></div><label className="search">⌕ <input placeholder="Buscar productos…" value={q} onChange={event => setQ(event.target.value)} /></label></div>
        <nav aria-label="Categorías">{categories.map(category => <button key={category} className={cat === category ? 'selected' : ''} onClick={() => setCat(category)}>{category}</button>)}</nav>
        <div className="results"><span>{visible.length} productos</span><label><input type="checkbox" checked={hide} onChange={event => setHide(event.target.checked)} /> Ocultar agotados</label></div>
        <div className="grid">{visible.map(product => <article key={product.id}><ProductMedia product={product} /><div className="info"><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p><strong>{money(product.price)}</strong><a className="buy" href={wa(product.status === 'agotado' ? `Hola, ¿me pueden avisar cuando vuelva ${product.name}?` : `Hola, me interesa ${product.name}${product.price === null ? '' : ` (${money(product.price)})`}. ¿Podemos coordinar mi pedido?`)} target="_blank" rel="noreferrer">{product.status === 'agotado' ? 'Consultar reposición' : 'Pedir por WhatsApp'} ↗</a></div></article>)}</div>
        {!visible.length && <p className="empty">No encontramos productos. Prueba otra búsqueda.</p>}
      </section>
    </main>
    <footer><b>AYNI STORE</b><p>Tu tienda local · Bermúdez 931, Iquitos, Perú</p><a href={wa('Hola, quisiera información de AYNI Store.')} target="_blank" rel="noreferrer">Contáctanos por WhatsApp</a><small>Imágenes referenciales. Confirma stock y precio antes de comprar.</small></footer>
    <a className="floating" aria-label="Contactar por WhatsApp" href={wa('Hola AYNI Store, quisiera información.')} target="_blank" rel="noreferrer">WhatsApp ↗</a>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
