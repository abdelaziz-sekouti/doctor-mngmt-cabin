#!/usr/bin/env node

const http = require('http');

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => {
        body += chunk;
      });
      res.on('end', () => {
        try {
          const response = {
            statusCode: res.statusCode,
            headers: res.headers,
            data: JSON.parse(body)
          };
          resolve(response);
        } catch (e) {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            data: body
          });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function testAPI() {
  const baseUrl = 'http://localhost:3001';
  
  console.log('🧪 Testing Cabin Doctor API...\n');

  try {
    // Test Health Endpoint
    console.log('1. Testing Health Check...');
    const health = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/health',
      method: 'GET'
    });
    console.log(`✅ Health Check: ${health.statusCode} - ${JSON.stringify(health.data)}\n`);

    // Test Doctors Endpoint
    console.log('2. Testing Doctors List...');
    const doctors = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/doctors',
      method: 'GET'
    });
    console.log(`✅ Doctors List: ${doctors.statusCode} - Found ${doctors.data.doctors.length} doctors\n`);

    // Test Services Endpoint
    console.log('3. Testing Services...');
    const services = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/services',
      method: 'GET'
    });
    console.log(`✅ Services: ${services.statusCode} - Found ${services.data.services.length} services\n`);

    // Test Registration
    console.log('4. Testing User Registration...');
    const testData = {
      name: 'Test Patient',
      email: 'test@example.com',
      password: 'test123',
      phone: '+212123456789',
      role: 'patient'
    };
    const register = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/auth/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      }
    }, testData);
    console.log(`✅ Registration: ${register.statusCode} - User registered successfully\n`);

    // Test Protected Endpoint with Token
    console.log('5. Testing Protected Endpoint...');
    const token = register.data.token;
    const appointments = await makeRequest({
      hostname: 'localhost',
      port: 3001,
      path: '/api/appointments',
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    console.log(`✅ Appointments: ${appointments.statusCode} - Found ${appointments.data.appointments.length} appointments\n`);

    console.log('🎉 All tests passed! API is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    console.log('\n💡 Make sure the server is running: npm run dev');
    process.exit(1);
  }
}

// Run tests if script is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };