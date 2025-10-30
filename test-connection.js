// Simple test script to verify backend connection
const axios = require('axios');

const API_BASE = 'http://localhost:3001/api';

async function testConnection() {
  try {
    console.log('Testing backend connection...');
    
    // Test health endpoint
    const healthResponse = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health check:', healthResponse.data);
    
    // Test login with demo credentials
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, {
      email: 'demo@example.com',
      password: 'demo123'
    });
    console.log('✅ Login successful:', loginResponse.data.user);
    
    const token = loginResponse.data.token;
    
    // Test entries endpoint
    const entriesResponse = await axios.get(`${API_BASE}/entries`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✅ Entries fetched:', entriesResponse.data.entries.length, 'entries');
    
    console.log('\n🎉 All tests passed! Frontend and backend are properly connected.');
    
  } catch (error) {
    console.error('❌ Connection test failed:', error.response?.data || error.message);
  }
}

testConnection();