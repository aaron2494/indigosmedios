/* Íconos simplificados, compartidos por las demos. Reemplazar por los assets oficiales si se requiere. */

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <path
        d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M11.6 9.8c.3-.6.6-.6 1-.6h.8c.3 0 .6.1.8.6l1.1 2.6c.1.3 0 .6-.1.8l-.8 1c-.2.2-.2.5 0 .7a9 9 0 0 0 4.2 3.7c.3.1.5.1.7-.1l1-1.2c.2-.3.5-.3.8-.2l2.5 1.2c.3.2.5.3.5.6 0 .8-.3 1.9-1.2 2.5-.9.6-2.3.8-4.4-.1a14.4 14.4 0 0 1-6.9-6.7c-.9-1.9-.6-3.5.1-4.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <rect x="4" y="7" width="24" height="18" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="m5 9 11 8 11-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
