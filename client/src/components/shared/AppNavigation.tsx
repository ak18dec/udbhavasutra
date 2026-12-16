import { Link, useLocation } from 'react-router'
import { appNavigation } from '../../app/config/navigation.config'

export default function AppNavigation() {
  const { pathname } = useLocation()

  const activeItem =
    [...appNavigation]
      .sort((a, b) => b.href.length - a.href.length)
      .find(
        (item) =>
          pathname === item.href ||
          (item.href !== '/app' && pathname.startsWith(`${item.href}/`)),
      )?.id ?? 'overview'

  return (
    <nav className="app-nav" aria-label="Product navigation">
      {appNavigation.map((item) => (
        <Link
          key={item.id}
          to={item.href}
          aria-current={activeItem === item.id ? 'page' : undefined}
          className={
            activeItem === item.id
              ? 'app-nav__item app-nav__item--active'
              : 'app-nav__item'
          }
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
