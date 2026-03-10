import React from 'react';
import './StatusBadge.css';

// Small badge that changes color based on request status
function StatusBadge({ status }) {
  const normalized = status.toLowerCase();

  let colorClass = 'status-badge--pending';
  if (normalized === 'in progress') colorClass = 'status-badge--in-progress';
  if (normalized === 'resolved') colorClass = 'status-badge--resolved';

  return (
    <span
      className={`status-badge ${colorClass}`}
      title={`Current status: ${status}`}
    >
      <span className="status-dot" />
      {status}
    </span>
  );
}

export default StatusBadge;

