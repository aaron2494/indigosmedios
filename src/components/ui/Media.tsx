import s from "./Media.module.css";

type Props = {
  src: string;
  alt: string;
  /** Claqueta: qué tipo de medio es. */
  label?: string;
  tone?: "duo" | "raw";
  className?: string;
  imgClassName?: string;
  cursor?: string;
  eager?: boolean;
};

/**
 * Pieza de medio. El duotono unifica material heterogéneo de campañas
 * para que el conjunto se lea como un solo universo.
 */
export function Media({ src, alt, label, tone = "duo", className = "", imgClassName = "", cursor, eager }: Props) {
  return (
    <figure className={`${s.media} ${s[tone]} ${className}`} data-cursor={cursor}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`${s.img} ${imgClassName}`}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
      {label && (
        <figcaption className={s.label}>
          <span className={s.dot} aria-hidden /> {label}
        </figcaption>
      )}
    </figure>
  );
}
