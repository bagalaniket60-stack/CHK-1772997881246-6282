import React from 'react';
import './StatusBadge.css';

// Small badge that changes color based on request status
function StatusBadge({ status, label }) {
  const normalized = String(status || '').toLowerCase();

  let colorClass = 'status-badge--pending';
  if (normalized === 'in_progress') colorClass = 'status-badge--in-progress';
  if (normalized === 'resolved') colorClass = 'status-badge--resolved';

  return (
    <span
      className={`status-badge ${colorClass}`}
      title={`Current status: ${label || status}`}
    >
      <span className="status-dot" />
      {label || status}
    </span>
  );
}

export default StatusBadge;

