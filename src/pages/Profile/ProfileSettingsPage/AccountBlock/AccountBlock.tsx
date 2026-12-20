import { Icon } from '@iconify/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import { getAuthApiErrorMessage } from '@/features/auth/lib/getAuthApiErrorMessage';
import {
  deleteAccountRequest,
  IncorrectAccountPasswordError,
  logoutRequest,
} from '@/services/authService';
import SectionHeader from '@/shared/ui/base/SectionHeader';
import DeleteAccountModal from '@/shared/ui/compose/Modals/DeleteAccountModal';
import LogoutConfirmModal from '@/shared/ui/compose/Modals/LogoutConfirmModal';
import PageSection from '@/shared/ui/page/PageSection';
import { useAuthStore, useProfileStore } from '@/store';

import style from './accountblock.module.scss';

import './variables.css';

function AccountBlock() {
  const navigate = useNavigate();
  const reset = useProfileStore((s) => s.reset);
  const userEmail = useAuthStore((s) => s.user?.email ?? '');
  const userId = useAuthStore((s) => s.user?.id);
  const logout = useAuthStore((s) => s.logout);

  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setError('');
    setIsLoading(true);
    try {
      await logoutRequest();
    } catch (e) {
      setError(getAuthApiErrorMessage(e));
      setIsLoading(false);
      return;
    }
    reset();
    void navigate('/login');
  };

  const handleDelete = async (password: string) => {
    try {
      await deleteAccountRequest(password);
    } catch (error) {
      if (error instanceof IncorrectAccountPasswordError) {
        return { message: 'Пароль введён неверно', password: true };
      }

      return { message: getAuthApiErrorMessage(error) };
    }
    reset();
    logout('account-deleted');
    void navigate('/', { replace: true });
  };

  return (
    <PageSection
      paddingVertical={32}
      paddingHorizontal={40}
    >
      <div className={style.accountblock}>
        <div className={style.accountblock__content}>
          <SectionHeader
            title="Аккаунт"
            subtitle="Управление вашим аккаунтом"
            variant="muted"
          />
          <div className={style.accountblock__actions}>
            <button
              type="button"
              className={style.accountblock__logoutBtn}
              onClick={() => {
                setError('');
                setIsLogoutOpen(true);
              }}
            >
              <Icon
                icon="uil:exit"
                className={style.accountblock__logoutIcon}
              />
              <span className={style.accountblock__logoutText}>Выйти из аккаунта</span>
            </button>
            <div className={style.accountblock__deleteInfo}>
              <button
                type="button"
                className={style.accountblock__deleteText}
                onClick={() => setIsDeleteOpen(true)}
              >
                Удалить аккаунт
              </button>
              <span className={style.accountblock__warning}>
                После удаления аккаунта у вас будет 14 дней на его восстановление. Затем данные
                будут удалены безвозвратно.
              </span>
            </div>
          </div>
        </div>
      </div>

      <LogoutConfirmModal
        isOpen={isLogoutOpen}
        isLoading={isLoading}
        serverError={error}
        onClose={() => {
          setError('');
          setIsLoading(false);
          setIsLogoutOpen(false);
        }}
        onConfirm={handleLogout}
      />

      <DeleteAccountModal
        key={`${userId ?? ''}:${userEmail}`}
        isOpen={isDeleteOpen}
        expectedEmail={userEmail}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </PageSection>
  );
}

export default AccountBlock;
