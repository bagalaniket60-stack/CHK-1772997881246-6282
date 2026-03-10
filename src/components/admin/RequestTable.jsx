import React from 'react';
import './RequestTable.css';

const STATUS_OPTIONS = [
  { value: 'pending', label: 'Pending' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'resolved', label: 'Resolved' }
];

function RequestTable({ requests, services, onUpdateRequest }) {
  const getServiceLabel = (serviceId) => {
    const svc = services.find((s) => s.id === serviceId);
    return svc?.name || serviceId;
  };

  return (
    <div className="admin-table-wrap">
      <table className="admin-table" aria-label="Requests table">
        <thead>
          <tr>
            <th title="Request ID">Request ID</th>
            <th title="Service / Department">Service</th>
            <th title="Location captured via GPS or text">Location</th>
            <th title="Citizen description">Description</th>
            <th title="Uploaded image (if any)">Image</th>
            <th title="Date submitted">Date</th>
            <th title="Current status">Status</th>
            <th title="Assign worker/technician">Assign</th>
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr>
              <td className="admin-empty" colSpan={8}>
                No requests in this department.
              </td>
            </tr>
          ) : (
            requests.map((r) => (
              <tr key={r.id}>
                <td className="admin-id" title="Copy or reference this Request ID">
                  {r.id}
                </td>
                <td title="Service / Department">{getServiceLabel(r.serviceId)}</td>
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
                      title="Open uploaded image"
                    >
                      <img
                        className="admin-thumb"
                        src={r.attachmentDataUrl}
                        alt={r.attachmentName || 'Uploaded'}
                      />
                    </a>
                  ) : (
                    <span className="admin-muted" title="No image uploaded">
                      —
                    </span>
                  )}
                </td>
                <td className="admin-date" title="Date submitted">
                  {r.date || '—'}
                </td>
                <td>
                  <select
                    className="admin-status"
                    value={r.status}
                    onChange={(e) =>
                      onUpdateRequest(r.id, { status: e.target.value })
                    }
                    title="Update request status"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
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
                    placeholder="Worker name"
                    title="Assign a worker/technician"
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

