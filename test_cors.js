const axios = require('axios');

async function test() {
  try {
    const res = await axios.options('http://127.0.0.1:5001/api/auth/register', {
      headers: {
        'Origin': 'http://localhost:5173',
        'Access-Control-Request-Method': 'POST'
      }
    });
    console.log('Status:', res.status);
    console.log('Headers:', res.headers);
  } catch (err) {
    console.error('Error:', err.message);
  }
}
test();
