import { useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';

import CloseIcon from '@/assets/icons/close.svg';
import SuccessIcon from '@/assets/icons/SuccessIcon.svg';
import WarningIcon from '@/assets/icons/warning.svg';
import { isValidPassword, PASSWORD_HINT } from '@/shared/lib/passwordValidation';
import ModalButton from '@/shared/ui/base/ModalButton';
import ModalField, { type ModalFieldStatus } from '@/shared/ui/base/ModalField';
import ModalOverlay from '@/shared/ui/base/ModalOverlay';

import style from './deleteaccountmodal.module.scss';

type ConfirmationError = { message: string; password?: boolean };
type DeleteAccountStep = 'warning' | 'email' | 'password' | 'success';

interface DeleteAccountModalProps {
  isOpen: boolean;
  expectedEmail: string;
  onClose: () => void;
  onConfirm: (password: string) => Promise<ConfirmationError | void>;
}

interface DeleteAccountSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface DeleteAccountDialogProps {
  titleId: string;
  isLoading?: boolean;
  onClose: () => void;
  children: ReactNode;
}

function DeleteAccountDialog({
  titleId,
  isLoading = false,
  onClose,
  children,
}: DeleteAccountDialogProps) {
  return (
    <ModalOverlay
      variant="dimmed"
      className={style.overlay}
      ariaLabelledBy={titleId}
      onClose={isLoading ? undefined : onClose}
    >
      <div
        className={style.modal}
        aria-busy={isLoading}
      >
        <button
          className={style.closeButton}
          type="button"
          onClick={onClose}
          disabled={isLoading}
          aria-label="Закрыть"
        >
          <img
            src={CloseIcon}
            alt=""
          />
        </button>
        <div className={style.content}>{children}</div>
      </div>
    </ModalOverlay>
  );
}

interface DeleteAccountActionsProps {
  isActive: boolean;
  isLoading?: boolean;
  onClose: () => void;
}

function DeleteAccountActions({ isActive, isLoading = false, onClose }: DeleteAccountActionsProps) {
  return (
    <div className={style.actions}>
      <button
        className={style.cancelButton}
        type="button"
        onClick={onClose}
        disabled={isLoading}
      >
        Отменить
      </button>
      <ModalButton
        text="Далее"
        isActive={isActive && !isLoading}
        isLoading={isLoading}
      />
    </div>
  );
}

function SuccessContent({ titleId }: { titleId: string }) {
  return (
    <>
      <img
        className={style.successIcon}
        src={SuccessIcon}
        alt=""
      />
      <h2
        className={style.successTitle}
        id={titleId}
      >
        Аккаунт успешно удалён
      </h2>
      <p className={style.successText}>
        У вас есть время, чтобы передумать. Если захотите вернуться, просто перейдите по ссылке в
        письме, и мы всё восстановим. Через 14 дней все данные будут удалены безвозвратно.
      </p>
    </>
  );
}

export function DeleteAccountSuccessModal({ isOpen, onClose }: DeleteAccountSuccessModalProps) {
  const titleId = useId();

  if (!isOpen) return null;

  return (
    <DeleteAccountDialog
      titleId={titleId}
      onClose={onClose}
    >
      <SuccessContent titleId={titleId} />
    </DeleteAccountDialog>
  );
}

function DeleteAccountFlow({
  expectedEmail,
  onClose,
  onConfirm,
}: Omit<DeleteAccountModalProps, 'isOpen'>) {
  const titleId = useId();
  const errorId = useId();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const requestPending = useRef(false);
  const [step, setStep] = useState<DeleteAccountStep>('warning');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldFocused, setFieldFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState<ConfirmationError | null>(null);

  useLayoutEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [step]);

  const normalizedEmail = email.trim().toLowerCase();
  const emailMatches =
    normalizedEmail !== '' && normalizedEmail === expectedEmail.trim().toLowerCase();
  const passwordValid = isValidPassword(password);
  const passwordRejected = Boolean(serverError?.password);

  const emptyStatus = fieldFocused ? 'focus' : 'default';
  const emailStatus: ModalFieldStatus = email ? (emailMatches ? 'success' : 'error') : emptyStatus;
  const passwordStatus: ModalFieldStatus = password
    ? passwordValid && !passwordRejected
      ? 'success'
      : 'error'
    : emptyStatus;

  const emailError = emailStatus === 'error' ? 'Email введён неверно' : '';
  const passwordError =
    passwordStatus === 'error' && !passwordRejected ? 'Проверьте формат пароля' : '';
  const errorMessage = step === 'email' ? emailError : serverError?.message || passwordError;

  const handleClose = () => {
    if (!requestPending.current) onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (requestPending.current) return;

    if (step === 'warning') {
      setStep('email');
      return;
    }

    if (step === 'email') {
      if (emailMatches) {
        setFieldFocused(false);
        setStep('password');
      }
      return;
    }

    if (step !== 'password' || !emailMatches || !passwordValid || passwordRejected) return;

    requestPending.current = true;
    setIsLoading(true);
    setServerError(null);
    setIsPasswordVisible(false);

    try {
      const error = await onConfirm(password);

      if (error) {
        setServerError(error);
      } else {
        setPassword('');
        setStep('success');
      }
    } catch {
      setServerError({ message: 'Не удалось удалить аккаунт. Попробуйте ещё раз.' });
    } finally {
      requestPending.current = false;
      setIsLoading(false);
    }
  };

  const handlePasswordChange = (value: string) => {
    if (requestPending.current) return;
    setPassword(value);
    setServerError(null);
  };

  const isEmailStep = step === 'email';

  return (
    <DeleteAccountDialog
      titleId={titleId}
      onClose={handleClose}
      isLoading={isLoading}
    >
      {step === 'warning' && (
        <form
          className={style.warning}
          onSubmit={handleSubmit}
        >
          <img
            className={style.warningIcon}
            src={WarningIcon}
            alt=""
          />
          <h2
            className={style.warningTitle}
            id={titleId}
          >
            Вы собираетесь удалить свой аккаунт.
            <br />
            После этого:
          </h2>
          <ul className={style.consequences}>
            <li>история ваших поездок станет недоступна</li>
            <li>сохранённые туры и избранные удалятся</li>
            <li>мы больше не сможем присылать вам подборки и новости</li>
          </ul>
          <p className={style.warningNote}>
            Перед удалением, пожалуйста, убедитесь, что у вас не осталось незавершённых поездок.
          </p>
          <DeleteAccountActions
            isActive
            onClose={handleClose}
          />
        </form>
      )}

      {(isEmailStep || step === 'password') && (
        <form
          className={style.confirmation}
          onSubmit={handleSubmit}
        >
          <h2
            className={style.title}
            id={titleId}
            ref={titleRef}
            tabIndex={-1}
          >
            Удаление аккаунта
          </h2>
          <p className={style.prompt}>
            {isEmailStep
              ? 'Для подтверждения, введите email, указанный при регистрации'
              : 'Для подтверждения, введите пароль от аккаунта'}
          </p>
          <div className={style.field}>
            {isEmailStep ? (
              <ModalField
                key="email"
                type="email"
                label="Email"
                value={email}
                status={emailStatus}
                onChange={setEmail}
                onFocus={() => setFieldFocused(true)}
                onBlur={() => setFieldFocused(false)}
                autoComplete="off"
                describedBy={emailError ? errorId : undefined}
                required
                isLast
              />
            ) : (
              <ModalField
                key="password"
                type="password"
                label="Пароль"
                value={password}
                status={passwordStatus}
                hint={password ? PASSWORD_HINT : undefined}
                autoComplete="current-password"
                onChange={handlePasswordChange}
                onFocus={() => setFieldFocused(true)}
                onBlur={() => setFieldFocused(false)}
                showToggle
                isPasswordVisible={isPasswordVisible}
                onToggleVisibility={() => setIsPasswordVisible((visible) => !visible)}
                describedBy={errorMessage ? errorId : undefined}
                disabled={isLoading}
                required
                isLast
              />
            )}
          </div>
          {errorMessage && (
            <p
              className={style.errorMessage}
              id={errorId}
              role="alert"
            >
              {errorMessage}
            </p>
          )}
          {!isEmailStep && (
            <p className={style.recoveryNote}>
              После удаления у вас будет 14 дней, чтобы передумать. Если захотите вернуться, просто
              перейдите по ссылке в письме, и мы всё восстановим.
            </p>
          )}
          <DeleteAccountActions
            isActive={emailMatches && (isEmailStep || (passwordValid && !passwordRejected))}
            isLoading={isLoading}
            onClose={handleClose}
          />
        </form>
      )}

      {step === 'success' && <SuccessContent titleId={titleId} />}
    </DeleteAccountDialog>
  );
}

export default function DeleteAccountModal({ isOpen, ...props }: DeleteAccountModalProps) {
  return isOpen ? <DeleteAccountFlow {...props} /> : null;
}
