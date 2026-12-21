export default function Logo({ size = 22 }) {
  return (
    <svg className="logo-svg" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M8 42 18 31 15 19 26 25 31 11 38 23 53 17 48 30 58 35 44 38 49 52 36 45 30 56 26 43Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 31 47 29" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="38" cy="33" r="2.4" fill="currentColor" />
    </svg>
  );
}
