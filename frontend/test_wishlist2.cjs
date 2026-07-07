const axios = require('axios');

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8081/api';

async function run() {
  try {
    const username = 'testuser_' + Date.now();
    try {
        await axios.post(`${API_BASE_URL}/auth/register`, { username, password: 'password', email: username + '@test.com' });
        console.log("Registered.");
    } catch (e) { console.error("Reg failed:", e.response?.status) }
    
    const loginRes = await axios.post(`${API_BASE_URL}/auth/login`, { username, password: 'password' });
    const token = loginRes.data.token;
    console.log("Token:", token);

    const getRes = await axios.get(`${API_BASE_URL}/wishlist`, { headers: { Authorization: `Bearer ${token}` } });
    console.log("Get resp:", getRes.data);
  } catch (error) { console.error("Err:", error.response?.status, error.response?.data); }
}
run();
