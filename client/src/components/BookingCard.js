import React, { useState } from 'react';
import { bookingAPI } from '../services/api';
import StatusBadge from './StatusBadge';
import '../styles/booking-card.css';

function BookingCard({ booking, onRefresh }) {
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus) => {
    if (loading) return;

    const confirmMessages = {
      in_progress: 'Bắt đầu làm dịch vụ cho khách này?',
      completed: 'Xác nhận hoàn thành dịch vụ?',
      cancelled: 'Bạn chắc chắn muốn hủy lịch này?',
      no_show: 'Đánh dấu khách không tới?'
    };

    if (!window.confirm(confirmMessages[newStatus])) {
      return;
    }

    setLoading(true);
    try {
      await bookingAPI.updateStatus(booking.id, newStatus);
      alert('✅ Trạng thái đã được cập nhật');
      onRefresh();
    } catch (err) {
      alert('❌ Lỗi: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(num);
  };

  return (
    <div className={`booking-card ${booking.status}`}>
      <div className="card-header">
        <div className="customer-info">
          <h3>{booking.customer_name}</h3>
          <p className="customer-phone">📞 {booking.customer_phone}</p>
        </div>
        <StatusBadge status={booking.status} />
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="info-label">⏰ Giờ:</span>
          <span className="info-value time-slot">
            {booking.time_start} - {booking.time_end}
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">💇 Dịch vụ:</span>
          <span className="info-value">
            {booking.service_name} ({booking.service_duration} phút)
          </span>
        </div>

        <div className="info-row">
          <span className="info-label">👤 Nhân viên:</span>
          <span className="info-value">{booking.staff_name}</span>
        </div>

        <div className="info-row">
          <span className="info-label">💰 Giá:</span>
          <span className="info-value price">{formatCurrency(booking.service_price)}</span>
        </div>

        {booking.notes && (
          <div className="info-row notes">
            <span className="info-label">📝 Ghi chú:</span>
            <span className="info-value">{booking.notes}</span>
          </div>
        )}

        <div className="info-row payment">
          <span className="info-label">💳 Thanh toán:</span>
          <span className={`payment-status ${booking.payment_status}`}>
            {booking.payment_status === 'paid' ? '✅ Đã thanh toán' : '⏳ Chưa thanh toán'}
          </span>
        </div>
      </div>

      {booking.status !== 'completed' && booking.status !== 'cancelled' && (
        <div className="card-actions">
          {booking.status === 'pending' && (
            <button
              onClick={() => handleStatusChange('in_progress')}
              className="btn btn-primary"
              disabled={loading}
            >
              ▶️ Bắt Đầu
            </button>
          )}

          {booking.status === 'in_progress' && (
            <button
              onClick={() => handleStatusChange('completed')}
              className="btn btn-success"
              disabled={loading}
            >
              ✅ Hoàn Thành
            </button>
          )}

          <button
            onClick={() => handleStatusChange('cancelled')}
            className="btn btn-danger"
            disabled={loading}
          >
            ❌ Hủy
          </button>

          {booking.status === 'pending' && (
            <button
              onClick={() => handleStatusChange('no_show')}
              className="btn btn-warning"
              disabled={loading}
            >
              🚫 Không Tới
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default BookingCard;
