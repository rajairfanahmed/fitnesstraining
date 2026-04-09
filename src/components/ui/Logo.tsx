export default function Logo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-primary"
      >
        <path
          d="M10 25L20 15L30 35L40 25"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="42" cy="12" r="4" fill="currentColor" />
      </svg>
      <span className="sr-only">VIGOR GYM</span>
    </div>
  );
}
