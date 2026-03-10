import React, { useMemo, useState } from 'react';
import './AdminAnnouncements.css';

const DEPARTMENT_OPTIONS = [
  { value: 'water', label: 'Water Supply' },
  { value: 'electricity', label: 'Electricity' },
  { value: 'sanitation', label: 'Sanitation' },
  { value: 'property-tax', label: 'Property Tax' },
  { value: 'damaged-road', label: 'Damaged Road' },
  { value: 'street-light-issue', label: 'Street Light Issue' }
];

const STATUS_OPTIONS = [
  { value: 'Active', label: 'Active' },
  { value: 'Inactive', label: 'Inactive' }
];

function AdminAnnouncements({ announcements, onCreate, onUpdate }) {
  const [department, setDepartment] = useState(DEPARTMENT_OPTIONS[0].value);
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
    setDepartment(DEPARTMENT_OPTIONS[0].value);
    setTouched({ title: false, message: false });
  };

  const getDepartmentLabel = (value) =>
    DEPARTMENT_OPTIONS.find((d) => d.value === value)?.label || value;

  return (
    <section className="admin-ann-root">
      <div className="admin-ann-header">
        <div>
          <h2 className="admin-ann-title">Manage Announcements</h2>
          <p className="admin-ann-subtitle">
            Create and manage department-wise announcements for citizens.
          </p>
        </div>
      </div>

      <div className="admin-ann-layout">
        <form className="admin-ann-form" onSubmit={handleSubmit}>
          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-dept">
              Department / Category
            </label>
            <select
              id="ann-dept"
              className="admin-ann-input"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              title="Select department/category for this announcement"
            >
              {DEPARTMENT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-title">
              Title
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
              placeholder="Water supply maintenance"
              title="Short title for this announcement"
            />
            {touched.title && !title.trim() && (
              <p className="admin-ann-error">Title is required.</p>
            )}
          </div>

          <div className="admin-ann-field">
            <label className="admin-ann-label" htmlFor="ann-message">
              Message / Description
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
              placeholder="Scheduled maintenance in Sector 12 on 15th March from 10 AM to 4 PM."
              title="Detailed message that citizens will see"
            />
            {touched.message && !message.trim() && (
              <p className="admin-ann-error">Message is required.</p>
            )}
          </div>

          <div className="admin-ann-field admin-ann-inline">
            <div>
              <label className="admin-ann-label" htmlFor="ann-date">
                Date (optional)
              </label>
              <input
                id="ann-date"
                type="date"
                className="admin-ann-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                title="Optional effective date or schedule"
              />
            </div>

            <div>
              <label className="admin-ann-label" htmlFor="ann-status">
                Status
              </label>
              <select
                id="ann-status"
                className="admin-ann-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                title="Mark announcement as Active or Inactive"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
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
              title="Publish this announcement"
            >
              Publish Announcement
            </button>
          </div>
        </form>

        <div className="admin-ann-list-wrapper">
          <h3 className="admin-ann-list-title">Existing Announcements</h3>
          <ul className="admin-ann-list">
            {sortedAnnouncements.length === 0 ? (
              <li className="admin-ann-empty">
                No announcements found. Create your first announcement.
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
                      title="Change status to Active or Inactive"
                    >
                      <select
                        className="admin-ann-status-select"
                        value={a.status}
                        onChange={(e) =>
                          onUpdate(a.id, { status: e.target.value })
                        }
                        title="Update announcement status"
                      >
                        {STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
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

