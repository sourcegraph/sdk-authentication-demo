import { Hono } from 'hono';
import { AuthService } from '../../services/authService.js';

const dashboard = new Hono();
const authService = new AuthService();

dashboard.get('/', async (c) => {
  const authHeader = c.req.header('Authorization');
  const token = authHeader?.split(' ')[1] || c.req.query('token');
  
  if (!token) {
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Dashboard</title>
        <script>
          const token = localStorage.getItem('token');
          if (!token) {
            window.location.href = '/auth/login';
          } else {
            window.location.href = '/auth/dashboard?token=' + token;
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
        <title>Dashboard</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
          }
          .card {
            background-color: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 5px;
            padding: 20px;
            margin: 10px 0;
          }
          .nav {
            margin-bottom: 20px;
          }
          .nav a {
            margin-right: 15px;
            text-decoration: none;
            color: #007bff;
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
        <div class="nav">
          <a href="/auth/dashboard">Dashboard</a>
          <a href="/auth/profile">Profile</a>
          <a href="/auth/settings">Settings</a>
        </div>
        <h2>Dashboard</h2>
        <p>Welcome back, <strong>${decoded.username}</strong>!</p>
        
        <div class="card">
          <h3>Recent Activity</h3>
          <p>No recent activity to display</p>
        </div>
        
        <div class="card">
          <h3>Quick Stats</h3>
          <p>Account created: Today</p>
          <p>Email: ${decoded.email}</p>
        </div>
        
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

export default dashboard;
