export default function Divider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-[2px] w-12 bg-black" />
      <svg
        width="34"
        height="12"
        viewBox="0 0 34 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-black shrink-0"
      >
        <path
          d="M1 6L5 2L9 6L13 10L17 6L21 2L25 6L29 10L33 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-[2px] w-12 bg-black" />
    </div>
  )
}
