import { Hono } from 'hono';
import { AuthService } from '../../services/authService.js';

const profile = new Hono();
const authService = new AuthService();

profile.get('/', async (c) => {
  const authHeader = c.req.header('Authorization');
  const token = authHeader?.split(' ')[1] || c.req.query('token');
  
  if (!token) {
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Profile</title>
        <script>
          const token = localStorage.getItem('token');
          if (!token) {
            window.location.href = '/auth/login';
          } else {
            window.location.href = '/auth/profile?token=' + token;
          }
        </script>
      </head>
      </html>
    `);
  }

  try {
    const decoded = authService.verifyToken(token);
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Profile</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 400px;
            margin: 50px auto;
            padding: 20px;
          }
          button {
            padding: 10px 20px;
            background-color: #dc3545;
            color: white;
            border: none;
            cursor: pointer;
            margin-top: 20px;
          }
          button:hover {
            background-color: #c82333;
          }
        </style>
      </head>
      <body>
        <h2>Profile</h2>
        <p><strong>Username:</strong> ${decoded.username}</p>
        <p><strong>Email:</strong> ${decoded.email}</p>
        <button onclick="logout()">Logout</button>
        
        <script>
          function logout() {
            localStorage.removeItem('token');
            window.location.href = '/auth/login';
          }
        </script>
      </body>
      </html>
    `);
  } catch (error) {
    return c.json({ error: 'Unauthorized' }, 401);
  }
});

export default profile;
