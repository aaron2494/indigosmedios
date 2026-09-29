"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, media } from "@/animation/gsap";
import { useAirTime, type AirTime } from "@/hooks/useAirTime";
import { contact, daypartAt, entries, inOffice, intro, services, watch, type Entry } from "@/content/indice";
import s from "./Indice.module.css";

/** Todo lo que puede mostrar la imagen que sigue al cursor: servicios y filas. */
const previews = [
  ...services.columns.flatMap((c) => c.items.map((it) => ({ id: it.n, src: it.preview }))),
  ...entries.map((e) => ({ id: e.id, src: e.preview })),
];

/**
 * DEMO 3 — Al aire.
 * Las agencias muestran lo que hicieron; esta muestra lo que le está pasando
 * a tu campaña ahora: a esta hora, dónde está tu audiencia y en qué medios.
 * Debajo, qué hacemos: una lista, una interacción (tocar despliega).
 */
export function Indice() {
  const [open, setOpen] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [follow, setFollow] = useState(false);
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

  useEffect(() => {
    setFollow(matchMedia("(pointer: fine)").matches && matchMedia(media.motion).matches);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  // Sin motion no hay transición que esperar: se acomoda al toque.
  useEffect(() => {
    if (open && !matchMedia(media.motion).matches) reveal(open, "auto");
  }, [open]);

  const preview = hover && hover !== open ? hover : null;
  const office = time ? inOffice(time.weekday, time.minutes) : false;

  return (
    <div className={s.page}>
      <header className={s.nav}>
        <Link href="/" className={`display ${s.wordmark}`}>
          Indigo
        </Link>
        <span>
          <span className={s.dim}>
            Demo 3 — Al aire · <Link href="/">Demo 1</Link> · <Link href="/campana">Demo 2</Link> ·
          </span>{" "}
          <a href="#contacto">Contacto</a>
        </span>
      </header>

      <section ref={heroRef} className={s.hero}>
        <div className={s.intro}>
          <p className={s.kicker}>
            {intro.kicker} <span className={s.dim}>· {intro.city} · {intro.years}</span>
          </p>
          <h1 className={`serif ${s.headline}`}>{intro.headline}</h1>
          <p className={s.caption}>{intro.statement}</p>
        </div>
        <OnAir time={time} />
      </section>

      <section id="servicios" className={s.services} aria-labelledby="servicios-title">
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

      <ol className={s.list} data-has-open={open ? "" : undefined} start={5}>
        {entries.map((entry, i) => {
          const isOpen = open === entry.id;
          return (
            <li key={entry.id} id={`row-${entry.id}`} className={s.row} data-open={isOpen ? "" : undefined}>
              <h2>
                <button
                  type="button"
                  id={`t-${entry.id}`}
                  className={s.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`p-${entry.id}`}
                  data-cursor={isOpen ? "Cerrar" : "Abrir"}
                  onClick={() => setOpen((o) => (o === entry.id ? null : entry.id))}
                  onPointerEnter={() => setHover(entry.id)}
                  onPointerLeave={() => setHover((h) => (h === entry.id ? null : h))}
                >
                  <span className={s.num}>{String(i + 5).padStart(2, "0")}</span>
                  <span className={`display ${s.word}`}>{entry.word}</span>
                  <span className={s.tag}>{entry.tag}</span>
                </button>
              </h2>
              <div
                id={`p-${entry.id}`}
                role="region"
                aria-labelledby={`t-${entry.id}`}
                className={s.panel}
                inert={!isOpen}
                onTransitionEnd={(e) => {
                  if (isOpen && e.target === e.currentTarget) reveal(entry.id, "smooth");
                }}
              >
                <div className={s.panelInner}>
                  <div className={s.panelBody}>
                    <Panel entry={entry} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <footer id="contacto" className={s.contact}>
        <p className={`serif ${s.question}`}>{contact.question}</p>
        <div className={s.channels}>
          <a href={contact.whatsapp.href} target="_blank" rel="noreferrer">
            {contact.whatsapp.label} <span className={s.dim}>{contact.whatsapp.display}</span>
          </a>
          <a href={contact.mail.href}>
            {contact.mail.label} <span className={s.dim}>{contact.mail.display}</span>
          </a>
          <span className={s.dim}>{contact.city}</span>
        </div>
      </footer>

      <nav
        className={s.dock}
        aria-label="Contacto"
        data-on={office ? "" : undefined}
        data-hidden={heroInView ? "" : undefined}
      >
        {time && <span className={s.dockNote}>{office ? contact.reply.now : contact.reply.later}</span>}
        <a href={contact.whatsapp.href} target="_blank" rel="noreferrer">
          {contact.whatsapp.label}
        </a>
        <span aria-hidden>·</span>
        <a href={contact.mail.href}>{contact.mail.label}</a>
      </nav>

      {follow && (
        <div ref={followerRef} className={s.follower} data-on={preview ? "" : undefined} aria-hidden>
          {previews.map((p) => (
            <img key={p.id} src={p.src} alt="" data-active={preview === p.id ? "" : undefined} />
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
        <span className={s.digits}>
          {part ? `${part.label} · ${time!.label}` : " "}
        </span>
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

/** Si la fila recién abierta quedó fuera de lugar, la sube hasta arriba. */
function reveal(id: string, behavior: ScrollBehavior) {
  const row = document.getElementById(`row-${id}`);
  if (!row) return;
  const top = row.getBoundingClientRect().top;
  if (top < 0 || top > innerHeight * 0.35) scrollTo({ top: scrollY + top - 16, behavior });
}

function Panel({ entry }: { entry: Entry }) {
  switch (entry.kind) {
    case "experiencias":
      return (
        <>
          <h3 className={`serif ${s.title}`}>{entry.title}</h3>
          <div className={s.strip} tabIndex={0} aria-label="Campañas">
            {entry.frames.map((f) => (
              <img key={f.src} src={f.src} alt={f.alt} loading="lazy" />
            ))}
          </div>
        </>
      );
    case "equipo":
      return (
        <div className={s.team}>
          <div className={s.copy}>
            <h3 className={`serif ${s.title}`}>{entry.title}</h3>
            <p>{entry.philosophy}</p>
            <p>{entry.noFormula}</p>
            {entry.closing.map((c) => (
              <p key={c} className={s.dim}>
                {c}
              </p>
            ))}
          </div>
          <ul className={s.members}>
            {entry.members.map((m) => (
              <li key={m.name}>
                <img src={m.src} alt={m.name} loading="lazy" />
                <span>{m.name}</span>
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
