import Steps from '@/shared/ui/base/Steps';

import style from './planning.module.scss';

interface PlanningProps {
  onCtaClick: () => void;
}

function Planning({ onCtaClick }: PlanningProps) {
  return (
    <section className={style.planning}>
      <div className={style.planning__inner}>
        <div className={style.planning__content}>
          <div className={style.planning__header}>
            <h2 className={style.planning__title}>Всего три шага отделяют вас от поездки</h2>
            <p className={style.planning__text}>Рассказываем, как это работает.</p>
          </div>

          <Steps
            steps={{
              1: {
                title: 'Выберите активность и уровень подготовки',
                text: 'Лыжи или сноуборд, новичок или профи',
              },
              2: {
                title: 'Уточните детали',
                text: 'Даты, бюджет, транспорт и трансфер',
              },
              3: {
                title: 'Получите варианты',
                text: 'Цены, маршруты, отели и отзывы',
              },
            }}
            onCtaClick={onCtaClick}
          />
        </div>
      </div>
    </section>
  );
}

export default Planning;
