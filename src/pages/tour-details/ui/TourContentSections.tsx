import { Icon } from '@iconify/react';
import type { ReactNode } from 'react';

import { HotelIcon, MountainRoadIcon } from '@/assets/icons/constructor';
import { ResortDetailsIcon, ResortTrailBreakdown, type Resort } from '@/entities/resort';
import type { TourOverview } from '@/entities/tour/model/details';
import type { TourReview } from '@/entities/tour/model/reviews';
import { TripSection } from '@/entities/trip';
import PlaneIcon from '@/shared/assets/icons/PlaneIcon.svg?react';
import ReviewBigCard from '@/shared/ui/compose/ReviewBigCard';
import { SkillsLevel } from '@/shared/ui/SkillsLevel';
import ReviewSlider from '@/widgets/reviews/ui/ReviewSlider';

import styles from './TourContentSections.module.scss';

const includedIcons: Record<TourOverview['included'][number]['icon'], ReactNode> = {
  flight: <PlaneIcon aria-hidden="true" />,
  hotel: <Icon icon="ri:hotel-fill" />,
  pass: <Icon icon="f7:ticket-fill" />,
  transfer: <Icon icon="boxicons:taxi-filled" />,
  rental: <ResortDetailsIcon name="rental" />,
};

function Tags({ title, entries }: Readonly<{ title: string; entries?: readonly string[] }>) {
  if (!entries?.length) return null;
  return (
    <div className={styles.block}>
      <h3>{title}</h3>
      <ul className={styles.tags}>
        {entries.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ul>
    </div>
  );
}

export function TourOverviewSection({ overview }: Readonly<{ overview: TourOverview }>) {
  return (
    <TripSection
      title="О туре"
      icon={<Icon icon="material-symbols:info-rounded" />}
      divider={false}
      className={styles.section}
    >
      <p className={styles.description}>{overview.description.join('\n')}</p>
      <dl className={styles.facts}>
        <div>
          <dt>Уровень катания</dt>
          <dd>
            <SkillsLevel
              level={overview.level}
              label={overview.levelLabel}
            />
          </dd>
        </div>
        <div>
          <dt>Длительность</dt>
          <dd>{overview.duration}</dd>
          <dd className={styles.note}>{overview.datesLabel}</dd>
        </div>
        <div>
          <dt>Состав</dt>
          <dd>{overview.groupLabel}</dd>
          {overview.ageLabel && <dd className={styles.note}>{overview.ageLabel}</dd>}
        </div>
      </dl>
      {overview.included.length > 0 && (
        <div className={styles.block}>
          <h3>Что включено</h3>
          <ul className={styles.included}>
            {overview.included.map(({ id, icon, text }) => (
              <li key={id}>
                {includedIcons[icon]}
                {text}
              </li>
            ))}
          </ul>
        </div>
      )}
      {overview.audience.length > 0 && (
        <div className={styles.block}>
          <h3>Кому подойдёт</h3>
          <ul className={styles.audience}>
            {overview.audience.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      )}
    </TripSection>
  );
}

const numberFormatter = new Intl.NumberFormat('ru-RU');
const pluralRules = new Intl.PluralRules('ru-RU');
const trailWords: Record<string, string> = { one: 'трасса', few: 'трассы', many: 'трасс' };

export function ResortTrailSection({ resort }: Readonly<{ resort: Resort }>) {
  const { details } = resort;
  const features = [
    details.hasFreeride && 'Зоны фрирайда',
    details.hasSnowpark && 'Сноупарк',
    details.hasNightSkiing && 'Ночное катание',
  ].filter((item): item is string => typeof item === 'string');
  return (
    <TripSection
      title="Трассы"
      icon={<MountainRoadIcon viewBox="0 0 54 54" />}
      className={styles.section}
    >
      <dl className={styles.facts}>
        <div>
          <dt>Всего трасс</dt>
          <dd>
            <strong>
              {numberFormatter.format(resort.totalTrails)}{' '}
              {trailWords[pluralRules.select(resort.totalTrails)] ?? 'трасс'}
            </strong>
            {details.trailLengthKm != null &&
              ` • ${numberFormatter.format(details.trailLengthKm)} км`}
          </dd>
        </div>
        <div>
          <dt>Высота</dt>
          <dd>
            {numberFormatter.format(resort.minElevation)} –{' '}
            {numberFormatter.format(resort.maxElevation)} м
          </dd>
        </div>
      </dl>
      <div className={styles.block}>
        <ResortTrailBreakdown counts={details.trailCounts} />
      </div>
      <Tags
        title="Дополнительно"
        entries={features}
      />
      {(details.airport || details.directions) && (
        <p className={styles.directions}>
          <strong>Как добраться:</strong>{' '}
          {details.airport &&
            `Аэропорт ${details.airport.name}, около ${details.airport.distanceKm} км. `}
          {details.directions}
        </p>
      )}
    </TripSection>
  );
}

function formatFacilityValue(value: number | boolean): number | string {
  if (typeof value === 'number') return value;
  return value ? 'есть' : 'нет';
}

export function ResortInfrastructureSection({ resort }: Readonly<{ resort: Resort }>) {
  const { details } = resort;
  const facilities = [
    { icon: 'gondola', label: 'Гондольные', value: details.lifts.gondola },
    { icon: 'chairlift', label: 'Кресельные', value: details.lifts.chair },
    { icon: 'surface-lift', label: 'Бугельные', value: details.lifts.surface },
    { icon: 'rental', label: 'Пункты проката', value: details.rentalLocations },
    { icon: 'instructor', label: 'Служба инструкторов', value: details.hasInstructors },
    { icon: 'rescue', label: 'Служба спасения', value: details.hasRescueService },
    { icon: 'locker', label: 'Камеры хранения', value: details.hasLockers },
    { icon: 'parking', label: 'Парковка', value: details.hasParking },
  ] as const;
  return (
    <TripSection
      title="Инфраструктура"
      icon={<HotelIcon />}
      className={styles.section}
    >
      <ul className={styles.facilities}>
        {facilities.map(({ icon, label, value }) => {
          if (value == null) return null;
          return (
            <li key={icon}>
              <ResortDetailsIcon name={icon} />
              {label} — {formatFacilityValue(value)}
            </li>
          );
        })}
      </ul>
      <Tags
        title="Доступность"
        entries={details.accessibility}
      />
      <Tags
        title="Дополнительные развлечения"
        entries={resort.amenities}
      />
    </TripSection>
  );
}

export function TourReviewsSection({ reviews }: Readonly<{ reviews?: readonly TourReview[] }>) {
  if (!reviews?.length) return null;
  return (
    <TripSection
      title="Отзывы"
      icon={<Icon icon="material-symbols-light:rate-review-rounded" />}
      className={styles.section}
    >
      <ReviewSlider
        edgePadding={0}
        items={reviews.map((review) => (
          <ReviewBigCard
            key={review.id}
            {...review}
          />
        ))}
      />
    </TripSection>
  );
}
