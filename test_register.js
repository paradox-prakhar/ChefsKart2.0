const axios = require('axios');

async function test() {
  try {
    const res = await axios.post('http://localhost:5001/api/auth/register', {
      name: 'prakhar raj',
      email: 'prakha8434@gmail.com',
      password: 'password123',
      role: 'chef',
      specialty: 'master chef',
      experience: 2,
      bio: 'well in cooking varity of dishes'
    });
    console.log('Success:', res.data);
  } catch (err) {
    console.error('Error:', err.message);
    if (err.response) {
      console.error('Data:', err.response.data);
    }
  }
}
test();
