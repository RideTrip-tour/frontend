import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router';

import {
  PasswordEmailSentModal,
  RegistrationEmailSentModal,
  RegistrationErrorModal,
  RegistrationSuccessModal,
  TestMenuModal,
  UnifiedAuthModal,
  VerifyModal,
} from '@/components/auth';
import VerificationErrorModal from '@/components/auth/VerificationErrorModal';
import ScrollTopButton from '@/components/layout/ScrollTopButton';
import { getAuthApiErrorMessage } from '@/features/auth/lib/getAuthApiErrorMessage';
import { AUTH_PATHS, getAuthView } from '@/features/auth/model/authRoutes';
import Choice from '@/pages/Home/Choice';
import Clients from '@/pages/Home/Clients';
import PersonalSelection from '@/pages/Home/PersonalSelection';
import PhotoBlock from '@/pages/Home/PhotoBlock';
import Planning from '@/pages/Home/Planning';
import { Recommendations } from '@/pages/Home/Recommendations';
import Welcome from '@/pages/Home/Welcome';
import { loginRequest, registerRequest, forgotPasswordRequest } from '@/services/authService';

import style from './HomePage.module.scss';

type View =
  | 'login'
  | 'register'
  | 'forgot'
  | 'password-email-sent'
  | 'registration-email-sent'
  | 'registration-success'
  | 'registration-error'
  | 'verify'
  | 'verification-error'
  | 'none';

const t = { duration: 0.25, ease: 'easeInOut' } as const;
const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: t,
};

function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const personalSelectionRef = useRef<HTMLDivElement>(null);

  const [view, setView] = useState<View>('none');
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const [email, setEmail] = useState('');
  const [showTestMenu, setShowTestMenu] = useState(false);

  useEffect(() => {
    if (searchParams.has('verify_token')) {
      const params = new URLSearchParams({
        verify_token: searchParams.get('verify_token') ?? '',
      });
      void navigate(`${AUTH_PATHS.verify}?${params}`, { replace: true });
      return;
    }

    if (location.state?.registrationVerified === true) {
      setView('registration-success');
      void navigate('/', { replace: true, state: null });
      return;
    }

    const auth = getAuthView(searchParams.get('auth'));
    if (auth) {
      setView(auth);
      setServerError('');
      setIsLoading(false);
      return;
    }

    if (searchParams.get('menu') === '1') {
      setShowTestMenu(true);
    }
  }, [searchParams, location.state, navigate]);

  const closeAuth = () => {
    setView('none');
    void navigate('/', { replace: true, state: null });
  };

  const closeAuthAt = (to: string) => {
    setView('none');
    void navigate(to, { replace: true, state: null });
  };

  const closeTestMenu = () => {
    setShowTestMenu(false);
    void navigate('/', { replace: true });
  };

  const handlePlanningCta = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    personalSelectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'instant' : 'smooth',
      block: 'center',
    });
  };

  const handleTestOpenView = (v: string) => {
    setView(v as View);
    setServerError('');
    setIsLoading(false);
  };

  const handlePhotoBlockCta = () => {
    void navigate('/trip-builder');
  };

  const handleUnifiedSubmit = async (
    modalView: 'login' | 'register' | 'forgot',
    data: { email: string; password?: string },
  ) => {
    setServerError('');
    setIsLoading(true);
    try {
      setEmail(data.email);
      if (modalView === 'login') {
        await loginRequest(data.email, data.password!);

        const from = location.state?.from;
        const returnTo = from ? `${from.pathname}${from.search ?? ''}${from.hash ?? ''}` : '/';

        closeAuthAt(returnTo);
      } else if (modalView === 'register') {
        await registerRequest({ email: data.email, password: data.password! });
        setView('registration-email-sent');
      } else if (modalView === 'forgot') {
        await forgotPasswordRequest(data.email);
        setView('password-email-sent');
      }
    } catch (err) {
      setServerError(getAuthApiErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const showUnified = view === 'login' || view === 'register' || view === 'forgot';

  return (
    <>
      <Welcome />
      <ScrollTopButton />
      <Choice />
      <Recommendations />
      <Planning onCtaClick={handlePlanningCta} />
      <PersonalSelection sectionRef={personalSelectionRef} />
      <Clients />

      <div className={style.remainingSections}>
        <Choice />
        <Recommendations />
        <Planning />
        <PersonalSelection />
        <Clients />

        <PhotoBlock onClick={handlePhotoBlockCta} />
      </div>

      {showTestMenu && (
        <TestMenuModal
          onOpenView={handleTestOpenView}
          onClose={closeTestMenu}
        />
      )}

      <AnimatePresence mode="wait">
        {showUnified && (
          <motion.div
            key="auth"
            {...fade}
          >
            <UnifiedAuthModal
              initialView={view as 'login' | 'register' | 'forgot'}
              isLoading={isLoading}
              serverError={serverError}
              onClose={closeAuth}
              onClearError={() => setServerError('')}
              onSubmit={handleUnifiedSubmit}
            />
          </motion.div>
        )}

        {view === 'registration-email-sent' && (
          <motion.div
            key="reg-email-sent"
            {...fade}
          >
            <RegistrationEmailSentModal
              email={email}
              isLoading={isLoading}
              serverError={serverError}
              onClose={closeAuth}
            />
          </motion.div>
        )}

        {view === 'password-email-sent' && (
          <motion.div
            key="password-email-sent"
            {...fade}
          >
            <PasswordEmailSentModal
              email={email}
              isLoading={isLoading}
              serverError={serverError}
              onClose={closeAuth}
              setIsLoading={setIsLoading}
              setServerError={setServerError}
            />
          </motion.div>
        )}

        {view === 'registration-success' && (
          <RegistrationSuccessModal
            onClose={closeAuth}
            onProfileClick={() => closeAuthAt('/profile')}
          />
        )}

        {view === 'registration-error' && (
          <RegistrationErrorModal
            onClose={() => {
              setView('none');
              void navigate('/', { replace: true });
            }}
            onRetry={() => {
              setView('register');
              void navigate('/', { replace: true });
            }}
          />
        )}

        {view === 'verification-error' && (
          <VerificationErrorModal
            message="Ссылка недействительна, срок её действия истёк или почта уже подтверждена."
            onClose={closeAuth}
          />
        )}

        {view === 'verify' && (
          <motion.div
            key="verify"
            {...fade}
          >
            <VerifyModal onClose={closeAuth} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default HomePage;
