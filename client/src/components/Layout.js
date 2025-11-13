import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import '../styles/layout.css';

function Layout({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="header-left">
          <h1 className="app-title">🌸 NT Beauty Spa</h1>
          <p className="app-subtitle">Quản Lý Booking</p>
        </div>
        <div className="header-right">
          <div className="user-info">
            <span className="user-name">👤 {user.name}</span>
            <span className="user-role">({user.role === 'manager' ? 'Quản lý' : 'Nhân viên'})</span>
          </div>
          <button onClick={handleLogout} className="btn-logout">
            Đăng Xuất
          </button>
        </div>
      </header>

      <div className="app-body">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <Link to="/" className={`nav-item ${isActive('/')}`}>
              <span className="nav-icon">📊</span>
              <span className="nav-text">Dashboard</span>
            </Link>
            <Link to="/bookings" className={`nav-item ${isActive('/bookings')}`}>
              <span className="nav-icon">📅</span>
              <span className="nav-text">Quản Lý Lịch</span>
            </Link>
            <Link to="/customers" className={`nav-item ${isActive('/customers')}`}>
              <span className="nav-icon">👥</span>
              <span className="nav-text">Khách Hàng</span>
            </Link>
            {user.role === 'manager' && (
              <Link to="/settings" className={`nav-item ${isActive('/settings')}`}>
                <span className="nav-icon">⚙️</span>
                <span className="nav-text">Cài Đặt</span>
              </Link>
            )}
          </nav>
        </aside>

        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
