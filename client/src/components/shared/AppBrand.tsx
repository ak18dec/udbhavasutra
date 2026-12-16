import { Link } from 'react-router'

function BrandMark() {
  return (
    <span className="app-brand__mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 12V5m0 7 6-4m-6 4-6-4m6 4v7m0-7 6 4m-6-4-6 4" />
        <circle cx="12" cy="4" r="2" />
        <circle cx="5" cy="8" r="2" />
        <circle cx="19" cy="8" r="2" />
        <circle cx="12" cy="20" r="2" />
        <circle cx="5" cy="17" r="2" />
        <circle cx="19" cy="17" r="2" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    </span>
  )
}

export default function AppBrand() {
  return (
    <Link
      className="app-brand"
      to="/app"
      aria-label="Udbhavasutra overview"
    >
      <BrandMark />
      <span>Udbhavasutra</span>
      <small>Family Lineage &amp; Archive</small>
    </Link>
  )
}
