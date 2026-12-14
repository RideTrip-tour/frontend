import type { Ref } from 'react';

import ToursFinder from '@/shared/ui/compose/ToursFinder';

import style from './personalselection.module.scss';

interface PersonalSelectionProps {
  sectionRef: Ref<HTMLDivElement>;
}

function PersonalSelection({ sectionRef }: PersonalSelectionProps) {
  return (
    <>
      <div
        ref={sectionRef}
        className={style.personalselection}
      >
        <div className={style.personalselection__title}>
          <div className={style.personalselection__title_small}>Учитываем каждую мелочь</div>
        </div>
        <div className={style.personalselection__text}>
          Даже если заполните не всё - покажем самое лучшее.
        </div>
        <div className={style.personalselection__selects}>
          <ToursFinder />
        </div>
      </div>
    </section>
  );
}

export default PersonalSelection;
