import { Icon } from '@iconify/react';

import ChairliftIcon from '@/shared/assets/icons/ChairliftIcon.svg?react';
import FreerideIcon from '@/shared/assets/icons/FreerideIcon.svg?react';
import GondolaIcon from '@/shared/assets/icons/GondolaIcon.svg?react';
import PlaneIcon from '@/shared/assets/icons/PlaneIcon.svg?react';
import SnowparkIcon from '@/shared/assets/icons/SnowparkIcon.svg?react';
import SurfaceLiftIcon from '@/shared/assets/icons/SurfaceLiftIcon.svg?react';

const detailIcons = {
  gondola: GondolaIcon,
  chairlift: ChairliftIcon,
  'surface-lift': SurfaceLiftIcon,
  snowpark: SnowparkIcon,
  freeride: FreerideIcon,
  airport: PlaneIcon,
  family: 'mingcute:baby-fill',
  parking: 'boxicons:taxi-filled',
  close: 'material-symbols:close-rounded',
  arrow: 'material-symbols:arrow-right-rounded',
  elevation: 'at-icons:arrow-double-vertical',
  rental: 'jam:snowboard-f',
  instructor: 'solar:square-academic-cap-bold',
  rescue: 'jam:first-aid-f',
  locker: 'boxicons:luggage-filled',
} as const;

export type ResortDetailsIconName = keyof typeof detailIcons;

export function ResortDetailsIcon({
  name,
  className,
}: Readonly<{ name: ResortDetailsIconName; className?: string }>) {
  const props = { className, 'aria-hidden': true, width: 24, height: 24 };

  const Graphic = detailIcons[name];
  if (typeof Graphic === 'string')
    return (
      <Icon
        icon={Graphic}
        {...props}
      />
    );
  return <Graphic {...props} />;
}
