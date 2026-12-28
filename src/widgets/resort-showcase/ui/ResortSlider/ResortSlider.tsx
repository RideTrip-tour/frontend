import type { ReactElement } from 'react';

import { HorizontalCarousel } from '@/shared/ui/HorizontalCarousel';
import { IconButton } from '@/shared/ui/IconButton';

import style from './resortslider.module.scss';

interface ResortSliderProps {
  windowWidth?: number;
  className?: string;
  items: ReactElement[];
}

export const ResortSlider = ({ windowWidth = 1440, className, items }: ResortSliderProps) => {
  const rootClassName = [style.resortsliderWrapper, className].filter(Boolean).join(' ');

  return (
    <HorizontalCarousel
      items={items}
      windowWidth={windowWidth}
      gap="clamp(12px, 2vw, 24px)"
      edgePadding={24}
      scrollable
      className={rootClassName}
      renderControls={({ onPrevious, onNext, previousDisabled, nextDisabled, progress }) => (
        <div className={style.resortslider__controls}>
          <div className={style.resortslider__buttons}>
            <IconButton
              icon="iconamoon:arrow-left-2"
              variant="pagination"
              className={style.resortslider__button}
              ariaLabel="Предыдущий курорт"
              onClick={onPrevious}
              disabled={previousDisabled}
            />

            <div className={style.resortslider__progressWrap}>
              <div
                className={style.resortslider__progressFill}
                style={{ width: `${progress}%` }}
              />
            </div>

            <IconButton
              icon="iconamoon:arrow-right-2"
              variant="pagination"
              ariaLabel="Следующий курорт"
              className={style.resortslider__button}
              onClick={onNext}
              disabled={nextDisabled}
            />
          </div>
        </div>
      )}
    />
  );
};
