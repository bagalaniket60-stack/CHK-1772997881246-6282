import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './Header.css';

const LANGUAGES = [
  { code: 'en', labelKey: 'languageEnglish' },
  { code: 'hi', labelKey: 'languageHindi' },
  { code: 'mr', labelKey: 'languageMarathi' }
];

function Header({ searchQuery, onSearchChange }) {
  const { t, i18n } = useTranslation();
  const [isLangOpen, setIsLangOpen] = useState(false);
  const menuRef = useRef(null);

  const currentLang = LANGUAGES.find((l) => l.code === i18n.language) || LANGUAGES[0];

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

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    setIsLangOpen(false);
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="header-logo">
          <span className="header-logo-icon">🏛️</span>
        </div>
        <div className="header-title-group">
          <h1 className="header-title">{t('appTitle')}</h1>
          <p className="header-subtitle">{t('appSubtitle')}</p>
        </div>
      </div>

      <div className="header-center">
        <input
          className="header-search"
          type="text"
          placeholder={t('searchPlaceholder')}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="header-right">
        <button
          className="header-icon-button"
          aria-label="Notifications"
          title={t('tooltipNotifications')}
        >
          <span className="header-notification-dot" />
          🔔
        </button>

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
            <span className="lang-abbr">{currentLang.code.toUpperCase()}</span>
            <span className={`lang-arrow ${isLangOpen ? 'open' : ''}`}>▾</span>
          </button>

          {isLangOpen && (
            <div className="lang-menu" role="menu">
              {LANGUAGES.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitem"
                  className={`lang-option ${
                    i18n.language === opt.code ? 'selected' : ''
                  }`}
                  onClick={() => handleLanguageChange(opt.code)}
                >
                  <span className="lang-option-label">{t(opt.labelKey)}</span>
                  <span className="lang-option-abbr">{opt.code.toUpperCase()}</span>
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
            <span className="header-profile-label">{t('headerProfileHi')}</span>
            <span className="header-profile-name">{t('headerProfileName')}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
