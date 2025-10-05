export function StoreIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Shopping bag outline */}
      <path
        d="M25 30 L75 30 C80 30 85 35 85 40 L80 85 C80 90 75 95 70 95 L30 95 C25 95 20 90 20 85 L15 40 C15 35 20 30 25 30 Z"
        stroke="currentColor"
        strokeWidth="6"
        fill="none"
      />
      {/* Bag handles */}
      <path d="M35 30 C35 20 40 15 50 15 C60 15 65 20 65 30" stroke="currentColor" strokeWidth="6" fill="none" />
      {/* Smiley face */}
      <path
        d="M40 55 C40 55 45 65 50 65 C55 65 60 55 60 55"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}
