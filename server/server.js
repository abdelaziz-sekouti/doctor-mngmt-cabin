const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config({ silent: true });

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Logging
app.use(morgan('combined'));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// In-memory data storage (replace with database in production)
let users = [];
let doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'General Medicine',
    experience: 15,
    email: 'sarah.johnson@cabindoctor.com',
    phone: '+212 612-236660',
    available: true,
    schedule: {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 6:00 PM'
    }
  },
  {
    id: 2,
    name: 'Dr. Mohamed Hassan',
    specialty: 'Cardiology',
    experience: 20,
    email: 'mohamed.hassan@cabindoctor.com',
    phone: '+212 612-236661',
    available: true,
    schedule: {
      monday: '8:00 AM - 4:00 PM',
      wednesday: '8:00 AM - 4:00 PM',
      friday: '8:00 AM - 4:00 PM'
    }
  }
];

let appointments = [];
let patients = [];

// JWT middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET || 'default-secret', (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Root endpoint - Simple HTML page
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Cabin Doctor API Server</title>
        <style>
            body { 
                font-family: Arial, sans-serif; 
                max-width: 800px; 
                margin: 50px auto; 
                padding: 20px;
                background: #f5f5f5;
            }
            .container { 
                background: white; 
                padding: 30px; 
                border-radius: 10px; 
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            h1 { color: #2563eb; }
            .endpoint { 
                background: #f8fafc; 
                padding: 10px; 
                margin: 5px 0; 
                border-radius: 5px;
                font-family: monospace;
            }
            .btn {
                background: #2563eb;
                color: white;
                padding: 10px 20px;
                border: none;
                border-radius: 5px;
                text-decoration: none;
                display: inline-block;
                margin: 5px;
            }
            .btn:hover { background: #1d4ed8; }
            .success { color: #16a34a; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🏥 Cabin Doctor API Server</h1>
            <p class="success">✅ Server is running successfully!</p>
            
            <h2>🌐 Visit the Actual Website:</h2>
            <a href="http://localhost:5173" class="btn">Open Medical Website →</a>
            
            <h2>📡 API Endpoints:</h2>
            <div class="endpoint">GET /api/health - Health Check</div>
            <div class="endpoint">GET /api/doctors - List Doctors</div>
            <div class="endpoint">GET /api/services - Medical Services</div>
            <div class="endpoint">POST /api/auth/register - User Registration</div>
            <div class="endpoint">POST /api/auth/login - User Login</div>
            <div class="endpoint">POST /api/appointments - Book Appointment</div>
            
            <h2>🧪 Test the API:</h2>
            <a href="/api/health" class="btn">Test Health</a>
            <a href="/api/doctors" class="btn">Test Doctors</a>
            <a href="/api/services" class="btn">Test Services</a>
            
            <p><strong>Note:</strong> This is the backend API server. The actual medical website with doctor appointments, patient dashboard, etc. is running on <a href="http://localhost:5173">port 5173</a>.</p>
        </div>
    </body>
    </html>
  `);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, dateOfBirth, role = 'patient' } = req.body;

    // Validate input
    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Name, email, and password are required' });
    }

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'User with this email already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = {
      id: users.length + 1,
      name,
      email,
      password: hashedPassword,
      phone,
      dateOfBirth,
      role,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Verify password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Doctor routes
app.get('/api/doctors', (req, res) => {
  res.json({
    doctors: doctors.map(doctor => ({
      ...doctor,
      password: undefined // Remove sensitive data
    }))
  });
});

app.get('/api/doctors/:id', (req, res) => {
  const doctorId = parseInt(req.params.id);
  const doctor = doctors.find(d => d.id === doctorId);
  
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }

  res.json({
    doctor: {
      ...doctor,
      password: undefined
    }
  });
});

// Patient routes (protected)
app.get('/api/patients/profile', authenticateToken, (req, res) => {
  const patient = patients.find(p => p.userId === req.user.id);
  
  if (!patient) {
    return res.status(404).json({ error: 'Patient profile not found' });
  }

  res.json({ patient });
});

app.post('/api/patients/profile', authenticateToken, (req, res) => {
  const { address, emergencyContact, medicalHistory, allergies } = req.body;
  
  let patient = patients.find(p => p.userId === req.user.id);
  
  if (patient) {
    // Update existing patient
    patient.address = address || patient.address;
    patient.emergencyContact = emergencyContact || patient.emergencyContact;
    patient.medicalHistory = medicalHistory || patient.medicalHistory;
    patient.allergies = allergies || patient.allergies;
    patient.updatedAt = new Date().toISOString();
  } else {
    // Create new patient profile
    patient = {
      id: patients.length + 1,
      userId: req.user.id,
      address,
      emergencyContact,
      medicalHistory,
      allergies,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    patients.push(patient);
  }

  res.json({
    message: 'Patient profile saved successfully',
    patient
  });
});

// Appointment routes (protected)
app.get('/api/appointments', authenticateToken, (req, res) => {
  const userAppointments = appointments.filter(apt => apt.patientId === req.user.id);
  res.json({ appointments: userAppointments });
});

app.post('/api/appointments', authenticateToken, (req, res) => {
  const { doctorId, date, time, reason, type } = req.body;

  // Validate input
  if (!doctorId || !date || !time || !reason) {
    return res.status(400).json({ error: 'Doctor ID, date, time, and reason are required' });
  }

  // Check if doctor exists
  const doctor = doctors.find(d => d.id === parseInt(doctorId));
  if (!doctor) {
    return res.status(404).json({ error: 'Doctor not found' });
  }

  // Check if appointment slot is available
  const conflictingAppointment = appointments.find(
    apt => apt.doctorId === parseInt(doctorId) && 
           apt.date === date && 
           apt.time === time &&
           apt.status !== 'cancelled'
  );

  if (conflictingAppointment) {
    return res.status(409).json({ error: 'Appointment slot already booked' });
  }

  const appointment = {
    id: appointments.length + 1,
    patientId: req.user.id,
    doctorId: parseInt(doctorId),
    date,
    time,
    reason,
    type: type || 'consultation',
    status: 'scheduled',
    createdAt: new Date().toISOString()
  };

  appointments.push(appointment);

  res.status(201).json({
    message: 'Appointment booked successfully',
    appointment
  });
});

app.put('/api/appointments/:id', authenticateToken, (req, res) => {
  const appointmentId = parseInt(req.params.id);
  const { status } = req.body;

  const appointment = appointments.find(
    apt => apt.id === appointmentId && apt.patientId === req.user.id
  );

  if (!appointment) {
    return res.status(404).json({ error: 'Appointment not found' });
  }

  if (status) {
    appointment.status = status;
    appointment.updatedAt = new Date().toISOString();
  }

  res.json({
    message: 'Appointment updated successfully',
    appointment
  });
});

// Service information
app.get('/api/services', (req, res) => {
  const services = [
    {
      id: 1,
      name: 'General Medicine',
      description: 'Comprehensive health check-ups and treatment for common illnesses',
      price: 300,
      duration: '30 minutes'
    },
    {
      id: 2,
      name: 'Specialist Consultations',
      description: 'Expert care from specialized doctors in various medical fields',
      price: 500,
      duration: '45 minutes'
    },
    {
      id: 3,
      name: 'Emergency Care',
      description: '24/7 emergency medical services for urgent health needs',
      price: 800,
      duration: 'Variable'
    },
    {
      id: 4,
      name: 'Vaccination',
      description: 'Routine and travel vaccinations',
      price: 200,
      duration: '15 minutes'
    },
    {
      id: 5,
      name: 'Health Screening',
      description: 'Comprehensive health screening packages',
      price: 1000,
      duration: '60 minutes'
    }
  ];

  res.json({ services });
});

// Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message, subject } = req.body;

  // Validate input
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required' });
  }

  // In a real application, you would:
  // 1. Send email notification
  // 2. Save to database
  // 3. Send confirmation to user

  console.log('Contact form submission:', {
    name,
    email,
    phone,
    subject,
    message,
    timestamp: new Date().toISOString()
  });

  res.json({
    message: 'Contact form submitted successfully',
    reference: `REF-${Date.now()}`
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Cabin Doctor API Server running on port ${PORT}`);
  console.log(`📊 Health check available at http://localhost:${PORT}/api/health`);
  console.log(`👨‍⚕️ Doctor services at http://localhost:${PORT}/api/doctors`);
  console.log(`🔐 Authentication endpoints at http://localhost:${PORT}/api/auth`);
});

module.exports = app;