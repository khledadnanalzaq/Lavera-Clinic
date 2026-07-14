export default function ShineButton({ href, children, className = '' }) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      href={href}
      data-magnetic="true"
      className={`shine-button inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-primary-light text-white font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-105 cursor-pointer ${className}`}
    >
      {children}
    </Tag>
  )
}
