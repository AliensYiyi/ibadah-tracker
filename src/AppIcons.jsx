function Outline({ children }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function HomeIcon() {
  return <Outline><path d="M3 10.8 12 3l9 7.8v8.1a2 2 0 0 1-2 2h-4.5V14h-5v6.9H5a2 2 0 0 1-2-2Z" /></Outline>;
}

export function MosqueIcon() {
  return (
    <Outline>
      <path d="M2 21h20M4 21V11h16v10M10 21v-3c0-1.2.8-2 2-2.7 1.2.7 2 1.5 2 2.7v3" />
      <path d="M6 11c-2-4.2 3-5.2 6-8 3 2.8 8 3.8 6 8M12 3V1.7M7 15v2m10-2v2" />
    </Outline>
  );
}

export function DuaIcon() {
  return (
    <Outline>
      <path d="M9 21H6l-3-5.5V7a1.5 1.5 0 0 1 3 0v5m2 3-1.8-3a1.5 1.5 0 0 1 2.6-1.5l2.2 3.8v5a1.7 1.7 0 0 1-2 1.7Z" />
      <path d="M15 21h3l3-5.5V7a1.5 1.5 0 0 0-3 0v5m-2 3 1.8-3a1.5 1.5 0 0 0-2.6-1.5L13 14.3v5a1.7 1.7 0 0 0 2 1.7Z" />
      <path d="m12 1.5.9 2.9 2.6.9-2.6.9L12 9l-.9-2.8-2.6-.9 2.6-.9Z" fill="currentColor" strokeWidth="1" />
    </Outline>
  );
}

export function MoonIcon() {
  return (
    <Outline>
      <path d="M20.8 14.3A9 9 0 0 1 9.7 3.2a9.1 9.1 0 1 0 11.1 11.1Z" />
      <path d="m17 3 .9 2.9L21 7l-3.1 1.1L17 11l-1-2.9L13 7l3-1.1Z" />
    </Outline>
  );
}

export function TickIcon() {
  return <Outline><path d="m5.5 12.5 4.2 4.2 8.8-9.4" strokeWidth="2.5" /></Outline>;
}

export function ChevronIcon() {
  return <Outline><path d="m9 6 6 6-6 6" /></Outline>;
}

export function BookIcon() {
  return (
    <svg width="23" height="23" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
      <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" />
      <path d="M16 4.7v7l1.8-1.2 1.7 1.2V4.5" />
    </svg>
  );
}

export function Beads() {
  return (
    <svg aria-hidden="true" width="27" height="27" viewBox="0 0 32 32" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="2.5" /><circle cx="14" cy="5" r="2.5" />
      <circle cx="20.5" cy="6.3" r="2.5" /><circle cx="25" cy="11" r="2.5" />
      <circle cx="25.5" cy="17.5" r="2.5" /><circle cx="5" cy="14" r="2.5" />
      <circle cx="6.8" cy="20.5" r="2.5" /><circle cx="12" cy="24.5" r="2.5" />
      <circle cx="18.5" cy="24" r="2.5" />
      <path d="m21.5 20.5 5 5m-2 0 1.5 4m1-5 3 2.5" />
    </svg>
  );
}
