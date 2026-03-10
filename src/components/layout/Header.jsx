import React, { useMemo, useRef, useState, useEffect } from 'react';
import './Header.css';

// Header with logo, search, notifications and user profile
function Header({
  t,
  languages,
  language,
  onLanguageChange,
  searchQuery,
  onSearchChange
}) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const menuRef = useRef(null);

  const currentLang = useMemo(() => {
    return languages.find((l) => l.code === language) || languages[0];
  }, [languages, language]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header">
      {/* Left section: logo and title */}
      <div className="header-left">
        <div className="header-logo">
          <span className="header-logo-icon">🏛️</span>
        </div>
        <div className="header-title-group">
          <h1 className="header-title">{t('appTitle')}</h1>
          <p className="header-subtitle">{t('appSubtitle')}</p>
        </div>
      </div>

      {/* Center: search bar */}
      <div className="header-center">
        <input
          className="header-search"
          type="text"
          placeholder={t('searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Right: notification icon and user profile */}
      <div className="header-right">
        <button
          className="header-icon-button"
          aria-label="Notifications"
          title={t('tooltipNotifications')}
        >
          <span className="header-notification-dot" />
          🔔
        </button>

        {/* Language dropdown */}
        <div className="lang-dropdown" ref={menuRef}>
          <button
            type="button"
            className="lang-button"
            aria-label="Select Language"
            aria-haspopup="menu"
            aria-expanded={isLangOpen}
            onClick={() => setIsLangOpen((v) => !v)}
            title={t('tooltipSelectLanguage')}
          >
            <span className="lang-globe">🌐</span>
            <span className="lang-abbr">{currentLang.abbr}</span>
            <span className={`lang-arrow ${isLangOpen ? 'open' : ''}`}>▾</span>
          </button>

          {isLangOpen && (
            <div className="lang-menu" role="menu">
              {languages.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitem"
                  className={`lang-option ${
                    opt.code === language ? 'selected' : ''
                  }`}
                  onClick={() => {
                    onLanguageChange(opt.code);
                    setIsLangOpen(false);
                  }}
                >
                  <span className="lang-option-label">{opt.label}</span>
                  <span className="lang-option-abbr">{opt.abbr}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          className="header-profile"
          role="button"
          tabIndex={0}
          title={t('tooltipProfile')}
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

