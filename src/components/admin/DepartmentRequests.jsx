import React, { useMemo } from 'react';
import './DepartmentRequests.css';
import RequestTable from './RequestTable';

function DepartmentRequests({
  departmentKey,
  departmentLabel,
  requests,
  services,
  onUpdateRequest
}) {
  const departmentRequests = useMemo(() => {
    return requests
      .filter((r) => r.serviceId === departmentKey)
      .slice()
      .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  }, [requests, departmentKey]);

  return (
    <section className="dept-panel">
      <div className="dept-header">
        <div>
          <h2 className="dept-title">{departmentLabel}</h2>
          <p className="dept-subtitle" title="Requests are grouped by service">
            Showing {departmentRequests.length} request
            {departmentRequests.length === 1 ? '' : 's'} for this department
          </p>
        </div>
      </div>

      <RequestTable
        requests={departmentRequests}
        services={services}
        onUpdateRequest={onUpdateRequest}
      />
    </section>
  );
}

export default DepartmentRequests;

