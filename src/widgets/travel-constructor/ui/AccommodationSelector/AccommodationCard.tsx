import clsx from 'clsx';
import { useState } from 'react';

import { HotelIcon, LikeIcon, LikeFilledIcon } from '@/assets/icons/constructor';
import type { AccommodationOption } from '@/entities/accommodation';
import { priceFormatter } from '@/widgets/travel-constructor/lib/formatters';

import styles from './AccommodationSelector.module.scss';

interface AccommodationCardProps {
  option: AccommodationOption;
  isSelected: boolean;
  onSelect: (option: AccommodationOption) => void;
}

export function AccommodationCard({
  option,
  isSelected,
  onSelect,
}: Readonly<AccommodationCardProps>) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [failedImage, setFailedImage] = useState<string>();
  const price = option.offerPrice?.value ?? option.pricePerNight;
  const currency = option.offerPrice ? option.offerPrice.currency : 'RUB';
  const currencyLabel = currency === 'RUB' ? '₽' : currency;

  return (
    <article
      className={clsx(styles.card, {
        [styles.cardSelected]: isSelected,
      })}
    >
      <div className={styles.imageWrapper}>
        {option.image && option.image !== failedImage ? (
          <img
            alt={option.imageAlt}
            className={styles.image}
            onError={() => setFailedImage(option.image)}
            src={option.image}
          />
        ) : (
          <div
            aria-label="Фото недоступно"
            className={`${styles.image} ${styles.imagePlaceholder}`}
            role="img"
          >
            <HotelIcon aria-hidden="true" />
          </div>
        )}

        <button
          aria-label={
            isFavorite
              ? `Удалить ${option.name} из избранного`
              : `Добавить ${option.name} в избранное`
          }
          aria-pressed={isFavorite}
          className={clsx(styles.favoriteButton, {
            [styles.favoriteButtonActive]: isFavorite,
          })}
          onClick={() => setIsFavorite((prev) => !prev)}
          type="button"
        >
          {isFavorite ? <LikeFilledIcon /> : <LikeIcon />}
        </button>
      </div>

      <div className={styles.cardContent}>
        <h4 className={styles.cardTitle}>
          {option.name}

          <p className={styles.rating}>
            <span
              aria-hidden="true"
              className={styles.star}
            >
              ★
            </span>
            <strong>{option.rating?.toFixed(2) ?? '—'}</strong>
            <span className={styles.count}>{option.reviews} отзывов</span>
          </p>
        </h4>

        <p className={styles.location}>{option.location}</p>

        <div className={styles.badges}>
          {option.badges.map((badge) => (
            <span
              className={styles.badge}
              key={badge}
            >
              {badge}
            </span>
          ))}
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>
            {price === null ? (
              <span>Цена уточняется</span>
            ) : (
              <strong>
                {priceFormatter.format(price)}
                {currencyLabel ? ` ${currencyLabel}` : ''}
              </strong>
            )}
          </div>

          <button
            aria-pressed={isSelected}
            className={clsx(styles.selectButton, {
              [styles.selectButtonSelected]: isSelected,
            })}
            onClick={() => onSelect(option)}
            type="button"
          >
            {isSelected ? 'Выбрано' : 'Выбрать'}
          </button>
        </div>
      </div>
    </article>
  );
}
