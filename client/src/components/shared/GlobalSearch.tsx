import { Link } from 'react-router'

type GlobalSearchProps = {
  open: boolean
  onClose: () => void
}

export default function GlobalSearch({
  open,
  onClose,
}: GlobalSearchProps) {
  if (!open) return null

  return (
    <div className="global-search" role="dialog" aria-modal="true" aria-label="Global search">
      <button
        type="button"
        className="global-search__backdrop"
        aria-label="Close search"
        onClick={onClose}
      />

      <div className="global-search__panel">
        <div className="global-search__input">
          <span aria-hidden="true">⌕</span>

          <input
            autoFocus
            placeholder="Search your family archive"
            aria-label="Search your family archive"
          />

          <button type="button" onClick={onClose}>
            ESC
          </button>
        </div>

        <span className="eyebrow">Suggested</span>

        <Link to="/app/profile" onClick={onClose}>
          <span className="app-avatar">MD</span>
          <span>
            <strong>Meera Deshmukh</strong>
            <small>Spouse · Private</small>
          </span>
        </Link>

        <Link to="/app/directory" onClick={onClose}>
          <span className="app-avatar app-avatar--terracotta">RD</span>
          <span>
            <strong>Raghavan Deshmukh</strong>
            <small>Father · 1936–2018</small>
          </span>
        </Link>
      </div>
    </div>
  )
}
