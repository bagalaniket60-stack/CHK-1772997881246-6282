import React from 'react';
import './RequestsTable.css';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';

// Table that shows user's existing requests
function RequestsTable({ requests }) {
  return (
    <Card
      title="My Requests"
      subtitle="Track the status of your submitted requests"
      className="requests-card"
      footer={`Showing ${requests.length} request${
        requests.length === 1 ? '' : 's'
      }`}
    >
      <div className="requests-table-wrapper">
        <table className="requests-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Service</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td colSpan={4} className="requests-empty">
                  No requests found. Submit a new request to see it here.
                </td>
              </tr>
            ) : (
              requests.map((req) => (
                <tr key={req.id}>
                  <td
                    className="requests-id"
                    title={`View details for request #${req.id}`}
                  >
                    #{req.id}
                  </td>
                  <td>{req.service}</td>
                  <td className="requests-location">{req.location}</td>
                  <td>
                    <StatusBadge status={req.status} />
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

