import ScrollTopButton from '@/components/layout/ScrollTopButton';
import BackLink from '@/shared/ui/base/BackLink';
import PageContent from '@/shared/ui/page/PageContent';

import AccountBlock from './AccountBlock';
import DocumentsBlock from './DocumentsBlock';
import NotificationsBlock from './NotificationsBlock';
import PrivacyBlock from './PrivacyBlock';
import SecurityBlock from './SecurityBlock';

import style from './profilesettingspage.module.scss';

import './variables.css';

function ProfileSettingsPage() {
  return (
    <div className={style.profilesettingspage}>
      <PageContent className={style.profilesettingspage__container}>
        <div className={style.profilesettingspage__header}>
          <BackLink
            text="К профилю"
            to="/profile"
            className={style.profilesettingspage__backLink}
          />
          <div className={style.profilesettingspage__title}>Настройки</div>
        </div>
        <div className={style.profilesettingspage__content}>
          <SecurityBlock />
          <NotificationsBlock />
          <PrivacyBlock />
          <DocumentsBlock />
          <AccountBlock />
        </div>
      </PageContent>
      <ScrollTopButton variant="mobile" />
    </div>
  );
}

export default ProfileSettingsPage;
