import clsx from 'clsx';

import style from './inforow.module.scss';

import './variables.css';

interface InfoRowProps {
  label: string;
  value: string;
  actionText?: string;
  onAction?: () => void;
  compact?: boolean;
}

const InfoRow = ({ label, value, actionText, onAction, compact }: InfoRowProps) => {
  return (
    <div className={clsx(style.inforow, compact && style.inforow_compact)}>
      <div className={style.inforow__label}>{label}</div>
      <div className={style.inforow__content}>
        <div className={style.inforow__value}>{value}</div>
        {actionText && (
          <button
            type="button"
            className={style.inforow__action}
            onClick={onAction}
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};

export default InfoRow;
