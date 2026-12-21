import { Icon } from '@iconify/react';
import { useEffect, useState } from 'react';

import style from './scrolltopbutton.module.scss';

interface ScrollTopButtonProps {
  variant?: 'default' | 'mobile';
}

const ScrollTopButton = ({ variant = 'default' }: Readonly<ScrollTopButtonProps>) => {
  const isMobile = variant === 'mobile';
  const [hasScrolled, setHasScrolled] = useState(
    () => isMobile && typeof window !== 'undefined' && window.scrollY > 0,
  );

  useEffect(() => {
    if (!isMobile) return;

    function handleScroll() {
      setHasScrolled(window.scrollY > 0);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  if (isMobile && !hasScrolled) return null;

  const handleClick = () => {
    const reduceMotion = isMobile && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  return (
    <button
      type="button"
      className={
        isMobile ? `${style.scrollTopButton} ${style.mobileScrollTopButton}` : style.scrollTopButton
      }
      onClick={handleClick}
      aria-label="Наверх"
    >
      <Icon icon="iconamoon:arrow-up-2" />
    </button>
  );
};

export default ScrollTopButton;
