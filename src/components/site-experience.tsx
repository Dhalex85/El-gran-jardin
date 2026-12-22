"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, X, Trees, Warehouse, Music, ParkingCircle, CookingPot, DoorOpen, Lightbulb, MapPin, Plus } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import { formatQuoteMessage, type QuoteDetails } from "@/lib/quote";
import { Brand, WhatsAppIcon, SocialIcon } from "./brand";

const nav = [
  ["Inicio", "inicio"], ["El espacio", "espacio"], ["Eventos", "eventos"],
  ["Galería", "galeria"], ["Paquetes", "paquetes"], ["Contacto", "contacto"]
];
const facilitiesIcons = [Trees, Warehouse, Music, ParkingCircle, CookingPot, DoorOpen, Lightbulb];
const wrap = (n: number, length: number) => (n + length) % length;

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("inicio");
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      setScrolled(window.scrollY > 36);
      const current = nav.filter(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 140).at(-1);
      setActive(current?.[1] || "inicio");
      frame = 0;
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update(); window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) window.cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => { if (e.key === "Escape" && menu) { setMenu(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menu]);
  return <header className={`site-header ${scrolled || menu ? "solid" : ""}`}>
    <div className="header-inner">
      <a href="#inicio" aria-label={`${site.name}, inicio`} onClick={() => setMenu(false)}><Brand /></a>
      <nav className="desktop-nav" aria-label="Navegación principal">
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#cotizar">Solicitar cotización <ArrowUpRight size={16}/></a>
      <button ref={toggle} className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu} aria-controls="mobile-nav">{menu ? <X/> : <Menu/>}</button>
    </div>
    {menu && <nav id="mobile-nav" className="mobile-nav" aria-label="Navegación móvil">
      {[...nav, ["Solicitar cotización", "cotizar"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}<ArrowUpRight size={16}/></a>)}
    </nav>}
  </header>;
}

function Hero() {
  const [slide, setSlide] = useState(0);
  const { props: desktop } = getImageProps({ src: site.hero[slide].src, alt: site.hero[slide].alt, fill: true, sizes: "100vw", loading: "eager" });
  const { props: mobile } = getImageProps({ src: site.heroMobile, alt: site.hero[0].alt, fill: true, sizes: "100vw" });
  return <section className="hero" id="inicio" aria-label="Portada de Gran Jardín">
    <div className={`hero-photo ${slide ? "switching" : ""}`} key={site.hero[slide].src}>
      <picture>
        {slide === 0 && <source media="(max-width: 850px)" srcSet={mobile.srcSet} sizes="100vw"/>}
        {/* Next image properties provide responsive, optimized image URLs. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...desktop} className="cover" fetchPriority={slide === 0 ? "high" : "auto"}/>
      </picture>
    </div>
    <div className="hero-shade"/>
    <div className="hero-content">
      <div className="hero-kicker"><span/> {site.heroKicker}</div>
      <h1>{site.heroTitle[0]}<br/><em>{site.heroTitle[1]}</em></h1>
      <p>{site.heroDescription}</p>
      <div className="hero-actions">
        <a className="button gold" href="#cotizar">Solicitar cotización <ArrowUpRight size={18}/></a>
        <a className="hero-text-link" href="#espacio">Descubrir el espacio <ArrowRight size={17}/></a>
      </div>
    </div>
    <div className="hero-bottom">
      <a href="#espacio" className="scroll-cue"><span className="scroll-icon"><ArrowDown size={15}/></span> Desliza para descubrir</a>
      <div className="slide-controls">
        <span className="slide-caption" aria-live="polite">{site.hero[slide].caption}</span>
        <span className="slide-count">{String(slide + 1).padStart(2, "0")} <i/> {String(site.hero.length).padStart(2, "0")}</span>
        <button onClick={() => setSlide(wrap(slide - 1, site.hero.length))} aria-label="Fotografía anterior"><ChevronLeft size={19}/></button>
        <button onClick={() => setSlide(wrap(slide + 1, site.hero.length))} aria-label="Fotografía siguiente"><ChevronRight size={19}/></button>
      </div>
    </div>
  </section>;
}

function SectionHeading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><p className="eyebrow"><span/>{label}</p><h2>{title}</h2>{children}</div>;
}

function Intro() {
  return <section className="intro section-wrap" id="espacio">
    <div className="intro-copy">
      <SectionHeading label="El espacio" title="Un escenario para celebrar la vida."/>
      {site.introduction.map(text => <p key={text}>{text}</p>)}
      <a href="#instalaciones" className="text-link">Explora las instalaciones <ArrowRight size={17}/></a>
    </div>
    <figure className="intro-figure"><div className="intro-image"><Image src={site.intro.src} alt={site.intro.alt} fill sizes="(max-width: 800px) 100vw, 55vw" className="cover"/></div>
      <figcaption className="image-caption">{site.intro.caption}</figcaption></figure>
  </section>;
}

function Events({ select }: { select: (event: string) => void }) {
  return <section className="events section-pad" id="eventos"><div className="section-wrap">
    <SectionHeading label="Celebraciones" title="Cada ocasión tiene su encanto."/>
    <div className="event-grid">
      {site.events.map(event => <article className="event-item" key={event.title}>
        <div className="event-image"><Image src={event.image} alt={event.title} fill sizes="(max-width: 600px) 90vw, (max-width: 950px) 45vw, 30vw" className="cover"/></div>
        <h3>{event.title}</h3><p>{event.description}</p>
        <a className="event-link" href="#cotizar" onClick={() => select(event.title)}>Cotizar evento <ArrowUpRight size={15}/></a>
      </article>)}
    </div>
  </div></section>;
}

function Modal({ open, onClose, children, label, onArrow }: { open: boolean; onClose: () => void; children: ReactNode; label: string; onArrow?: (delta: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) dialog?.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} className="modal" aria-label={label} onCancel={onClose}
    onKeyDown={e => { if (e.key === "ArrowLeft") { e.preventDefault(); onArrow?.(-1); } if (e.key === "ArrowRight") { e.preventDefault(); onArrow?.(1); } }}
    onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <button className="modal-close" onClick={onClose} aria-label="Cerrar"><X size={22}/></button>{children}
  </dialog>;
}

function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const move = (delta: number) => setIndex(i => i === null ? null : wrap(i + delta, site.gallery.length));
  return <section className="gallery section-pad" id="galeria"><div className="section-wrap">
    <div className="gallery-heading"><SectionHeading label="Galería" title="Una mirada a Gran Jardín."/>
      <p>Del primer montaje a la última luz. Descubre los detalles de cada celebración.</p></div>
    <div className="gallery-grid">
      {site.gallery.map((photo, i) => <button className="gallery-tile" key={photo.src} onClick={() => setIndex(i)} aria-label={`Ampliar: ${photo.alt}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 650px) 50vw, 40vw" className="cover"/><span className="gallery-caption">{photo.caption}<ArrowUpRight size={18}/></span>
      </button>)}
    </div>
    <Modal open={index !== null} onClose={() => setIndex(null)} label="Fotografía ampliada" onArrow={move}>
      {index !== null && <div className="lightbox">
        <div className="lightbox-image" key={site.gallery[index].src}><Image src={site.gallery[index].src} alt={site.gallery[index].alt} fill sizes="90vw" className="contain"/></div>
        <div className="lightbox-bar"><button onClick={() => move(-1)} aria-label="Anterior"><ArrowLeft/></button><p>{site.gallery[index].caption} · {index + 1}/{site.gallery.length}</p><button onClick={() => move(1)} aria-label="Siguiente"><ArrowRight/></button></div>
      </div>}
    </Modal>
    <a className="text-link gallery-cta" href="#cotizar">Consultar disponibilidad <ArrowUpRight size={17}/></a>
  </div></section>;
}

function Facilities() {
  return <section className="facilities section-pad" id="instalaciones"><div className="section-wrap facilities-layout">
    <div><SectionHeading label="Instalaciones" title="Todo para recibir a tus invitados."/>
      <div className="capacity"><strong>{site.capacity}</strong><span>invitados<br/>como máximo</span></div>
    </div>
    <div><div className="facility-list">{site.facilities.map((f, i) => { const Icon = facilitiesIcons[i] || Check; return <div key={f}><Icon size={22} strokeWidth={1.5}/>{f}</div>; })}</div>
      <div className="service-note"><h3>Atención personalizada</h3><p>Te acompañamos en la elección del espacio, el montaje y los detalles de tu celebración.</p></div>
    </div>
  </div></section>;
}

function Packages({ select }: { select: (name: string) => void }) {
  return <section className="packages section-pad" id="paquetes"><div className="section-wrap">
    <SectionHeading label="Paquetes" title="Una propuesta para cada celebración."><p>Elige un punto de partida y solicita una cotización personalizada.</p></SectionHeading>
    <div className="package-list">{site.packages.map((pack, i) => <article key={pack.name} className={`package ${i === 2 ? "premium" : ""}`}>
      <div><h3>{pack.name}</h3><p>{pack.description}</p></div>
      <ul>{pack.features.map(f => <li key={f}><Check size={16}/>{f}</li>)}</ul>
      <a href="#cotizar" className="button package-button" onClick={() => select(pack.name)}>Cotizar paquete <ArrowUpRight size={16}/></a>
    </article>)}</div>
  </div></section>;
}

type Quote = Omit<QuoteDetails, "event" | "package">;
type QuoteField = keyof Quote | "event" | "package";
const initialQuote: Quote = { name: "", phone: "", date: "", guests: "", comments: "" };

function QuoteForm({ selected, onSelect, event, onEvent }: { selected: string; onSelect: (value: string) => void; event: string; onEvent: (value: string) => void }) {
  const [form, setForm] = useState<Quote>(initialQuote);
  const [errors, setErrors] = useState<Partial<Record<QuoteField, string>>>({});
  const [ready, setReady] = useState("");
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  function update(key: keyof Quote, value: string) {
    setForm(f => ({ ...f, [key]: value })); setErrors(e => ({ ...e, [key]: undefined })); setReady("");
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Partial<Record<QuoteField, string>> = {};
    if (!form.name.trim()) next.name = "Escribe tu nombre.";
    if (!/^\d{10,15}$/.test(form.phone.replace(/\D/g, ""))) next.phone = "Escribe un teléfono de 10 a 15 dígitos.";
    if (!event) next.event = "Selecciona un tipo de evento.";
    if (form.date && form.date < minDate) next.date = "Selecciona una fecha de hoy en adelante.";
    if (!/^\d+$/.test(form.guests) || Number(form.guests) < 1 || Number(form.guests) > site.capacity) next.guests = `Indica entre 1 y ${site.capacity} invitados.`;
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`field-${Object.keys(next)[0]}`)?.focus(); return;
    }
    const message = formatQuoteMessage(site.name, { ...form, event, package: selected });
    const link = whatsappLink(message);
    setReady(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }
  function field(key: QuoteField, label: string, control: ReactNode) {
    return <div className="field"><label htmlFor={`field-${key}`}>{label}</label>{control}
      {errors[key] && <small className="field-error" id={`error-${key}`}>{errors[key]}</small>}</div>;
  }
  const props = (key: QuoteField) => ({ id: `field-${key}`, required: !["comments", "date", "package"].includes(key), "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `error-${key}` : undefined });
  return <section className="quote section-pad" id="cotizar"><div className="section-wrap quote-layout">
    <div><SectionHeading label="Cotización" title="Empecemos a planear tu evento."/><p>Comparte algunos detalles y prepara tu solicitud por WhatsApp. Puedes definir la fecha y el paquete más adelante.</p></div>
    <form onSubmit={submit} noValidate className="quote-form">
      {field("name", "Nombre del cliente", <input {...props("name")} autoComplete="name" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Tu nombre"/>)}
      {field("phone", "Número de teléfono", <input {...props("phone")} type="tel" autoComplete="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="Tu teléfono"/>)}
      {field("event", "Tipo de evento", <select {...props("event")} value={event} onChange={e => { onEvent(e.target.value); setErrors(x => ({ ...x, event: undefined })); setReady(""); }}><option value="">Selecciona una opción</option>{site.events.map(x => <option key={x.title}>{x.title}</option>)}</select>)}
      {field("date", "Fecha tentativa (opcional)", <input {...props("date")} type="date" min={minDate} value={form.date} onChange={e => update("date", e.target.value)}/>)}
      {field("guests", "Número de invitados", <input {...props("guests")} type="number" min="1" max={site.capacity} value={form.guests} onChange={e => update("guests", e.target.value)} placeholder="Aproximado"/>)}
      {field("package", "Paquete de interés", <select {...props("package")} value={selected || "Por definir"} onChange={e => { onSelect(e.target.value); setReady(""); }}><option>Por definir</option>{site.packages.map(x => <option key={x.name}>{x.name}</option>)}</select>)}
      <div className="full">{field("comments", "Comentarios adicionales (opcional)", <textarea {...props("comments")} rows={3} value={form.comments} onChange={e => update("comments", e.target.value)} placeholder="Cuéntanos qué tienes en mente"/>)}</div>
      <div className="full"><button className="button gold" type="submit"><WhatsAppIcon/> Enviar por WhatsApp</button>
        {!site.whatsapp && <p className="form-note">Demostración: WhatsApp abrirá el selector de contacto.</p>}
        {ready && <p className="form-note" role="status">Tu mensaje está listo. <a href={ready} target="_blank" rel="noreferrer">Abrir WhatsApp de nuevo</a></p>}
      </div>
    </form>
  </div></section>;
}

function FAQ() {
  return <section className="faq section-pad"><div className="section-wrap faq-layout">
    <SectionHeading label="Antes de celebrar" title="Preguntas frecuentes."/>
    <div className="faq-list">{site.faq.map(item => <details key={item.question}>
      <summary>{item.question}<Plus size={20}/></summary><p>{item.answer}</p>
    </details>)}</div>
  </div></section>;
}

function Location() {
  const query = encodeURIComponent(site.mapQuery);
  return <section className="location section-pad" id="contacto"><div className="section-wrap location-layout">
    <div><SectionHeading label="Contacto" title="Encuéntranos."/><p className="address"><MapPin size={20}/>{site.address}</p>
      <p>{site.locationNote}</p>
      {site.phone && <a className="text-link" href={`tel:${site.phone}`}>{site.phone}</a>}
      <a className="text-link" href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noreferrer">Obtener indicaciones <ArrowUpRight size={17}/></a>
    </div>
    <iframe title="Mapa de ubicación" loading="lazy" src={site.mapEmbedUrl || `https://maps.google.com/maps?q=${query}&t=&z=13&ie=UTF8&iwloc=&output=embed`}/>
  </div></section>;
}

function Footer() {
  const [privacy, setPrivacy] = useState(false);
  return <footer className="footer"><div className="section-wrap">
    <div className="footer-main"><a href="#inicio"><Brand/></a><nav aria-label="Navegación del pie">{nav.map(([label,id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="socials">
        <a href={whatsappLink(`Hola, quisiera información sobre ${site.name}.`)} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsAppIcon/></a>
        {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon name="instagram"/></a>}
        {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><SocialIcon name="facebook"/></a>}
      </div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>{site.address}{site.phone && <> · <a href={`tel:${site.phone}`}>{site.phone}</a></>}</span><button onClick={() => setPrivacy(true)}>Aviso de privacidad</button></div>
    <Modal open={privacy} onClose={() => setPrivacy(false)} label="Aviso de privacidad"><div className="privacy-content"><h2>Aviso de privacidad</h2><p>Esta demostración prepara los datos que ingresas para enviarlos a WhatsApp cuando eliges compartirlos. El sitio no almacena la solicitud en un servidor.</p><p>WhatsApp y Google Maps tienen sus propias políticas de privacidad. Antes de publicar el sitio, el establecimiento deberá incorporar su aviso de privacidad y sus datos de contacto.</p></div></Modal>
  </div></footer>;
}

export function SiteExperience() {
  const [selected, setSelected] = useState("");
  const [event, setEvent] = useState("");
  const [formVisible, setFormVisible] = useState(false);
  useEffect(() => {
    const form = document.querySelector(".quote-form");
    if (!form || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".section-heading, .intro-image").forEach(element => {
      if (element.getBoundingClientRect().top > window.innerHeight) {
        element.classList.add("reveal-pending");
        observer.observe(element);
      }
    });
    return () => { observer.disconnect(); document.querySelectorAll(".reveal-pending").forEach(el => el.classList.remove("reveal-pending")); };
  }, []);
  return <><a className="skip-link" href="#espacio">Saltar al contenido</a><Header/><main>
    <Hero/><Intro/><Events select={setEvent}/><Gallery/><Facilities/><Packages select={setSelected}/><QuoteForm selected={selected} onSelect={setSelected} event={event} onEvent={setEvent}/><FAQ/><Location/>
  </main><Footer/>
    {!formVisible && <a className="floating-wa" href={whatsappLink(`Hola, quisiera información sobre ${site.name}.`)} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp"><WhatsAppIcon size={25}/></a>}
  </>;
}
