export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      role="presentation"
    >
      <circle cx="24" cy="24" r="23" stroke="currentColor" strokeOpacity="0.35" />
      <circle cx="24" cy="24" r="18.5" stroke="currentColor" strokeOpacity="0.18" />
      <path
        d="M16 19h13.5v6.5a6.75 6.75 0 0 1-6.75 6.75h-1a5.75 5.75 0 0 1-5.75-5.75V19Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M29.5 20.5h2.25a3.25 3.25 0 0 1 0 6.5H29.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path d="M14.5 33.5h17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M20 15.5c.9-1.2.9-2.3 0-3.5M24.5 15.5c.9-1.2.9-2.3 0-3.5"
        stroke="#B77B48"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
