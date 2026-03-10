import React from 'react';
import './Header.css';

// Header with logo, search, notifications and user profile
function Header({ searchQuery, onSearchChange }) {
  return (
    <header className="header">
      {/* Left section: logo and title */}
      <div className="header-left">
        <div className="header-logo">
          <span className="header-logo-icon">🏛️</span>
        </div>
        <div className="header-title-group">
          <h1 className="header-title">Smart Governance Portal</h1>
          <p className="header-subtitle">Citizen Services Dashboard</p>
        </div>
      </div>

      {/* Center: search bar */}
      <div className="header-center">
        <input
          className="header-search"
          type="text"
          placeholder="Search services or locations..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Right: notification icon and user profile */}
      <div className="header-right">
        <button
          className="header-icon-button"
          aria-label="Notifications"
          title="View notifications"
        >
          <span className="header-notification-dot" />
          🔔
        </button>

        <div
          className="header-profile"
          role="button"
          tabIndex={0}
          title="View profile"
        >
          <div className="header-avatar">J</div>
          <div className="header-profile-text">
            <span className="header-profile-label">Hi,</span>
            <span className="header-profile-name">John</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

