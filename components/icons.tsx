// Ícones desenhados para a LP: traço de 2px, pontas arredondadas, grade de 24px.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

function Svg({ children, ...p }: P) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...p}
    >
      {children}
    </svg>
  );
}

export const IconCheck = (p: P) => (
  <Svg {...p}>
    <path d="M5 12.5l4.2 4.2L19 7" />
  </Svg>
);

export const IconX = (p: P) => (
  <Svg {...p}>
    <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
  </Svg>
);

export const IconArrow = (p: P) => (
  <Svg {...p}>
    <path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" />
  </Svg>
);

export const IconBack = (p: P) => (
  <Svg {...p}>
    <path d="M19 12H6M11 6.5L5.5 12l5.5 5.5" />
  </Svg>
);

export const IconPlus = (p: P) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

/** Equipamento ligado o dia todo: freezer com relógio. */
export const IconFreezer = (p: P) => (
  <Svg {...p}>
    <rect x="3.5" y="2.5" width="11" height="19" rx="2" />
    <path d="M3.5 9h11M7 5.5v1.5M7 12v3" />
    <circle cx="18" cy="16.5" r="4" />
    <path d="M18 14.5v2l1.3 1" />
  </Svg>
);

/** Conta subindo todo mês. */
export const IconContaSubindo = (p: P) => (
  <Svg {...p}>
    <path d="M5 2.5h9l4 4v6" />
    <path d="M14 2.5v4h4" />
    <path d="M5 2.5v19h7" />
    <path d="M8 9h5M8 12.5h3" />
    <path d="M15.5 21.5l3-3.5 2 2 2-3" />
    <path d="M20.5 17h2v2" />
  </Svg>
);

/** Painel exige investimento e obra. */
export const IconPlacaCusto = (p: P) => (
  <Svg {...p}>
    <path d="M2.5 13.5l3-8h11l3 8z" />
    <path d="M4 9.5h14M9.5 5.5l-1.3 8M13 5.5l1.2 8" />
    <path d="M11 13.5v3" />
    <circle cx="18" cy="18.5" r="3.5" />
    <path d="M18 16.8v3.4M16.8 18.5h2.4" />
  </Svg>
);

/** Usina própria na Bahia. */
export const IconUsina = (p: P) => (
  <Svg {...p}>
    <path d="M3 18l2.5-7h13L21 18z" />
    <path d="M4.2 14.5h15.6M10 11l-.8 7M14 11l.8 7" />
    <path d="M12 2.5v2M5.6 5.1l1.4 1.4M18.4 5.1L17 6.5" />
    <path d="M12 18v3.5M8.5 21.5h7" />
  </Svg>
);

/** Conectado à Coelba. */
export const IconConexao = (p: P) => (
  <Svg {...p}>
    <path d="M8 3v4M12 3v4" />
    <path d="M6 7h8v3a4 4 0 01-8 0z" />
    <path d="M10 14v2.5a4.5 4.5 0 009 0V9" />
    <path d="M17 6.5l2 2.5 2-2.5" />
  </Svg>
);

/** Atendimento por gente de verdade. */
export const IconConversa = (p: P) => (
  <Svg {...p}>
    <path d="M4 5.5h12a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3.5v-3.5H4a2 2 0 01-2-2v-6a2 2 0 012-2z" />
    <path d="M18 9h2a2 2 0 012 2v5.5a2 2 0 01-2 2h-.5v2.5l-3-2.5H13" />
    <path d="M6.5 10.5h7" />
  </Svg>
);

export const IconUpload = (p: P) => (
  <Svg {...p}>
    <path d="M12 15.5V4M7.5 8.5L12 4l4.5 4.5" />
    <path d="M4 14.5v3a2.5 2.5 0 002.5 2.5h11a2.5 2.5 0 002.5-2.5v-3" />
  </Svg>
);

export const IconSearch = (p: P) => (
  <Svg {...p}>
    <circle cx="10.5" cy="10.5" r="6" />
    <path d="M15 15l5 5" />
  </Svg>
);

export const IconWhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.73 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0012.04 2zm.01 18.15h-.01a8.23 8.23 0 01-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 01-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 012.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z" />
  </svg>
);

export const IconInstagram = (p: P) => (
  <Svg {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
  </Svg>
);

export const IconLinkedIn = (p: P) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

/** Os três raios do logo, como marca de luz. */
export const Raios = (p: P) => (
  <svg viewBox="0 0 48 22" width="48" height="22" fill="none" aria-hidden="true" focusable="false" {...p}>
    <path d="M24 3v13" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M7 6.5l7 9" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M41 6.5l-7 9" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
  </svg>
);
