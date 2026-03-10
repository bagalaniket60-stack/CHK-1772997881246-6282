import React from 'react';
import './AnnouncementList.css';

function AnnouncementList({ announcements, services }) {
  const getDepartmentLabel = (department) => {
    const svc = services.find((s) => s.id === department);
    return svc?.name || department;
  };

  const isNew = (a) => a.status === 'Active';

  if (!announcements || announcements.length === 0) {
    return (
      <p className="ann-empty">
        No announcements at the moment. New updates will appear here.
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
          title="Click to read full announcement"
        >
          <div className="ann-item-header">
            <span className="ann-dept">{getDepartmentLabel(a.department)}</span>
            {isNew(a) && <span className="ann-chip">New</span>}
          </div>
          <h3 className="ann-title">{a.title}</h3>
          <p className="ann-message">{a.message}</p>
          <p className="ann-meta">
            {a.date && <span>{a.date}</span>}
            {!a.date && <span>Announcement</span>}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default AnnouncementList;

