import s from "./Cutout.module.css";

type Props = {
  src: string;
  alt?: string;
  label?: string;
  /** Cinta adhesiva arriba: "pegado en el tablero". */
  tape?: boolean;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
};

/** Foto impresa y recortada: el material de trabajo sobre la mesa. */
export function Cutout({ src, alt = "", label, tape, className = "", style, eager }: Props) {
  return (
    <figure className={`${s.cutout} ${tape ? s.taped : ""} ${className}`} style={style}>
      <span className={s.frame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
      </span>
      {label && <figcaption className={s.label}>{label}</figcaption>}
    </figure>
  );
}
