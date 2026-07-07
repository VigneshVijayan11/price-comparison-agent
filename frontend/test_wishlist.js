const axios = require('axios');

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8081/api';

async function run() {
  try {
    // 1. Register a user
    const username = 'testuser_' + Date.now();
    try {
        await axios.post(`${API_BASE_URL}/auth/register`, { username, password: 'password', email: username + '@test.com' });
    } catch (e) {
        // ignore if exists
    }
    
    // 2. Login
    const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, { username, password: 'password' });
    const token = loginRes.data.token;
    console.log("Token acquired:", token);

    // 3. Add to wishlist
    const addRes = await axios.post(`${API_BASE_URL}/wishlist`, {
        productId: 'prod123',
        productName: 'Test Product',
        targetPrice: 100
    }, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Add response:", addRes.data);

    // 4. Get wishlist
    const getRes = await axios.get(`${API_BASE_URL}/wishlist`, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Get response:", getRes.data);
    
  } catch (error) {
    if (error.response) {
      console.error("Error response:", error.response.status, error.response.data);
    } else {
      console.error("Error:", error.message);
    }
  }
}
run();
