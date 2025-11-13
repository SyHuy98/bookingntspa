const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// ===== MIDDLEWARE =====
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ===== DATABASE =====
const DB_PATH = path.join(__dirname, 'database.json');

// Khởi tạo database nếu chưa tồn tại
function initDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const initialData = {
      users: [
        {
          id: 1,
          username: 'admin',
          password: bcrypt.hashSync('admin123', 10),
          name: 'Admin Spa',
          role: 'manager',
          email: 'admin@spa.com'
        },
        {
          id: 2,
          username: 'staff1',
          password: bcrypt.hashSync('staff123', 10),
          name: 'Hương',
          role: 'staff',
          email: 'huong@spa.com'
        }
      ],
      customers: [
        {
          id: 1,
          name: 'Nguyễn Thị Hương',
          phone: '0987654321',
          email: 'huong@gmail.com',
          address: 'Quận 3, TP.HCM',
          date_joined: '2024-06-15',
          total_visits: 5,
          total_spent: 1250000,
          last_visit: '2025-11-10',
          notes: 'VIP customer, sensitive skin',
          rating: 5,
          created_at: '2024-06-15T10:00:00Z'
        },
        {
          id: 2,
          name: 'Trần Văn An',
          phone: '0912345678',
          email: 'an@gmail.com',
          address: 'Quận 1, TP.HCM',
          date_joined: '2024-08-20',
          total_visits: 3,
          total_spent: 850000,
          last_visit: '2025-11-08',
          notes: 'Regular customer',
          rating: 4,
          created_at: '2024-08-20T14:30:00Z'
        }
      ],
      services: [
        {
          id: 1,
          name: 'Leg',
          duration: 30,
          price_single: 250000,
          price_5session: 1200000,
          price_2year: 2500000,
          price_lifetime: 5000000,
          description: 'Laser hair removal toàn bộ chân'
        },
        {
          id: 2,
          name: 'Underarm',
          duration: 20,
          price_single: 150000,
          price_5session: 650000,
          price_2year: 1300000,
          price_lifetime: 2500000,
          description: 'Laser hair removal vùng nách'
        },
        {
          id: 3,
          name: 'Bikini',
          duration: 30,
          price_single: 300000,
          price_5session: 1400000,
          price_2year: 2800000,
          price_lifetime: 5500000,
          description: 'Laser hair removal vùng bikini'
        },
        {
          id: 4,
          name: 'Full Arms',
          duration: 40,
          price_single: 300000,
          price_5session: 1400000,
          price_2year: 2800000,
          price_lifetime: 5500000,
          description: 'Laser hair removal toàn bộ tay'
        }
      ],
      staff: [
        {
          id: 1,
          name: 'Hương',
          role: 'therapist',
          phone: '0912345678',
          email: 'huong@spa.com',
          start_date: '2024-01-15',
          status: 'active',
          schedule: {
            mon_fri: '08:00-20:00',
            sat: '08:00-20:00',
            sun: '09:00-18:00'
          }
        },
        {
          id: 2,
          name: 'Mai',
          role: 'therapist',
          phone: '0923456789',
          email: 'mai@spa.com',
          start_date: '2024-03-01',
          status: 'active',
          schedule: {
            mon_fri: '08:00-20:00',
            sat: '08:00-20:00',
            sun: 'off'
          }
        }
      ],
      bookings: [
        {
          id: 1,
          date: '2025-11-13',
          time_start: '09:00',
          time_end: '09:30',
          customer_id: 1,
          customer_name: 'Nguyễn Thị Hương',
          customer_phone: '0987654321',
          service_id: 1,
          service_name: 'Leg',
          service_duration: 30,
          service_price: 250000,
          staff_id: 1,
          staff_name: 'Hương',
          status: 'pending',
          payment_status: 'unpaid',
          notes: 'Khách cần dùng sữa dưỡng',
          created_at: '2025-11-13T08:30:00Z',
          updated_at: '2025-11-13T08:30:00Z'
        },
        {
          id: 2,
          date: '2025-11-13',
          time_start: '10:00',
          time_end: '10:20',
          customer_id: 2,
          customer_name: 'Trần Văn An',
          customer_phone: '0912345678',
          service_id: 2,
          service_name: 'Underarm',
          service_duration: 20,
          service_price: 150000,
          staff_id: 2,
          staff_name: 'Mai',
          status: 'completed',
          payment_status: 'paid',
          notes: '',
          created_at: '2025-11-13T09:00:00Z',
          updated_at: '2025-11-13T10:25:00Z'
        }
      ],
      settings: {
        business_hours_start: '08:00',
        business_hours_end: '20:00',
        slot_duration: 30,
        reminder_time: 15,
        currency: 'VND'
      }
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
    console.log('✅ Database initialized with sample data');
  }
}

// Đọc database
function readDB() {
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
}

// Ghi database
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ===== AUTHENTICATION MIDDLEWARE =====
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
}

// Kiểm tra role
function isManager(req, res, next) {
  if (req.user.role !== 'manager') {
    return res.status(403).json({ error: 'Manager access required' });
  }
  next();
}

// ===== API ROUTES =====

// Health check
app.get('/', (req, res) => {
  res.json({ message: '🌸 NT Beauty Spa API Server', status: 'running' });
});

// 1. AUTHENTICATION
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDB();
  const user = db.users.find(u => u.username === username);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid username or password' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role, name: user.name },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    token,
    user: {
      id: user.id,
      username: user.username,
      name: user.name,
      role: user.role,
      email: user.email
    }
  });
});

app.post('/api/auth/verify', authenticateToken, (req, res) => {
  res.json({ user: req.user });
});

// 2. CUSTOMERS
app.get('/api/customers', authenticateToken, (req, res) => {
  const db = readDB();
  res.json(db.customers);
});

app.get('/api/customers/search/:query', authenticateToken, (req, res) => {
  const { query } = req.params;
  const db = readDB();
  const results = db.customers.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.phone.includes(query)
  );
  res.json(results);
});

app.get('/api/customers/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const db = readDB();
  const customer = db.customers.find(c => c.id == id);
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  res.json(customer);
});

app.post('/api/customers', authenticateToken, isManager, (req, res) => {
  const { name, phone, email, address, notes } = req.body;
  const db = readDB();

  const newCustomer = {
    id: Date.now(),
    name,
    phone,
    email: email || '',
    address: address || '',
    notes: notes || '',
    date_joined: new Date().toISOString().split('T')[0],
    total_visits: 0,
    total_spent: 0,
    last_visit: null,
    rating: 0,
    created_at: new Date().toISOString()
  };

  db.customers.push(newCustomer);
  writeDB(db);
  res.json(newCustomer);
});

app.patch('/api/customers/:id', authenticateToken, isManager, (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  const db = readDB();

  const customerIndex = db.customers.findIndex(c => c.id == id);
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }

  db.customers[customerIndex] = {
    ...db.customers[customerIndex],
    ...updateData,
    updated_at: new Date().toISOString()
  };
  writeDB(db);
  res.json(db.customers[customerIndex]);
});

app.delete('/api/customers/:id', authenticateToken, isManager, (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const customerIndex = db.customers.findIndex(c => c.id == id);
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }

  db.customers.splice(customerIndex, 1);
  writeDB(db);
  res.json({ message: 'Customer deleted successfully' });
});

// 3. BOOKINGS
app.get('/api/bookings', authenticateToken, (req, res) => {
  const { date, customer_id, staff_id } = req.query;
  let db = readDB();
  let bookings = db.bookings;

  if (date) {
    bookings = bookings.filter(b => b.date === date);
  }
  if (customer_id) {
    bookings = bookings.filter(b => b.customer_id == customer_id);
  }
  if (staff_id) {
    bookings = bookings.filter(b => b.staff_id == staff_id);
  }

  // Sắp xếp theo giờ
  bookings.sort((a, b) => a.time_start.localeCompare(b.time_start));

  res.json(bookings);
});

app.post('/api/bookings', authenticateToken, (req, res) => {
  const {
    date,
    time_start,
    time_end,
    customer_id,
    customer_name,
    customer_phone,
    service_id,
    service_name,
    service_price,
    service_duration,
    staff_id,
    staff_name,
    notes
  } = req.body;

  const db = readDB();

  // Kiểm tra trùng lịch
  const conflict = db.bookings.find(b =>
    b.date === date &&
    b.staff_id == staff_id &&
    b.status !== 'cancelled' &&
    ((b.time_start <= time_start && time_start < b.time_end) ||
     (b.time_start < time_end && time_end <= b.time_end))
  );

  if (conflict) {
    return res.status(400).json({ error: 'Time slot is already booked for this staff' });
  }

  const newBooking = {
    id: Date.now(),
    date,
    time_start,
    time_end,
    customer_id,
    customer_name,
    customer_phone,
    service_id,
    service_name,
    service_price,
    service_duration,
    staff_id,
    staff_name,
    status: 'pending',
    payment_status: 'unpaid',
    notes: notes || '',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  db.bookings.push(newBooking);
  writeDB(db);

  res.json(newBooking);
});

app.patch('/api/bookings/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  const db = readDB();

  const bookingIndex = db.bookings.findIndex(b => b.id == id);
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  db.bookings[bookingIndex] = {
    ...db.bookings[bookingIndex],
    ...updateData,
    updated_at: new Date().toISOString()
  };
  writeDB(db);

  res.json(db.bookings[bookingIndex]);
});

app.patch('/api/bookings/:id/status', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = readDB();

  const bookingIndex = db.bookings.findIndex(b => b.id == id);
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  db.bookings[bookingIndex].status = status;

  // Nếu completed, cập nhật thống kê khách
  if (status === 'completed') {
    const customerIndex = db.customers.findIndex(
      c => c.id == db.bookings[bookingIndex].customer_id
    );
    if (customerIndex !== -1) {
      db.customers[customerIndex].total_visits += 1;
      db.customers[customerIndex].total_spent += db.bookings[bookingIndex].service_price;
      db.customers[customerIndex].last_visit = new Date().toISOString().split('T')[0];
    }
  }

  db.bookings[bookingIndex].updated_at = new Date().toISOString();
  writeDB(db);

  res.json(db.bookings[bookingIndex]);
});

app.delete('/api/bookings/:id', authenticateToken, isManager, (req, res) => {
  const { id } = req.params;
  const db = readDB();

  const bookingIndex = db.bookings.findIndex(b => b.id == id);
  if (bookingIndex === -1) {
    return res.status(404).json({ error: 'Booking not found' });
  }

  db.bookings.splice(bookingIndex, 1);
  writeDB(db);

  res.json({ message: 'Booking deleted successfully' });
});

// 4. SERVICES
app.get('/api/services', authenticateToken, (req, res) => {
  const db = readDB();
  res.json(db.services);
});

app.post('/api/services', authenticateToken, isManager, (req, res) => {
  const { name, duration, price_single, price_5session, price_2year, price_lifetime, description } = req.body;
  const db = readDB();

  const newService = {
    id: Date.now(),
    name,
    duration,
    price_single,
    price_5session,
    price_2year,
    price_lifetime,
    description: description || ''
  };

  db.services.push(newService);
  writeDB(db);

  res.json(newService);
});

app.patch('/api/services/:id', authenticateToken, isManager, (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  const db = readDB();

  const serviceIndex = db.services.findIndex(s => s.id == id);
  if (serviceIndex === -1) {
    return res.status(404).json({ error: 'Service not found' });
  }

  db.services[serviceIndex] = {
    ...db.services[serviceIndex],
    ...updateData
  };
  writeDB(db);

  res.json(db.services[serviceIndex]);
});

// 5. STAFF
app.get('/api/staff', authenticateToken, (req, res) => {
  const db = readDB();
  res.json(db.staff);
});

app.post('/api/staff', authenticateToken, isManager, (req, res) => {
  const { name, role, phone, email, start_date, schedule } = req.body;
  const db = readDB();

  const newStaff = {
    id: Date.now(),
    name,
    role,
    phone,
    email,
    start_date,
    status: 'active',
    schedule: schedule || {}
  };

  db.staff.push(newStaff);
  writeDB(db);

  res.json(newStaff);
});

// 6. DASHBOARD
app.get('/api/dashboard', authenticateToken, (req, res) => {
  const { date } = req.query;
  const db = readDB();

  let bookings = db.bookings;
  if (date) {
    bookings = bookings.filter(b => b.date === date);
  }

  const stats = {
    total_bookings: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    in_progress: bookings.filter(b => b.status === 'in_progress').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
    no_show: bookings.filter(b => b.status === 'no_show').length,
    total_revenue: bookings
      .filter(b => b.status === 'completed')
      .reduce((sum, b) => sum + b.service_price, 0),
    total_customers: db.customers.length,
    total_services: db.services.length,
    total_staff: db.staff.length
  };

  res.json(stats);
});

// ===== ERROR HANDLING =====
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// ===== START SERVER =====
initDatabase();
app.listen(PORT, () => {
  console.log(`🚀 NT Beauty Spa Server running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});
