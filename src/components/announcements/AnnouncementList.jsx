import React from 'react';
import { useTranslation } from 'react-i18next';
import './AnnouncementList.css';

function AnnouncementList({ announcements, services }) {
  const { t } = useTranslation();

  const getDepartmentLabel = (department) => {
    const svc = services.find(
      (s) => s.id === department || s.name === department
    );
    if (svc) return t(`services.${svc.id}.name`);
    return department;
  };

  const isNew = (a) => a.status === 'Active';

  if (!announcements || announcements.length === 0) {
    return (
      <p className="ann-empty">
        {t('annEmpty')}
      </p>
    );
  }

  return (
    <ul className="ann-list">
      {announcements.map((a) => (
        <li
          key={a.id}
          className={`ann-item ${isNew(a) ? 'ann-item-new' : ''}`}
          role="button"
          tabIndex={0}
          title={t('announcementTooltip')}
        >
          <div className="ann-item-header">
            <span className="ann-dept">{getDepartmentLabel(a.department)}</span>
            {isNew(a) && <span className="ann-chip">{t('announcementNewChip')}</span>}
          </div>
          <h3 className="ann-title">{a.title}</h3>
          <p className="ann-message">{a.message}</p>
          <p className="ann-meta">
            {a.date && <span>{a.date}</span>}
            {!a.date && <span>{t('annMetaFallback')}</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default AnnouncementList;
