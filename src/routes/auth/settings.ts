import { Hono } from 'hono';
import { AuthService } from '../../services/authService.js';

const settings = new Hono();
const authService = new AuthService();

settings.get('/', async (c) => {
  const authHeader = c.req.header('Authorization');
  const token = authHeader?.split(' ')[1] || c.req.query('token');
  
  if (!token) {
    return c.html(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Settings</title>
        <script>
          const token = localStorage.getItem('token');
          if (!token) {
            window.location.href = '/auth/login';
          } else {
            window.location.href = '/auth/settings?token=' + token;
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
        <title>Settings</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
          }
          .nav {
            margin-bottom: 20px;
          }
          .nav a {
            margin-right: 15px;
            text-decoration: none;
            color: #007bff;
          }
          .section {
            border: 1px solid #dee2e6;
            border-radius: 5px;
            padding: 20px;
            margin: 20px 0;
          }
          input, select {
            width: 100%;
            padding: 10px;
            margin: 10px 0;
            box-sizing: border-box;
          }
          button {
            padding: 10px 20px;
            background-color: #007bff;
            color: white;
            border: none;
            cursor: pointer;
            margin-top: 10px;
          }
          button:hover {
            background-color: #0056b3;
          }
          .logout-btn {
            background-color: #dc3545;
          }
          .logout-btn:hover {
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
        <h2>Account Settings</h2>
        
        <div class="section">
          <h3>Profile Information</h3>
          <p><strong>Username:</strong> ${decoded.username}</p>
          <p><strong>Email:</strong> ${decoded.email}</p>
        </div>
        
        <div class="section">
          <h3>Change Password</h3>
          <form id="passwordForm">
            <input type="password" name="currentPassword" placeholder="Current Password" required>
            <input type="password" name="newPassword" placeholder="New Password" required>
            <input type="password" name="confirmPassword" placeholder="Confirm New Password" required>
            <button type="submit">Update Password</button>
          </form>
        </div>
        
        <div class="section">
          <h3>Preferences</h3>
          <label for="theme">Theme</label>
          <select id="theme">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
          
          <label for="language">Language</label>
          <select id="language">
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
          </select>
          <button onclick="savePreferences()">Save Preferences</button>
        </div>
        
        <button class="logout-btn" onclick="logout()">Logout</button>
        
        <script>
          document.getElementById('passwordForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            if (data.newPassword !== data.confirmPassword) {
              alert('New passwords do not match');
              return;
            }
            
            alert('Password change functionality not implemented yet');
          });
          
          function savePreferences() {
            const theme = document.getElementById('theme').value;
            const language = document.getElementById('language').value;
            alert('Preferences saved: Theme=' + theme + ', Language=' + language);
          }
          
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

export default settings;
