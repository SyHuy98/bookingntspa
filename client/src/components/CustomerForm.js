import React, { useState } from 'react';
import { customerAPI } from '../services/api';
import '../styles/customer-form.css';

function CustomerForm({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim() || !formData.phone.trim()) {
      setError('Vui lòng nhập tên và số điện thoại');
      return;
    }

    // Validate phone number format
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      setError('Số điện thoại không hợp lệ (10-11 số)');
      return;
    }

    setLoading(true);
    try {
      await customerAPI.create(formData);
      alert('✅ Thêm khách hàng thành công!');
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Lỗi thêm khách hàng');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>➕ Thêm Khách Hàng Mới</h2>
          <button onClick={onClose} className="btn-close">✕</button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="customer-form">
          <div className="form-group">
            <label>👤 Tên khách hàng: <span className="required">*</span></label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nhập họ tên đầy đủ"
              required
            />
          </div>

          <div className="form-group">
            <label>📞 Số điện thoại: <span className="required">*</span></label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="0987654321"
              required
            />
          </div>

          <div className="form-group">
            <label>📧 Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="email@example.com"
            />
          </div>

          <div className="form-group">
            <label>📍 Địa chỉ:</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Quận, Thành phố"
            />
          </div>

          <div className="form-group">
            <label>📝 Ghi chú:</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Ghi chú về khách hàng (sở thích, tình trạng da, v.v.)"
              rows="3"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Hủy
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? '⏳ Đang thêm...' : '✅ Thêm Khách Hàng'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CustomerForm;
