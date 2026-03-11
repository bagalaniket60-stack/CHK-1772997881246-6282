import React from 'react';
import { useTranslation } from 'react-i18next';
import './RequestsTable.css';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';

function RequestsTable({ requests }) {
  const { t } = useTranslation();

  const getStatusLabel = (status) => {
    if (status === 'pending') return t('statusPending');
    if (status === 'in_progress') return t('statusInProgress');
    if (status === 'resolved') return t('statusResolved');
    return status;
  };

  return (
    <Card
      title={t('requestsTitle')}
      subtitle={t('requestsSubtitle')}
      className="requests-card"
      footer={t('requestsFooter', { count: requests.length })}
    >
      <div className="requests-table-wrapper">
        <table className="requests-table">
          <thead>
            <tr>
              <th>{t('tableId')}</th>
              <th>{t('tableService')}</th>
              <th>{t('tableLocation')}</th>
              <th>{t('tableStatus')}</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={4} className="requests-empty">
                  {t('requestsEmpty')}
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req.id}>
                  <td
                    className="requests-id"
                    title={t('requestViewDetails', { id: req.id })}
                  >
                    {req.id}
                  </td>
                  <td>{t(`services.${req.serviceId}.name`)}</td>
                  <td className="requests-location">{req.location}</td>
                  <td>
                    <StatusBadge status={req.status} label={getStatusLabel(req.status)} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default RequestsTable;
