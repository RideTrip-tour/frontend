import { SkillLevelIcon } from '@/assets/icons';
import AdvantageCard from '@/shared/ui/base/AdvantageCard';

import style from './choice.module.scss';

function Choice() {
  return (
    <section className={style.choice}>
      <div className={style.choice__header}>
        <h2 className={style.choice__title}>Собраться легко</h2>
        <p className={style.choice__subtitle}>
          Проверим цены, покажем отели, расскажем что делать с трансфером
        </p>
      </div>

      <div className={style.choice__content}>
        <div className={style.choice__col}>
          <AdvantageCard
            icon="gravity-ui:list-timeline"
            iconScale={0.6}
            title="Три шага до поездки"
            text={'Решите где, когда и чем займётесь - мы найдём\nвсё остальное.'}
          />
          <AdvantageCard
            icon="tabler:clock"
            iconScale={0.975}
            title="Всё в одном месте"
            text={'Билеты, отель, трансфер и активности\nбез прыжков между сайтами.'}
          />
          <AdvantageCard
            icon={SkillLevelIcon}
            title="Подбор по уровню"
            text="Подскажем варианты, где будет комфортно."
          />
        </div>

        <img
          src="/assets/images/pages/home/choice-photo.webp"
          className={style.choice__photo}
          alt="Два туриста на горной тропе"
          width={473}
          height={720}
          loading="lazy"
        />

        <div className={style.choice__col}>
          <AdvantageCard
            icon="streamline-sharp:zoom-document-solid"
            iconScale={0.55}
            title="Без неожиданностей"
            text={'Вы сразу видите из чего состоит поездка.\nБез звёздочек и мелкого шрифта.'}
          />
          <AdvantageCard
            icon="famicons:people"
            iconScale={0.525}
            title="Отзывы без прикрас"
            text={'Узнайте что говорят люди, которые уже\nсобирали поездки у нас.'}
          />
          <AdvantageCard
            icon="boxicons:taxi-filled"
            title="Трансфер и логистика"
            text={'Покажем как добраться, расскажем\nчто взять с собой.'}
          />
        </div>
      </div>
    </section>
  );
}

export default Choice;
