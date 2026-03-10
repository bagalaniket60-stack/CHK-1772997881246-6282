import React, { useMemo, useState } from 'react';
import './AdminDashboard.css';
import DepartmentRequests from './DepartmentRequests';
import AdminAnnouncements from './AdminAnnouncements';

const DEPARTMENTS = [
  { key: 'water', label: 'Water Supply' },
  { key: 'electricity', label: 'Electricity' },
  { key: 'sanitation', label: 'Sanitation' },
  { key: 'property-tax', label: 'Property Tax' },
  { key: 'damaged-road', label: 'Damaged Road' },
  { key: 'street-light-issue', label: 'Street Light Issue' }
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
          <div className="admin-brand" title="Admin Portal dashboard">
            🏛️
          </div>
          <div>
            <h1 className="admin-header-title">Admin Dashboard</h1>
            <p className="admin-header-subtitle">
              View requests, assign workers, update status, and manage
              announcements.
            </p>
          </div>
        </div>

        <div className="admin-header-right">
          <button
            type="button"
            className="admin-logout"
            onClick={onLogout}
            title="Return to login screen"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-tabs" role="tablist" aria-label="Departments">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.key}
              type="button"
              role="tab"
              className={`admin-tab ${
                activeDept === dept.key ? 'active' : ''
              }`}
              onClick={() => setActiveDept(dept.key)}
              aria-selected={activeDept === dept.key}
              title={`View ${dept.label} requests`}
            >
              <span className="admin-tab-label">{dept.label}</span>
              <span
                className="admin-tab-count"
                title={`Total requests in ${dept.label}`}
              >
                {deptCounts[dept.key] || 0}
              </span>
            </button>
          ))}
        </div>

        <DepartmentRequests
          departmentKey={activeDept}
          departmentLabel={
            DEPARTMENTS.find((d) => d.key === activeDept)?.label || 'Department'
          }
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

