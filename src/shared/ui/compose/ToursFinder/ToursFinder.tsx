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

  const handleSearch = () => {
    alert('Ищем тур...');
  };

  return (
    <div className={style.toursFinder}>
      <div className={style.grid}>
        <div className={style.group}>
          <label
            className={style.groupTitle}
            htmlFor={destinationId}
          >
            Направление
          </label>
          <Input
            id={destinationId}
            controlClassName={style.control}
            placeholder="Например, регион или курорт"
            value={destination}
            onChange={setDestination}
            onSubmit={setDestination}
          />
        </div>

        {selectFields.map(({ label, placeholder }) => (
          <div
            key={label}
            className={style.group}
          >
            <div className={style.groupTitle}>{label}</div>
            <button
              type="button"
              className={`${style.control} ${style.select}`}
              aria-label={label}
              aria-expanded={false}
              disabled
            >
              <span>{placeholder}</span>
              <ChevronRightIcon
                width={24}
                height={24}
                aria-hidden="true"
              />
            </button>
          </div>
        ))}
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
