import { useNavigate } from 'react-router';

import IconSelect from '@/shared/ui/base/IconSelect';
import { Button } from '@/shared/ui/Button';

import style from './welcome.module.scss';

function Welcome() {
  const navigate = useNavigate();

  const handleSearch = () => {
    void navigate('/trip-builder');
  };

  return (
    <section className={style.welcome}>
      <h1 className={style.welcome__text}>
        <span className={style.welcome__text_medium}>До поездки осталось</span>{' '}
        <span className={style.welcome__text_large}>три шага</span>
      </h1>
      <div className={style.welcome__search}>
        <IconSelect
          text="Чем займёмся?"
          placeholder="Например, “Сноуборд”"
          icon="ic:round-directions-run"
          iconColor="var(--color-green)"
          iconBg="rgb(60 179 113 / 10%)"
        />

        <IconSelect
          text="Где?"
          placeholder="Выберите направление"
          icon="weui:location-filled"
          iconColor="var(--color-blue-dark-1)"
          iconBg="var(--color-blue-dark-1-10)"
        />

        <IconSelect
          text="Когда?"
          placeholder="Выберите даты"
          icon="lets-icons:date-fill"
          iconColor="var(--color-orange)"
          iconBg="rgb(255 138 0 / 10%)"
        />

        <Button
          className={style.welcome__search_button}
          onClick={handleSearch}
          text="Поехали"
          variant="secondary"
          icon="material-symbols:arrow-forward-rounded"
        />
      </div>
    </section>
  );
}

export default Welcome;
