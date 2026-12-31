export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="8 16 48.5 32"
      width={36}
      height={24}
      className={className}
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M8 48 L25 16 H35 V48 H27.5 V27.3 L16.5 48 Z M20 36.5 H29 V42 H17 Z"
      />
      <path
        fill="var(--signal, #ff5c8f)"
        d="M46.5 16 H56.5 L47.5 32 L56.5 48 H46.5 L37.5 32 Z"
      />
    </svg>
  );
}
