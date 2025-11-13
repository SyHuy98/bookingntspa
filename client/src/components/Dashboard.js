import React, { useState, useEffect } from 'react';
import { dashboardAPI, bookingAPI } from '../services/api';
import BookingCard from './BookingCard';
import '../styles/dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [todayBookings, setTodayBookings] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [date]);

  const loadData = async () => {
    setLoading(true);
    try {
      // Lấy thống kê
      const statsRes = await dashboardAPI.getStats(date);
      setStats(statsRes.data);

      // Lấy booking của ngày đã chọn
      const bookingsRes = await bookingAPI.getByDate(date);
      setTodayBookings(bookingsRes.data);
    } catch (err) {
      console.error('Error loading data:', err);
      alert('Lỗi tải dữ liệu: ' + (err.response?.data?.error || err.message));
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

  const getTodayString = () => {
    const today = new Date();
    const dateObj = new Date(date);
    if (dateObj.toDateString() === today.toDateString()) {
      return 'Hôm Nay';
    }
    return dateObj.toLocaleDateString('vi-VN');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard - {getTodayString()}</h1>
        <div className="date-picker-group">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="date-input"
          />
          <button onClick={loadData} className="btn-refresh" disabled={loading}>
            {loading ? '⏳ Đang tải...' : '🔄 Tải lại'}
          </button>
        </div>
      </div>

      {loading && <div className="loading-message">Đang tải dữ liệu...</div>}

      {!loading && stats && (
        <>
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">📅</div>
              <div className="stat-content">
                <h3>Tổng Booking</h3>
                <p className="stat-value">{stats.total_bookings}</p>
              </div>
            </div>

            <div className="stat-card pending">
              <div className="stat-icon">⏳</div>
              <div className="stat-content">
                <h3>Chờ Xử Lý</h3>
                <p className="stat-value">{stats.pending}</p>
              </div>
            </div>

            <div className="stat-card in-progress">
              <div className="stat-icon">⚙️</div>
              <div className="stat-content">
                <h3>Đang Làm</h3>
                <p className="stat-value">{stats.in_progress}</p>
              </div>
            </div>

            <div className="stat-card completed">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <h3>Hoàn Thành</h3>
                <p className="stat-value">{stats.completed}</p>
              </div>
            </div>

            <div className="stat-card revenue">
              <div className="stat-icon">💰</div>
              <div className="stat-content">
                <h3>Doanh Thu</h3>
                <p className="stat-value">{formatCurrency(stats.total_revenue)}</p>
              </div>
            </div>

            <div className="stat-card cancelled">
              <div className="stat-icon">❌</div>
              <div className="stat-content">
                <h3>Đã Hủy</h3>
                <p className="stat-value">{stats.cancelled}</p>
              </div>
            </div>
          </div>

          <div className="bookings-section">
            <div className="section-header">
              <h2>Lịch Đặt ({todayBookings.length})</h2>
            </div>

            {todayBookings.length === 0 ? (
              <div className="empty-state">
                <p>📭 Chưa có lịch đặt nào cho ngày này</p>
              </div>
            ) : (
              <div className="bookings-list">
                {todayBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onRefresh={loadData}
                  />
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
