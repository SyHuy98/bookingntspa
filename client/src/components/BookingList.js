import React, { useState, useEffect } from 'react';
import { bookingAPI, serviceAPI, staffAPI, customerAPI } from '../services/api';
import BookingCard from './BookingCard';
import BookingForm from './BookingForm';
import '../styles/booking-list.css';

function BookingList() {
  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [staff, setStaff] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadBookings();
  }, [date]);

  useEffect(() => {
    filterBookings();
  }, [bookings, statusFilter]);

  const loadInitialData = async () => {
    try {
      const [servicesRes, staffRes, customersRes] = await Promise.all([
        serviceAPI.getAll(),
        staffAPI.getAll(),
        customerAPI.getAll()
      ]);
      setServices(servicesRes.data);
      setStaff(staffRes.data);
      setCustomers(customersRes.data);
    } catch (err) {
      console.error('Error loading initial data:', err);
    }
  };

  const loadBookings = async () => {
    setLoading(true);
    try {
      const res = await bookingAPI.getByDate(date);
      setBookings(res.data);
    } catch (err) {
      console.error('Error loading bookings:', err);
      alert('Lỗi tải danh sách booking');
    } finally {
      setLoading(false);
    }
  };

  const filterBookings = () => {
    if (statusFilter === 'all') {
      setFilteredBookings(bookings);
    } else {
      setFilteredBookings(bookings.filter(b => b.status === statusFilter));
    }
  };

  const handleBookingCreated = () => {
    setShowForm(false);
    loadBookings();
  };

  return (
    <div className="booking-list-container">
      <div className="page-header">
        <h1>📅 Quản Lý Lịch Đặt</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          ➕ Thêm Lịch Mới
        </button>
      </div>

      <div className="filters-section">
        <div className="filter-group">
          <label>Chọn ngày:</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="date-input"
          />
        </div>

        <div className="filter-group">
          <label>Trạng thái:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="status-filter"
          >
            <option value="all">Tất cả ({bookings.length})</option>
            <option value="pending">
              Chờ xử lý ({bookings.filter(b => b.status === 'pending').length})
            </option>
            <option value="in_progress">
              Đang làm ({bookings.filter(b => b.status === 'in_progress').length})
            </option>
            <option value="completed">
              Hoàn thành ({bookings.filter(b => b.status === 'completed').length})
            </option>
            <option value="cancelled">
              Đã hủy ({bookings.filter(b => b.status === 'cancelled').length})
            </option>
          </select>
        </div>

        <button onClick={loadBookings} className="btn btn-secondary" disabled={loading}>
          {loading ? '⏳ Đang tải...' : '🔄 Tải lại'}
        </button>
      </div>

      {loading ? (
        <div className="loading-message">Đang tải dữ liệu...</div>
      ) : filteredBookings.length === 0 ? (
        <div className="empty-state">
          <p>📭 Không có lịch đặt nào</p>
        </div>
      ) : (
        <div className="bookings-grid">
          {filteredBookings.map((booking) => (
            <BookingCard key={booking.id} booking={booking} onRefresh={loadBookings} />
          ))}
        </div>
      )}

      {showForm && (
        <BookingForm
          onClose={() => setShowForm(false)}
          onSuccess={handleBookingCreated}
          services={services}
          staff={staff}
          customers={customers}
        />
      )}
    </div>
  );
}

export default BookingList;
