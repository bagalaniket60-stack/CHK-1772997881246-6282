import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './AdminAnnouncements.css';

const DEPARTMENT_KEYS = [
  'water',
  'electricity',
  'sanitation',
  'property-tax',
  'damaged-road',
  'street-light-issue'
];

const STATUS_OPTIONS = [
  { value: 'Active', labelKey: 'statusActive' },
  { value: 'Inactive', labelKey: 'statusInactive' }
];

function AdminAnnouncements({ announcements, onCreate, onUpdate }) {
  const { t } = useTranslation();
  const [department, setDepartment] = useState(DEPARTMENT_KEYS[0]);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('Active');

  const [touched, setTouched] = useState({
    title: false,
    message: false
  });

  const isValid = title.trim() && message.trim();

  const sortedAnnouncements = useMemo(() => {
    return announcements
      .slice()
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  }, [announcements]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ title: true, message: true });
    if (!isValid) return;

    const today = new Date().toISOString().slice(0, 10);
    const effectiveDate = date || today;

    onCreate({
      department,
      title: title.trim(),
      message: message.trim(),
      date: effectiveDate,
      status
    });

    setTitle('');
    setMessage('');
    setDate('');
    setStatus('Active');
    setDepartment(DEPARTMENT_KEYS[0]);
    setTouched({ title: false, message: false });
  };

  const getDepartmentLabel = (value) => {
    if (DEPARTMENT_KEYS.includes(value)) return t(`services.${value}.name`);
    return value;
  };

  return (
    <section className="admin-ann-root">
      <div className="admin-ann-header">
        <div>
          <h2 className="admin-ann-title">{t('adminManageAnnouncements')}</h2>
          <p className="admin-ann-subtitle">
            {t('adminAnnouncementsSubtitle')}
          </p>
        </div>
      </div>

      <div className="admin-ann-layout">
        <form className="admin-ann-form" onSubmit={handleSubmit}>
          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-dept">
              {t('adminAnnDeptLabel')}
            </label>
            <select
              id="ann-dept"
              className="admin-ann-input"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              title={t('adminAnnDeptTitle')}
            >
              {DEPARTMENT_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(`services.${key}.name`)}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-title">
              {t('adminAnnTitleLabel')}
            </label>
            <input
              id="ann-title"
              type="text"
              className="admin-ann-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() =>
                setTouched((prev) => ({ ...prev, title: true }))
              }
              placeholder={t('adminAnnTitlePlaceholder')}
              title={t('adminAnnTitleFieldTitle')}
            />
            {touched.title && !title.trim() && (
              <p className="admin-ann-error">{t('adminTitleRequired')}</p>
            )}
          </div>

          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-message">
              {t('adminAnnMessageLabel')}
            </label>
            <textarea
              id="ann-message"
              className="admin-ann-input admin-ann-textarea"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={() =>
                setTouched((prev) => ({ ...prev, message: true }))
              }
              placeholder={t('adminAnnMessagePlaceholder')}
              title={t('adminAnnMessageTitle')}
            />
            {touched.message && !message.trim() && (
              <p className="admin-ann-error">{t('adminMessageRequired')}</p>
            )}
          </div>

          <div className="admin-ann-field admin-ann-inline">
            <div>
              <label className="admin-ann-label" htmlFor="ann-date">
                {t('adminAnnDateLabel')}
              </label>
              <input
                id="ann-date"
                type="date"
                className="admin-ann-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                title={t('adminAnnDateTitle')}
              />
            </div>

            <div>
              <label className="admin-ann-label" htmlFor="ann-status">
                {t('adminAnnStatusLabel')}
              </label>
              <select
                id="ann-status"
                className="admin-ann-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                title={t('adminAnnStatusTitle')}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {t(opt.labelKey)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="admin-ann-actions">
            <button
              type="submit"
              className="admin-ann-submit"
              disabled={!isValid}
              title={t('adminPublishTitle')}
            >
              {t('adminPublishButton')}
            </button>
          </div>
        </form>

        <div className="admin-ann-list-wrapper">
          <h3 className="admin-ann-list-title">{t('adminExistingAnnouncements')}</h3>
          <ul className="admin-ann-list">
            {sortedAnnouncements.length === 0 ? (
              <li className="admin-ann-empty">
                {t('adminNoAnnouncementsFound')}
              </li>
            ) : (
              sortedAnnouncements.map((a) => (
                <li key={a.id} className="admin-ann-item">
                  <div className="admin-ann-item-header">
                    <span className="admin-ann-item-title">{a.title}</span>
                    <span
                      className={`admin-ann-status-chip ${
                        a.status === 'Active'
                          ? 'admin-ann-status-active'
                          : 'admin-ann-status-expired'
                      }`}
                      title={t('adminChangeStatusTitle')}
                    >
                      <select
                        className="admin-ann-status-select"
                        value={a.status}
                        onChange={(e) =>
                          onUpdate(a.id, { status: e.target.value })
                        }
                        title={t('adminUpdateAnnouncementStatus')}
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {t(opt.labelKey)}
                          </option>
                        ))}
                      </select>
                    </span>
                  </div>
                  <p className="admin-ann-item-meta">
                    <span>{getDepartmentLabel(a.department)}</span>
                    {a.date && <span>• {a.date}</span>}
                  </p>
                  <p className="admin-ann-item-message">{a.message}</p>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AdminAnnouncements;
