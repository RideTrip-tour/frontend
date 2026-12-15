import { Icon } from '@iconify/react';
import { useId, useState } from 'react';

import Input from '@/shared/ui/base/Input';
import Select from '@/shared/ui/base/Select';

import style from './toursfinder.module.scss';

import './variables.css';

const activityOptions = [
  { value: 'snowboard', label: 'Сноуборд' },
  { value: 'ski', label: 'Лыжи' },
  { value: 'hiking', label: 'Походы' },
];

const budgetOptions = [
  { value: '10000', label: '10.000 ₽' },
  { value: '20000', label: '20.000 ₽' },
  { value: '50000', label: '50.000 ₽' },
];

const levelOptions = [
  { value: 'novice', label: 'Новичок' },
  { value: 'intermediate', label: 'Средний' },
  { value: 'advanced', label: 'Продвинутый' },
];

const styleOptions = [
  { value: 'relax', label: 'Отдых' },
  { value: 'adventure', label: 'Приключения' },
];

const durationOptions = [
  { value: '3-5', label: '3-5 дней' },
  { value: '6-10', label: '6-10 дней' },
];

const transportOptions = [
  { value: 'plane', label: 'Самолет' },
  { value: 'train', label: 'Поезд' },
  { value: 'bus', label: 'Автобус' },
  { value: 'car', label: 'Личный транспорт' },
];

export const ToursFinder = () => {
  const destinationId = useId();
  const [destination, setDestination] = useState('');
  const [activity, setActivity] = useState('');
  const [budget, setBudget] = useState('');
  const [level, setLevel] = useState('');
  const [styleTour, setStyleTour] = useState('');
  const [duration, setDuration] = useState('');
  const [transport, setTransport] = useState('');

  const [openSelect, setOpenSelect] = useState<string | null>(null);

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
          <span>Найти мой идеальный тур</span>
          <Icon
            icon="material-symbols:arrow-forward-rounded"
            width={28}
          />
        </button>
      </div>
    </div>
  );
};

export default ToursFinder;
