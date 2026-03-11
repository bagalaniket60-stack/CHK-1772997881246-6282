import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import './AdminDashboard.css';
import DepartmentRequests from './DepartmentRequests';
import AdminAnnouncements from './AdminAnnouncements';

const DEPARTMENTS = [
  { key: 'water' },
  { key: 'electricity' },
  { key: 'sanitation' },
  { key: 'property-tax' },
  { key: 'damaged-road' },
  { key: 'street-light-issue' }
];

function AdminDashboard({
  requests,
  services,
  onUpdateRequest,
  announcements,
  onCreateAnnouncement,
  onUpdateAnnouncement,
  onLogout
}) {
  const { t } = useTranslation();
  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0].key);

  const deptCounts = useMemo(() => {
    const counts = Object.fromEntries(DEPARTMENTS.map((d) => [d.key, 0]));
    for (const r of requests) {
      if (counts[r.serviceId] !== undefined) counts[r.serviceId] += 1;
    }
    return counts;
  }, [requests]);

  return (
    <div className="admin-root">
      <header className="admin-header">
        <div className="admin-header-left">
          <div className="admin-brand" title={t('adminDashboardTitle')}>
            🏛️
          </div>
          <div>
            <h1 className="admin-header-title">{t('adminDashboardTitle')}</h1>
            <p className="admin-header-subtitle">
              {t('adminDashboardSubtitle')}
            </p>
          </div>
        </div>

        <div className="admin-header-right">
          <button
            type="button"
            className="admin-logout"
            onClick={onLogout}
            title={t('adminBackToPortal')}
          >
            {t('adminLogout')}
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-tabs" role="tablist" aria-label={t('adminDepartmentsLabel')}>
          {DEPARTMENTS.map((dept) => {
            const label = t(`services.${dept.key}.name`);
            return (
              <button
                key={dept.key}
                type="button"
                role="tab"
                className={`admin-tab ${
                  activeDept === dept.key ? 'active' : ''
                }`}
                onClick={() => setActiveDept(dept.key)}
                aria-selected={activeDept === dept.key}
                title={t('adminViewDeptRequests', { label })}
              >
                <span className="admin-tab-label">{label}</span>
                <span
                  className="admin-tab-count"
                  title={t('adminTotalInDept', { label })}
                >
                  {deptCounts[dept.key] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <DepartmentRequests
          departmentKey={activeDept}
          departmentLabel={t(`services.${activeDept}.name`)}
          requests={requests}
          services={services}
          onUpdateRequest={onUpdateRequest}
        />

        <AdminAnnouncements
          announcements={announcements}
          onCreate={onCreateAnnouncement}
          onUpdate={onUpdateAnnouncement}
        />
      </main>
    </div>
  );
}

export default AdminDashboard;
