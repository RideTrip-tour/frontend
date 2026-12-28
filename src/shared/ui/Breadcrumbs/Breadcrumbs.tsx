import { Link } from 'react-router';

import style from './breadcrumbs.module.scss';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs = ({ items, className = '' }: BreadcrumbsProps) => {
  return (
    <nav
      aria-label="Навигация по сайту"
      className={[style.breadcrumbs, className].filter(Boolean).join(' ')}
    >
      <ol className={style.breadcrumbs__list}>
        {items.map(({ label, to }, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              className={style.breadcrumbs__item}
              key={`${label}-${index}`}
            >
              {to && !isCurrent ? (
                <Link
                  to={to}
                  className={style.breadcrumbs__link}
                >
                  {label}
                </Link>
              ) : (
                <span aria-current={isCurrent ? 'page' : undefined}>{label}</span>
              )}
              {!isCurrent && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
