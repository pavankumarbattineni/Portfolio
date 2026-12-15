/** Explore AI's own mark, as on its site. */
export function ExploreLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#13302F" />
      <clipPath id="explore-logo-lens">
        <circle cx="17.5" cy="17.5" r="9" />
      </clipPath>
      <g clipPath="url(#explore-logo-lens)">
        <path fill="#E3EBD9" d="M8 8h19v7H8z" />
        <path fill="#8AA67F" d="M8 14.6h19v6H8z" />
        <path fill="#43685A" d="M8 20.4h19v7H8z" />
      </g>
      <circle cx="17.5" cy="17.5" r="10.2" fill="none" stroke="#E3EBD9" strokeWidth="2.6" />
      <path d="m25.4 25.4 6.6 6.6" stroke="#E3EBD9" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
