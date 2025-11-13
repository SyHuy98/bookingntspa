import React from 'react';
import '../styles/status-badge.css';

function StatusBadge({ status }) {
  const statusConfig = {
    pending: { label: 'Chờ Xử Lý', color: 'yellow', icon: '⏳' },
    in_progress: { label: 'Đang Làm', color: 'blue', icon: '⚙️' },
    completed: { label: 'Hoàn Thành', color: 'green', icon: '✅' },
    cancelled: { label: 'Đã Hủy', color: 'red', icon: '❌' },
    no_show: { label: 'Không Tới', color: 'gray', icon: '🚫' }
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span className={`badge badge-${config.color}`}>
      <span className="badge-icon">{config.icon}</span>
      <span className="badge-text">{config.label}</span>
    </span>
  );
}

export default StatusBadge;
