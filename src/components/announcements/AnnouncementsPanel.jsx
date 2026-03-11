import React from 'react';
import { useTranslation } from 'react-i18next';
import './AnnouncementsPanel.css';
import Card from '../common/Card';
import AnnouncementList from './AnnouncementList';

function AnnouncementsPanel({ announcements, services }) {
  const { t } = useTranslation();

  return (
    <Card
      title={t('announcementsTitle')}
      subtitle={t('announcementsSubtitle')}
      className="announcements-card"
    >
      <AnnouncementList announcements={announcements} services={services} />
    </Card>
  );
}

export default AnnouncementsPanel;
