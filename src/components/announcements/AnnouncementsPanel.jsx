import React from 'react';
import './AnnouncementsPanel.css';
import Card from '../common/Card';

// Panel that displays recent announcements
function AnnouncementsPanel({ announcements }) {
  return (
    <Card
      title="Announcements"
      subtitle="Latest updates from your municipal corporation"
      className="announcements-card"
    >
      <ul className="announcements-list">
        {announcements.map((item) => (
          <li
            key={item.id}
            className="announcements-item"
            role="button"
            tabIndex={0}
            title="Click to read full announcement"
          >
            <div className="announcements-item-header">
              <span className="announcements-category">{item.category}</span>
              <span className="announcements-chip">New</span>
            </div>
            <h3 className="announcements-title">{item.title}</h3>
            <p className="announcements-description">{item.description}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default AnnouncementsPanel;

