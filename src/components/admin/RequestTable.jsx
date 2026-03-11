import React from 'react';
import { useTranslation } from 'react-i18next';
import './RequestTable.css';

const STATUS_KEYS = {
  pending: 'statusPending',
  in_progress: 'statusInProgress',
  resolved: 'statusResolved'
};

function RequestTable({ requests, services, onUpdateRequest }) {
  const { t } = useTranslation();

  const getServiceLabel = (serviceId) => {
    const svc = services.find((s) => s.id === serviceId);
    return svc ? t(`services.${serviceId}.name`) : serviceId;
  };

  return (
    <div className="admin-table-wrap">
      <table className="admin-table" aria-label={t('requestsTitle')}>
        <thead>
          <tr>
            <th title={t('adminRequestId')}>{t('adminRequestId')}</th>
            <th title={t('adminService')}>{t('adminService')}</th>
            <th title={t('adminLocation')}>{t('adminLocation')}</th>
            <th title={t('adminDescription')}>{t('adminDescription')}</th>
            <th title={t('adminImage')}>{t('adminImage')}</th>
            <th title={t('adminDate')}>{t('adminDate')}</th>
            <th title={t('adminStatus')}>{t('adminStatus')}</th>
            <th title={t('adminAssign')}>{t('adminAssign')}</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td className="admin-empty" colSpan={8}>
                {t('adminNoRequestsInDept')}
              </td>
            </tr>
          ) : (
            requests.map((r) => (
              <tr key={r.id}>
                <td className="admin-id" title={t('adminCopyRequestId')}>
                  {r.id}
                </td>
                <td title={t('adminService')}>{getServiceLabel(r.serviceId)}</td>
                <td className="admin-location" title={r.location}>
                  {r.location}
                </td>
                <td className="admin-description" title={r.description}>
                  {r.description}
                </td>
                <td>
                  {r.attachmentDataUrl ? (
                    <a
                      className="admin-image-link"
                      href={r.attachmentDataUrl}
                      target="_blank"
                      rel="noreferrer"
                      title={t('adminOpenImage')}
                    >
                      <img
                        className="admin-thumb"
                        src={r.attachmentDataUrl}
                        alt={r.attachmentName || t('adminImage')}
                      />
                    </a>
                  ) : (
                    <span className="admin-muted" title={t('adminNoImage')}>
                      —
                    </span>
                  )}
                </td>
                <td className="admin-date" title={t('adminDate')}>
                  {r.date || '—'}
                </td>
                <td>
                  <select
                    className="admin-status"
                    value={r.status}
                    onChange={(e) =>
                      onUpdateRequest(r.id, { status: e.target.value })
                    }
                    title={t('adminUpdateStatus')}
                  >
                    {Object.entries(STATUS_KEYS).map(([value, key]) => (
                      <option key={value} value={value}>
                        {t(key)}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    className="admin-assign"
                    type="text"
                    value={r.assignedTo || ''}
                    onChange={(e) =>
                      onUpdateRequest(r.id, { assignedTo: e.target.value })
                    }
                    placeholder={t('adminWorkerPlaceholder')}
                    title={t('adminAssignWorker')}
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default RequestTable;
