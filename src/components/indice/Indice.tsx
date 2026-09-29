"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, media } from "@/animation/gsap";
import { useAirTime, type AirTime } from "@/hooks/useAirTime";
import { MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { contact, daypartAt, gallery, inOffice, intro, nav, services, team, watch } from "@/content/indice";
import s from "./Indice.module.css";

/** Lo que puede mostrar la imagen que sigue al cursor: un servicio. */
const previews = services.columns.flatMap((c) => c.items.map((it) => ({ id: it.n, src: it.preview })));

/**
 * DEMO 3 — Al aire.
 * La estructura del brief (Home · Indigo · Experiencias · Servicios · Contacto) con un
 * diferencial en la Home: lo que le está pasando a tu campaña ahora — a esta hora,
 * dónde está tu audiencia y en qué medios.
 */
export function Indice() {
  const [hover, setHover] = useState<string | null>(null);
  const [follow, setFollow] = useState(false);
  const [active, setActive] = useState<string>(nav[0].id);
  const [heroInView, setHeroInView] = useState(true);
  const followerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const time = useAirTime(contact.timeZone);

  // La pastilla de contacto aparece cuando la tarjeta deja de ocupar esa esquina.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setHeroInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(heroRef.current!);
    return () => io.disconnect();
  }, []);

  // Navegación dinámica: marca la sección que cruza el medio de la pantalla.
  useEffect(() => {
    const io = new IntersectionObserver(
      (items) => items.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    setFollow(matchMedia("(pointer: fine)").matches && matchMedia(media.motion).matches);
  }, []);

  useEffect(() => {
    if (!follow) return;
    const el = followerRef.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.7, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.7, ease: "power3.out" });
    let first = true;
    const move = (e: PointerEvent) => {
      if (first) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        first = false;
      }
      x(e.clientX);
      y(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [follow]);

  const office = time ? inOffice(time.weekday, time.minutes) : false;

  return (
    <div className={s.page}>
      <header className={s.nav}>
        <span className={s.dim}>
          Demo 3 — Al aire · <Link href="/">Demo 1</Link> · <Link href="/campana">Demo 2</Link>
        </span>
        <nav aria-label="Secciones">
          <ul className={s.menu}>
            {nav.map((c) => (
              <li key={c.id}>
                <a href={`#${c.id}`} aria-current={active === c.id ? "true" : undefined}>
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* ——— Home ——— */}
      <section id="home" ref={heroRef} className={s.hero}>
        <div className={s.intro}>
          <p className={s.kicker}>
            {intro.kicker} <span className={s.dim}>· {intro.city} · {intro.years}</span>
          </p>
          <h1 className={s.brand}>
            <span className={`display ${s.wordmark}`}>Indigo</span>
            <span className={`serif ${s.headline}`}>{intro.headline}</span>
          </h1>
          <p className={`display ${s.pillars}`}>
            {intro.pillars.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </p>
          <p className={s.caption}>{intro.statement}</p>
        </div>
        <OnAir time={time} />
      </section>

      {/* ——— Indigo ——— */}
      <section id="indigo" className={s.section} aria-labelledby="indigo-title">
        <p className={s.label}>Indigo</p>
        <h2 id="indigo-title" className={`display ${s.bigTitle}`}>
          {team.title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <div className={s.teamGrid}>
          <div className={s.teamCopy}>
            <p className={`serif ${s.philosophy}`}>{team.philosophy}</p>
            <p>{team.noFormula}</p>
            <ul className={`display ${s.verbs}`}>
              {team.verbs.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
            {team.closing.map((c) => (
              <p key={c} className={s.dim}>
                {c}
              </p>
            ))}
          </div>
          <ul className={s.members}>
            {team.members.map((m) => (
              <li key={m.name}>
                <img src={m.src} alt={m.name} loading="lazy" />
                <span>{m.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ——— Experiencias: sólo fotos ——— */}
      <section id="experiencias" className={s.section} aria-labelledby="experiencias-title">
        <p className={s.label}>Experiencias</p>
        <h2 id="experiencias-title" className={`serif ${s.galleryTitle}`}>
          {gallery.title}
        </h2>
        <ul className={s.grid}>
          {gallery.frames.map((f) => (
            <li key={f.src} data-size={f.size}>
              <img src={f.src} alt={f.alt} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      {/* ——— Servicios: las dos columnas del brief ——— */}
      <section id="servicios" className={s.section} aria-labelledby="servicios-title">
        <p className={s.label}>Servicios</p>
        <h2 id="servicios-title" className={s.servicesTitle}>
          <span className="display">
            {services.lead} <s>{services.struck}</s>
          </span>{" "}
          <span className="serif">{services.answer}</span>
        </h2>
        <div className={s.columns}>
          {services.columns.map((col, c) => (
            <div key={col.id} className={s.column}>
              <header className={s.colHead}>
                <p className={s.colLabel}>
                  Columna {c + 1} · {col.label}
                </p>
                <h3 className={`display ${s.colTitle}`}>{col.title}</h3>
              </header>
              {col.items.map((item) => (
                <article
                  key={item.n}
                  className={s.service}
                  onPointerEnter={() => setHover(item.n)}
                  onPointerLeave={() => setHover((h) => (h === item.n ? null : h))}
                >
                  <p className={`display ${s.serviceWord}`}>
                    <span className={s.num}>{item.n}</span> {item.word}
                    {item.ongoing && <span className={`${s.dot} ${s.pulse}`} aria-label="Siempre en curso" />}
                  </p>
                  <h4 className={`serif ${s.serviceTitle}`}>{item.title}</h4>
                  {item.body.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </article>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ——— Contacto ——— */}
      <footer id="contacto" className={s.contact}>
        <p className={s.label}>Contacto</p>
        <p className={`serif ${s.question}`}>{contact.question}</p>
        <div className={s.channels}>
          <a href={contact.whatsapp.href} target="_blank" rel="noreferrer" data-cursor="Escribir">
            <WhatsAppIcon className={s.icon} />
            <span className="display">{contact.whatsapp.label}</span>
            <span className={s.dim}>{contact.whatsapp.display}</span>
          </a>
          <a href={contact.mail.href} data-cursor="Escribir">
            <MailIcon className={s.icon} />
            <span className="display">{contact.mail.label}</span>
            <span className={s.dim}>{contact.mail.display}</span>
          </a>
        </div>
        <p className={s.dim}>
          {contact.city} · Demo 3 — Al aire · <Link href="/">Demo 1</Link> · <Link href="/campana">Demo 2</Link>
        </p>
      </footer>

      <nav
        className={s.dock}
        aria-label="Contacto rápido"
        data-on={office ? "" : undefined}
        data-hidden={heroInView ? "" : undefined}
      >
        {time && <span className={s.dockNote}>{office ? contact.reply.now : contact.reply.later}</span>}
        <a href={contact.whatsapp.href} target="_blank" rel="noreferrer" className={s.dockLink}>
          <WhatsAppIcon className={s.dockIcon} />
          {contact.whatsapp.label}
        </a>
        <span aria-hidden>·</span>
        <a href={contact.mail.href}>{contact.mail.label}</a>
      </nav>

      {follow && (
        <div ref={followerRef} className={s.follower} data-on={hover ? "" : undefined} aria-hidden>
          {previews.map((p) => (
            <img key={p.id} src={p.src} alt="" data-active={hover === p.id ? "" : undefined} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * "Tu campaña, ahora": la franja horaria real de Buenos Aires decide qué medios
 * están trabajando. Siempre hay algo al aire — de noche también.
 */
function OnAir({ time }: { time: AirTime | null }) {
  const part = time ? daypartAt(time.minutes) : null;
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [motion, setMotion] = useState(false);
  const count = part?.media.length ?? 0;

  useEffect(() => setMotion(matchMedia(media.motion).matches), []);
  useEffect(() => setShown(0), [part?.label]);
  useEffect(() => {
    if (!motion || !playing || count < 2) return;
    const id = window.setInterval(() => setShown((n) => (n + 1) % count), 3000);
    return () => window.clearInterval(id);
  }, [motion, playing, count]);

  return (
    <aside className={s.card} aria-label="Tu campaña, ahora">
      <div className={s.cardHead}>
        <span>
          <span className={`${s.dot} ${s.pulse}`} aria-hidden /> Tu campaña, ahora
        </span>
        <span className={s.digits}>{part ? `${part.label} · ${time!.label}` : " "}</span>
      </div>
      <div className={s.monitor}>
        {part?.media.map((m, k) => (
          <img key={m.label} src={m.src} alt="" data-active={k === shown ? "" : undefined} />
        ))}
        {motion && count > 1 && (
          <button
            type="button"
            className={s.pause}
            aria-pressed={!playing}
            onClick={() => setPlaying((p) => !p)}
            data-cursor={playing ? "Pausar" : "Seguir"}
          >
            {playing ? "Pausar" : "Seguir"}
          </button>
        )}
      </div>
      <p className={s.audience}>{part?.audience ?? " "}</p>
      <ul className={s.media} aria-label="Medios al aire">
        {part?.media.map((m, k) => (
          <li key={m.label} data-active={k === shown ? "" : undefined}>
            {m.label}
          </li>
        ))}
      </ul>
      <p className={s.watch}>{watch}</p>
    </aside>
  );
}
