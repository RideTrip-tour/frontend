import ToursFinder from '@/shared/ui/compose/ToursFinder';

import style from './personalselection.module.scss';

function PersonalSelection() {
  return (
    <section className={style.personalselection}>
      <h2 className={style.personalselection__title}>Учитываем каждую мелочь</h2>
      <p className={style.personalselection__text}>
        Даже если заполните не всё - покажем самое лучшее.
      </p>
      <div className={style.personalselection__selects}>
        <ToursFinder />
      </div>
    </section>
  );
}

export default PersonalSelection;
