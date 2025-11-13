import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import BookingList from './components/BookingList';
import CustomerList from './components/CustomerList';
import { authAPI } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Kiểm tra token khi app load
    const token = localStorage.getItem('token');
    if (token) {
      authAPI
        .verify()
        .then((res) => {
          setUser(res.data.user);
        })
        .catch(() => {
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '100px 20px',
        fontSize: '18px',
        color: '#666'
      }}>
        <div style={{ fontSize: '48px', marginBottom: '20px' }}>🌸</div>
        <div>Đang tải NT Beauty Spa...</div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login setUser={setUser} />}
        />

        {user ? (
          <Route element={<Layout user={user} setUser={setUser} />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/bookings" element={<BookingList />} />
            <Route path="/customers" element={<CustomerList />} />
            <Route path="/settings" element={<SettingsPlaceholder />} />
          </Route>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Router>
  );
}

// Placeholder component for Settings page
function SettingsPlaceholder() {
  return (
    <div style={{
      background: 'white',
      padding: '40px',
      borderRadius: '12px',
      textAlign: 'center',
      maxWidth: '600px',
      margin: '40px auto'
    }}>
      <div style={{ fontSize: '64px', marginBottom: '20px' }}>⚙️</div>
      <h2 style={{ marginBottom: '16px', color: '#333' }}>Cài Đặt</h2>
      <p style={{ color: '#666', lineHeight: '1.6' }}>
        Trang cài đặt đang được phát triển.<br />
        Các tính năng sẽ bao gồm: quản lý dịch vụ, quản lý nhân viên,<br />
        cài đặt giờ làm việc, và các tùy chọn hệ thống.
      </p>
    </div>
  );
}

export default App;
