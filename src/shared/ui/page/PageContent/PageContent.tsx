import type { ReactNode } from 'react';

import style from './pagecontent.module.scss';

interface PageContentProps {
  children: ReactNode;
  className?: string;
}

function PageContent({ children, className }: PageContentProps) {
  return <div className={[style.pagecontent, className].filter(Boolean).join(' ')}>{children}</div>;
}

export default PageContent;
