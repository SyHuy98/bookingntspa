import React, { useState } from 'react';
import { bookingAPI } from '../services/api';
import '../styles/booking-form.css';

function BookingForm({ onClose, onSuccess, services, staff, customers }) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time_start: '09:00',
    customer_id: '',
    service_id: '',
    staff_id: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateEndTime = (startTime, duration) => {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + duration;
    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.customer_id || !formData.service_id || !formData.staff_id) {
      setError('Vui lòng điền đầy đủ thông tin');
      return;
    }

    const customer = customers.find(c => c.id == formData.customer_id);
    const service = services.find(s => s.id == formData.service_id);
    const staffMember = staff.find(st => st.id == formData.staff_id);

    if (!customer || !service || !staffMember) {
      setError('Dữ liệu không hợp lệ');
      return;
    }

    const time_end = calculateEndTime(formData.time_start, service.duration);

    const bookingData = {
      date: formData.date,
      time_start: formData.time_start,
      time_end: time_end,
      customer_id: customer.id,
      customer_name: customer.name,
      customer_phone: customer.phone,
      service_id: service.id,
      service_name: service.name,
      service_price: service.price_single,
      service_duration: service.duration,
      staff_id: staffMember.id,
      staff_name: staffMember.name,
      notes: formData.notes
    };

    setLoading(true);
    try {
      await bookingAPI.create(bookingData);
      alert('✅ Tạo lịch đặt thành công!');
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Lỗi tạo booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>➕ Thêm Lịch Đặt Mới</h2>
          <button onClick={onClose} className="btn-close">✕</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-row">
            <div className="form-group">
              <label>📅 Ngày:</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>⏰ Giờ bắt đầu:</label>
              <input
                type="time"
                name="time_start"
                value={formData.time_start}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>👤 Khách hàng:</label>
            <select
              name="customer_id"
              value={formData.customer_id}
              onChange={handleChange}
              required
            >
              <option value="">-- Chọn khách hàng --</option>
              {customers.map(customer => (
                <option key={customer.id} value={customer.id}>
                  {customer.name} - {customer.phone}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>💇 Dịch vụ:</label>
            <select
              name="service_id"
              value={formData.service_id}
              onChange={handleChange}
              required
            >
              <option value="">-- Chọn dịch vụ --</option>
              {services.map(service => (
                <option key={service.id} value={service.id}>
                  {service.name} - {service.duration}p - {service.price_single.toLocaleString('vi-VN')} VND
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>👨‍⚕️ Nhân viên:</label>
            <select
              name="staff_id"
              value={formData.staff_id}
              onChange={handleChange}
              required
            >
              <option value="">-- Chọn nhân viên --</option>
              {staff.map(staffMember => (
                <option key={staffMember.id} value={staffMember.id}>
                  {staffMember.name} ({staffMember.role})
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>📝 Ghi chú:</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Ghi chú thêm về khách hàng..."
              rows="3"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Hủy
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Đang tạo...' : '✅ Tạo Lịch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
