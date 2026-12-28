import { Icon } from '@iconify/react';
import type { ComponentType, SVGProps } from 'react';

import style from './advantagecard.module.scss';

import './variables.css';

interface AdvantageCardProps {
  icon: string | ComponentType<SVGProps<SVGSVGElement>>;
  iconScale?: number;
  title: string;
  text: string;
}

const AdvantageCard = ({ icon: CardIcon, iconScale, title, text }: AdvantageCardProps) => {
  const iconProps = {
    width: 40,
    height: 40,
    className: style.advantagecard__icon,
    style: { scale: iconScale },
  };

  return (
    <div className={style.advantagecard}>
      <div
        className={style.advantagecard__iconWrap}
        aria-hidden="true"
      >
        {typeof CardIcon === 'string' ? (
          <Icon
            icon={CardIcon}
            {...iconProps}
          />
        ) : (
          <CardIcon {...iconProps} />
        )}
      </div>

      <h3 className={style.advantagecard__title}>{title}</h3>

      <p className={style.advantagecard__text}>{text}</p>
    </div>
  );
};

export default AdvantageCard;
