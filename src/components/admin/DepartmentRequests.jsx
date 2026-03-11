import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './DepartmentRequests.css';
import RequestTable from './RequestTable';

function DepartmentRequests({
  departmentKey,
  departmentLabel,
  requests,
  services,
  onUpdateRequest
}) {
  const { t } = useTranslation();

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
          <p className="dept-subtitle" title={t('adminRequestsGroupedByService')}>
            {t('adminShowingRequests', { count: departmentRequests.length })}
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
