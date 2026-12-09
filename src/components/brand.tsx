export function BrandMark() {
  return (
    <span className="brand-mark">
      <svg viewBox="0 0 38 32" fill="none" aria-hidden="true">
        <path
          d="M2 3h14v12c0 7-4 12-10 15l-3-5c4-2 6-5 6-9H2V3Zm20 0h14v12c0 7-4 12-10 15l-3-5c4-2 6-5 6-9h-7V3Z"
          fill="currentColor"
        />
      </svg>
    </span>
  )
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

export function BrandLockup() {
  return (
    <div className="brand">
      <BrandMark />
      <span>
        리뷰<span className="brand-blue">시그널</span>
      </span>
    </div>
  )
}
