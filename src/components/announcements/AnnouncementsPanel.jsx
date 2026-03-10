import React from 'react';
import './AnnouncementsPanel.css';
import Card from '../common/Card';
import AnnouncementList from './AnnouncementList';

// Panel that displays recent announcements on the citizen dashboard
function AnnouncementsPanel({ t, announcements, services }) {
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

