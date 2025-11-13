import React, { useState, useEffect } from 'react';
import { customerAPI } from '../services/api';
import CustomerForm from './CustomerForm';
import '../styles/customer-list.css';

function CustomerList() {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {
    filterCustomers();
  }, [customers, searchQuery]);

  const loadCustomers = async () => {
    setLoading(true);
    try {
      const res = await customerAPI.getAll();
      setCustomers(res.data);
    } catch (err) {
      console.error('Error loading customers:', err);
      alert('Lỗi tải danh sách khách hàng');
    } finally {
      setLoading(false);
    }
  };

  const filterCustomers = () => {
    if (!searchQuery.trim()) {
      setFilteredCustomers(customers);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredCustomers(
        customers.filter(
          c =>
            c.name.toLowerCase().includes(query) ||
            c.phone.includes(query) ||
            (c.email && c.email.toLowerCase().includes(query))
        )
      );
    }
  };

  const handleCustomerCreated = () => {
    setShowForm(false);
    loadCustomers();
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(num);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  return (
    <div className="customer-list-container">
      <div className="page-header">
        <h1>👥 Danh Sách Khách Hàng</h1>
        <button onClick={() => setShowForm(true)} className="btn btn-primary">
          ➕ Thêm Khách Mới
        </button>
      </div>

      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Tìm kiếm theo tên, SĐT hoặc email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="btn-clear-search"
            >
              ✕
            </button>
          )}
        </div>
        <div className="search-results">
          Tìm thấy <strong>{filteredCustomers.length}</strong> khách hàng
        </div>
      </div>

      {loading ? (
        <div className="loading-message">Đang tải dữ liệu...</div>
      ) : filteredCustomers.length === 0 ? (
        <div className="empty-state">
          <p>📭 Không tìm thấy khách hàng nào</p>
        </div>
      ) : (
        <div className="customers-table-container">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Tên Khách Hàng</th>
                <th>Số Điện Thoại</th>
                <th>Email</th>
                <th>Địa Chỉ</th>
                <th>Số Lần Đến</th>
                <th>Tổng Chi Tiêu</th>
                <th>Lần Cuối</th>
                <th>Đánh Giá</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td className="customer-name">
                    <div className="name-cell">
                      {customer.name}
                      {customer.total_visits >= 5 && (
                        <span className="vip-badge">⭐ VIP</span>
                      )}
                    </div>
                  </td>
                  <td>{customer.phone}</td>
                  <td>{customer.email || 'N/A'}</td>
                  <td>{customer.address || 'N/A'}</td>
                  <td className="text-center">{customer.total_visits}</td>
                  <td className="text-right price">
                    {formatCurrency(customer.total_spent)}
                  </td>
                  <td>{formatDate(customer.last_visit)}</td>
                  <td className="text-center">
                    {customer.rating > 0 ? (
                      <span className="rating">
                        {'⭐'.repeat(customer.rating)}
                      </span>
                    ) : (
                      'N/A'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <CustomerForm
          onClose={() => setShowForm(false)}
          onSuccess={handleCustomerCreated}
        />
      )}
    </div>
  );
}

export default CustomerList;
