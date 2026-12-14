import { Icon } from '@iconify/react';
import { useId, useState } from 'react';

import { ChevronRightIcon } from '@/assets/icons';
import Input from '@/shared/ui/base/Input';

import style from './toursfinder.module.scss';

import './variables.css';

const selectFields = [
  { label: 'Кто едет?', placeholder: 'Количество человек' },
  { label: 'Активность', placeholder: 'Например, Сноуборд' },
  { label: 'Даты поездки', placeholder: 'Выберите даты туда/обратно' },
  { label: 'Формат отдыха', placeholder: 'Например, “Фрирайд”' },
  { label: 'Бюджет поездки', placeholder: 'Например, до 20 тыс. руб.' },
  { label: 'Как добираться?', placeholder: 'Например, авиа' },
  { label: 'Нужен ли трансфер?', placeholder: 'Нужен/не нужен' },
];

export const ToursFinder = () => {
  const destinationId = useId();
  const [destination, setDestination] = useState('');

  const selectProps = (key: string, value: string, setValue: (value: string) => void) => ({
    value,
    isOpen: openSelect === key,
    onToggle: () => setOpenSelect((current) => (current === key ? null : key)),
    onChange: (selectedValue: string) => {
      setValue(selectedValue);
      setOpenSelect(null);
    },
  });

  const handleSearch = () => {
    alert('Ищем тур...');
  };

  return (
    <div className={style.toursFinder}>
      <div className={style.input}>
        <label
          className={style.groupTitle}
          htmlFor={destinationId}
        >
          Направление
        </label>
        <Input
          id={destinationId}
          placeholder="Например, Сочи"
          value={destination}
          onChange={setDestination}
          onSubmit={setDestination}
        />
      </div>

      <div className={style.grid}>
        <div className={style.group}>
          <div className={style.groupTitle}>Стиль</div>
          <Select
            options={styleOptions}
            placeholder="Выберите стиль"
            {...selectProps('style', styleTour, setStyleTour)}
          />
        </div>

        <div className={style.group}>
          <div className={style.groupTitle}>Длительность поездки</div>
          <Select
            options={durationOptions}
            placeholder="Длительность поездки"
            {...selectProps('duration', duration, setDuration)}
          />
        </div>

        <div className={style.group}>
          <div className={style.groupTitle}>Активность</div>
          <Select
            options={activityOptions}
            placeholder="Выберите активность"
            {...selectProps('activity', activity, setActivity)}
          />
        </div>

        <div className={style.group}>
          <div className={style.groupTitle}>Бюджет</div>
          <Select
            options={budgetOptions}
            placeholder="Запланируйте бюджет"
            {...selectProps('budget', budget, setBudget)}
          />
        </div>

        <div className={style.group}>
          <div className={style.groupTitle}>Ваш уровень</div>
          <Select
            options={levelOptions}
            placeholder="Ваш уровень"
            {...selectProps('level', level, setLevel)}
          />
        </div>

        <div className={style.group}>
          <div className={style.groupTitle}>Как добираться</div>
          <Select
            options={transportOptions}
            placeholder="Например, “Самолет”"
            {...selectProps('transport', transport, setTransport)}
          />
        </div>
      </div>

      <div className={style.toursFinder__button}>
        <button
          type="button"
          className={style.toursFinder__button__btn}
          onClick={handleSearch}
        >
          <span>Найти мой тур</span>
          <Icon
            icon="material-symbols:arrow-forward-rounded"
            width={28}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};

export default ToursFinder;
