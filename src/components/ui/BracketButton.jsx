export default function BracketButton({
  children,
  href,
  onClick,
  type = 'button',
  dark = false,
  disabled = false,
  className = '',
}) {
  const baseClasses = `group relative inline-flex items-center justify-center px-9 py-2.5 font-montserrat text-[13px] sm:text-[15px] font-semibold uppercase transition-colors duration-200 border-x-2 disabled:opacity-50 disabled:cursor-not-allowed ${
    dark
      ? 'border-white text-white hover:bg-white hover:text-black'
      : 'border-black text-black hover:bg-black hover:text-white'
  } ${className}`

  const inner = (
    <span className="tracking-[0.18em] pl-[0.18em] leading-none">
      {children}
    </span>
  )

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        {inner}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {inner}
    </button>
  )
}
