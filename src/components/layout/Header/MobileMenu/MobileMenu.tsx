import { Icon } from '@iconify/react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';

import CopyIcon from '@/assets/icons/constructor/CopyIcon.svg';
import ExitIcon from '@/assets/icons/exit.svg?react';
import AvatarIcon from '@/assets/icons/gender/unspecified.svg';
import NotificationIcon from '@/assets/icons/notifications/notification-default.svg';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { logoutRequest } from '@/services/authService';
import ModalOverlay from '@/shared/ui/base/ModalOverlay';
import LogoutConfirmModal from '@/shared/ui/compose/Modals/LogoutConfirmModal/LogoutConfirmModal';
import { selectUnreadCount, useAuthStore, useNotificationsStore, useProfileStore } from '@/store';

import styles from './mobilemenu.module.scss';

const mainLinks = [
  { label: 'Главная', to: '/' },
  { label: 'Собрать поездку', to: '/trip-builder' },
  { label: 'Мои туры' },
  { label: 'Избранные' },
];

const profileLinks = [
  { label: 'Мой профиль', to: '/profile' },
  { label: 'Мои бронирования' },
  { label: 'Документы', to: '/profile/settings' },
];

export function MobileMenu() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const avatar = useProfileStore((state) => state.avatarUrl);
  const userId = useProfileStore((state) => state.userId);
  const progress = useProfileStore(({ personal, profileProgress, userPhone }) => {
    const fields = [
      personal.firstName.trim(),
      personal.lastName.trim(),
      personal.age,
      personal.country.trim(),
      personal.city.trim(),
      personal.aboutMe.trim(),
      personal.citizenship.trim(),
      personal.currency.trim(),
      personal.activities.length,
      userPhone.trim(),
    ];
    return profileProgress || Math.round((fields.filter(Boolean).length / fields.length) * 100);
  });
  const unreadCount = useNotificationsStore(selectUnreadCount);
  const { copied, copy } = useCopyToClipboard();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');
    const onResize = () => {
      if (!mobile.matches) {
        setIsOpen(false);
        setIsConfirmOpen(false);
      }
    };

    mobile.addEventListener('change', onResize);
    return () => mobile.removeEventListener('change', onResize);
  }, []);

  const openMenu = () => {
    setCopyError(false);
    setIsOpen(true);
  };

  const closeMenu = () => setIsOpen(false);

  const closeConfirmation = () => {
    if (!isLoggingOut) setIsConfirmOpen(false);
  };

  const renderLinks = (links: typeof mainLinks) =>
    links.map(({ label, to }) =>
      to ? (
        <NavLink
          key={label}
          end={to !== '/trip-builder'}
          to={to}
          className={styles.navItem}
          onClick={closeMenu}
        >
          {label}
        </NavLink>
      ) : (
        <button
          key={label}
          type="button"
          className={styles.navItem}
          disabled
          title="Раздел пока недоступен"
        >
          {label}
        </button>
      ),
    );

  const confirmLogout = async () => {
    setIsLoggingOut(true);
    setLogoutError('');
    try {
      await logoutRequest();
      setIsConfirmOpen(false);
      closeMenu();
      if (location.pathname !== '/' || location.search || location.hash) {
        void navigate('/', { replace: true });
      }
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : 'Не удалось выйти из аккаунта');
    } finally {
      setIsLoggingOut(false);
    }
  };

  const profileId = user ? String(user.id) : '';
  const profileProgress = profileId === userId ? Math.max(0, Math.min(100, progress)) : 0;

  return (
    <div className={styles.actions}>
      <Link
        to="/trip-builder"
        className={styles.headerAction}
        aria-label="Собрать поездку"
      >
        <Icon
          icon="material-symbols:downhill-skiing-rounded"
          width={18}
        />
      </Link>
      <button
        ref={triggerRef}
        type="button"
        className={styles.headerAction}
        aria-label="Открыть меню"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={openMenu}
      >
        <span
          className={styles.burger}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <ModalOverlay
          ariaLabel="Меню"
          onClose={closeMenu}
          initialFocusRef={closeRef}
          returnFocusRef={triggerRef}
        >
          <div className={styles.panel}>
            <div className={styles.top}>
              <Link
                to="/"
                className={styles.logo}
                onClick={closeMenu}
              >
                LOGO
              </Link>
              <button
                ref={closeRef}
                type="button"
                className={styles.close}
                aria-label="Закрыть меню"
                onClick={closeMenu}
              />
            </div>

            {user && (
              <div className={styles.account}>
                <img
                  className={styles.avatar}
                  src={(profileId === userId && avatar) || AvatarIcon}
                  alt=""
                />
                <div className={styles.member}>
                  <span>Участник</span>
                  <span className={styles.memberId}>
                    {profileId}
                    <button
                      type="button"
                      className={styles.copy}
                      aria-label="Скопировать ID"
                      onClick={() => {
                        setCopyError(false);
                        void copy(profileId).catch(() => setCopyError(true));
                      }}
                    >
                      {copied ? (
                        '✓'
                      ) : (
                        <img
                          src={CopyIcon}
                          width={18}
                          height={18}
                          alt=""
                        />
                      )}
                    </button>
                  </span>
                </div>
                <Link
                  to="/profile/settings"
                  className={styles.notifications}
                  aria-label={
                    unreadCount
                      ? `Настройки уведомлений. Непрочитанных: ${unreadCount}`
                      : 'Настройки уведомлений'
                  }
                  onClick={closeMenu}
                >
                  <img
                    src={NotificationIcon}
                    alt=""
                  />
                  {unreadCount > 0 && <span className={styles.unread} />}
                </Link>
                <p
                  className={styles.progressLabel}
                  role="status"
                >
                  {copyError
                    ? 'Не удалось скопировать ID'
                    : copied
                      ? 'ID скопирован'
                      : `Профиль заполнен на ${profileProgress}%`}
                </p>
                <progress
                  className={styles.progress}
                  max={100}
                  value={profileProgress}
                  aria-label="Заполненность профиля"
                />
              </div>
            )}

            <nav
              className={styles.nav}
              aria-label="Основная навигация"
            >
              {renderLinks(mainLinks)}
              {user && <div className={styles.accountNav}>{renderLinks(profileLinks)}</div>}
            </nav>

            <div className={styles.bottom}>
              {user ? (
                <button
                  type="button"
                  className={styles.logout}
                  onClick={() => {
                    setLogoutError('');
                    setIsConfirmOpen(true);
                  }}
                >
                  <ExitIcon aria-hidden="true" />
                  Выйти из аккаунта
                </button>
              ) : (
                <Link
                  className={styles.login}
                  to="/?auth=login"
                  onClick={closeMenu}
                >
                  Авторизация{' '}
                  <span
                    className={styles.arrow}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </Link>
              )}
              <p>Нужна помощь? Напишите нам</p>
              <a href="mailto:support.travel@mail.ru">support.travel@mail.ru</a>
            </div>
          </div>
        </ModalOverlay>
      )}
      <LogoutConfirmModal
        isOpen={isConfirmOpen}
        isLoading={isLoggingOut}
        serverError={logoutError}
        onClose={closeConfirmation}
        onConfirm={confirmLogout}
        contentClassName={styles.logoutDialog}
      />
    </div>
  );
}
