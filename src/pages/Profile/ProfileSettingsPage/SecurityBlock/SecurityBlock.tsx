import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router';

import {
  ChangePasswordModal,
  ChangeEmailModal,
  EmailChangeSentModal,
  PasswordResetSuccessModal,
} from '@/components/auth';
import { getAuthApiErrorMessage } from '@/features/auth/lib/getAuthApiErrorMessage';
import { updateMyProfileRequest } from '@/services/profileService';
import { changePasswordRequest, requestChangeEmailRequest } from '@/services/usersService';
import Divider from '@/shared/ui/base/Divider';
import InfoRow from '@/shared/ui/base/InfoRow';
import SectionHeader from '@/shared/ui/base/SectionHeader';
import ChangePhoneModal from '@/shared/ui/compose/Modals/ChangePhoneModal';
import PageSection from '@/shared/ui/page/PageSection';
import { useProfileStore } from '@/store';

import style from './securityblock.module.scss';

import './variables.css';

function SecurityBlock() {
  const navigate = useNavigate();
  const email = useProfileStore((s) => s.userEmail);
  const phone = useProfileStore((s) => s.userPhone);
  const setEmail = useProfileStore((s) => s.setUserEmail);
  const setPhone = useProfileStore((s) => s.setUserPhone);
  const [password] = useState('********');
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [phoneLoading, setPhoneLoading] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [passwordModal, setPasswordModal] = useState<'change' | 'success' | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isEmailChangeModalOpen, setIsEmailChangeModalOpen] = useState(false);
  const [isEmailChangeSentModalOpen, setIsEmailChangeSentModalOpen] = useState(false);
  const [emailChangeLoading, setEmailChangeLoading] = useState(false);
  const [emailChangeError, setEmailChangeError] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [pendingEmailChange, setPendingEmailChange] = useState<{
    email: string;
    password: string;
  } | null>(null);

  const handleChangePhone = async (nextPhone: string) => {
    setPhoneError('');
    setPhoneLoading(true);
    try {
      await updateMyProfileRequest({
        first_name: '',
        last_name: '',
        phone_number: nextPhone,
        age: 0,
        about_me: '',
        activities: [],
        country: '',
        city: '',
        citizenship: '',
        currency: '',
      });
      setPhone(nextPhone);
      setIsPhoneModalOpen(false);
    } catch (err) {
      setPhoneError(err instanceof Error ? err.message : 'Ошибка сервера');
    } finally {
      setPhoneLoading(false);
    }
  };

  const handleChangePassword = async (data: { current_password: string; new_password: string }) => {
    setPasswordError('');
    setPasswordLoading(true);
    try {
      await changePasswordRequest(data);
      setPasswordModal((current) => (current === 'change' ? 'success' : current));
    } catch (err) {
      setPasswordError(getAuthApiErrorMessage(err));
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleChangeEmail = async (data: { email: string; password: string }) => {
    setEmailChangeError('');
    setEmailChangeLoading(true);
    try {
      await requestChangeEmailRequest({
        current_email: email,
        new_email: data.email,
        password: data.password,
      });
      setEmail(data.email);
      setIsEmailChangeModalOpen(false);
      setNewEmail(data.email);
      setPendingEmailChange({ email: data.email, password: data.password });
      setIsEmailChangeSentModalOpen(true);
    } catch (err) {
      setEmailChangeError(getAuthApiErrorMessage(err));
    } finally {
      setEmailChangeLoading(false);
    }
  };

  const handleResendEmailChange = async () => {
    if (!pendingEmailChange) return;
    setEmailChangeError('');
    setEmailChangeLoading(true);
    try {
      await requestChangeEmailRequest({
        current_email: email,
        new_email: pendingEmailChange.email,
        password: pendingEmailChange.password,
      });
    } catch (err) {
      setEmailChangeError(getAuthApiErrorMessage(err));
    } finally {
      setEmailChangeLoading(false);
    }
  };

  return (
    <PageSection
      paddingVertical={32}
      paddingHorizontal={40}
    >
      <div className={style.securityblock}>
        <SectionHeader
          title="Безопасность"
          subtitle="Управление доступом к аккаунту"
        />
        <Divider />
        <div className={style.securityblock__rows}>
          <div className={style.securityblock__row}>
            <InfoRow
              compact
              label="Email"
              value={email || 'Не указан'}
              actionText="Изменить"
              onAction={() => setIsEmailChangeModalOpen(true)}
            />
          </div>
          <Divider />
          <div className={style.securityblock__row}>
            <InfoRow
              compact
              label="Пароль"
              value={password}
              actionText="Изменить"
              onAction={() => {
                setPasswordError('');
                setPasswordModal('change');
              }}
            />
          </div>
          <Divider />
          <div className={style.securityblock__row}>
            <InfoRow
              compact
              label="Номер телефона"
              value={phone || 'Не указан'}
              actionText={phone ? 'Изменить' : 'Добавить'}
              onAction={() => setIsPhoneModalOpen(true)}
            />
          </div>
          <Divider />
          <div className={style.securityblock__row}>
            <InfoRow
              compact
              label="Активные устройства"
              value="Посмотреть активные устройства"
              actionText="Смотреть"
            />
          </div>
        </div>
      </div>

      <ChangePhoneModal
        key={isPhoneModalOpen ? `open-${phone}` : 'closed'}
        isOpen={isPhoneModalOpen}
        currentPhone={phone}
        isLoading={phoneLoading}
        serverError={phoneError}
        onClose={() => {
          setPhoneError('');
          setPhoneLoading(false);
          setIsPhoneModalOpen(false);
        }}
        onSubmit={handleChangePhone}
      />

      <AnimatePresence mode="wait">
        {passwordModal === 'change' && (
          <ChangePasswordModal
            key="change"
            isLoading={passwordLoading}
            serverError={passwordError}
            onClose={() => setPasswordModal(null)}
            onSubmit={handleChangePassword}
          />
        )}
        {passwordModal === 'success' && (
          <PasswordResetSuccessModal
            key="success"
            onClose={() => setPasswordModal(null)}
            onGoToCabinet={() => void navigate('/profile')}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEmailChangeModalOpen && (
          <ChangeEmailModal
            isLoading={emailChangeLoading}
            serverError={emailChangeError}
            onClose={() => setIsEmailChangeModalOpen(false)}
            onSubmit={handleChangeEmail}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEmailChangeSentModalOpen && (
          <EmailChangeSentModal
            email={newEmail}
            isLoading={emailChangeLoading}
            serverError={emailChangeError}
            onClose={() => setIsEmailChangeSentModalOpen(false)}
            onResend={handleResendEmailChange}
          />
        )}
      </AnimatePresence>
    </PageSection>
  );
}

export default SecurityBlock;
