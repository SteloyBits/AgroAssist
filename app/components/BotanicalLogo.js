export default function BotanicalLogo({ size = 34 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Delicate radial botanical fan / seed pod mark echoing the reference center emblem */}
      <g stroke="#2f2a22" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 45C27 36 27 21 32 10C37 21 37 36 32 45Z" fill="#e8e1d0" />
        <path d="M32 45C23 39 17 26 20 14C28 21 31 34 32 45Z" fill="#f5efe2" />
        <path d="M32 45C41 39 47 26 44 14C36 21 33 34 32 45Z" fill="#f5efe2" />
        <path d="M32 45C20 42 10 34 10 22C21 25 28 34 32 45Z" fill="#fbf8f0" />
        <path d="M32 45C44 42 54 34 54 22C43 25 36 34 32 45Z" fill="#fbf8f0" />
        <path d="M32 45C19 46 8 42 6 33C17 32 26 37 32 45Z" fill="#fffdf8" />
        <path d="M32 45C45 46 56 42 58 33C47 32 38 37 32 45Z" fill="#fffdf8" />
        <circle cx="32" cy="45" r="2.6" fill="#2f2a22" />
      </g>
    </svg>
  );
}
