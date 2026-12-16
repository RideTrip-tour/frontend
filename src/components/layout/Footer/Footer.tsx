import { Icon } from '@iconify/react';
import { useId, useState } from 'react';

import ScrollTopButton from '../ScrollTopButton';

import style from './footer.module.scss';

const sections = [
  {
    title: 'Навигация',
    links: [
      ['/', 'Главная'],
      ['/trip-builder', 'Собрать поездку'],
      ['/tours', 'Мои туры'],
      ['/saved', 'Избранные'],
    ],
  },
  {
    title: 'Как это работает',
    links: [
      ['/how-to-build', 'Как собрать поездку?'],
      ['/what-to-take', 'Что взять с собой?'],
      ['/quick-search', 'Быстрый подбор'],
      ['/advanced-search', 'Расширенный поиск'],
    ],
  },
  {
    title: 'О сервисе',
    links: [
      ['/about', 'О нас'],
      ['/reviews', 'Отзывы'],
    ],
  },
];

export function Footer() {
  const sectionId = useId();
  const [expanded, setExpanded] = useState([true, false, false]);

  return (
    <footer className={style.footer}>
      <div className={style.footer__inner}>
        <div className={style.footer__top}>
          <div className={style.footer__brand}>
            <div className={style.footer__logo}>Logo</div>
            <div className={style.footer__backToTop}>
              <ScrollTopButton />
            </div>
            <div className={style.footer__socials}>
              <a
                href="/social/telegram"
                target="_blank"
                rel="noopener noreferrer"
                className={style.footer__socialLink}
                aria-label="Telegram"
              >
                <Icon icon="ic:baseline-telegram" />
              </a>
              <a
                href="/social/whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                className={style.footer__socialLink}
                aria-label="WhatsApp"
              >
                <Icon icon="formkit:whatsapp" />
              </a>
            </div>
          </div>

          <div className={style.footer__support}>
            <span className={style.footer__supportLabel}>Нужна помощь? Напишите нам</span>
            <a
              href="mailto:support.travel@mail.ru"
              className={style.footer__supportEmail}
            >
              support.travel@mail.ru
            </a>
          </div>

          <div className={style.footer__sections}>
            {sections.map(({ title, links }, index) => {
              const id = `${sectionId}-${index}`;
              return (
                <div
                  className={style.footer__section}
                  key={title}
                >
                  <div className={style.footer__sectionTitle}>{title}</div>
                  <button
                    type="button"
                    className={style.footer__sectionToggle}
                    aria-expanded={expanded[index]}
                    aria-controls={id}
                    onClick={() =>
                      setExpanded((current) =>
                        current.map((open, i) => (i === index ? !open : open)),
                      )
                    }
                  >
                    {index === 1 ? `${title}?` : title}
                    <span
                      className={style.footer__chevron}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={id}
                    className={style.footer__sectionLinks}
                    data-expanded={expanded[index]}
                  >
                    {links.map(([href, label]) => (
                      <a
                        href={href}
                        className={style.footer__sectionLink}
                        key={href}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div
          className={style.footer__travel}
          aria-hidden="true"
        >
          <span className={style.footer__travelBack}>travel</span>
          <span className={style.footer__travelFront}>travel</span>
        </div>

        <p className={style.footer__notice}>
          *Информация о турах, отелях и ценах носит справочный характер и не является публичной
          офертой
        </p>

        <div className={style.footer__divider} />

        <div className={style.footer__bottom}>
          <a
            href="/legal/privacy-policy"
            className={style.footer__bottomItem}
          >
            Политика конфиденциальности
          </a>
          <span className={style.footer__bottomItem}>
            2026 &ldquo;Тришагадо&rdquo;. Все права защищены.
          </span>
          <a
            href="/legal/terms-of-service"
            className={style.footer__bottomItem}
          >
            Условия использования
          </a>
        </div>
      </div>
    </footer>
  );
}
