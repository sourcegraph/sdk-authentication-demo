import { Hono } from 'hono';
import { authMiddleware } from '../../middleware/auth.js';

const home = new Hono();

home.use('*', authMiddleware);

home.get('/', (c) => {
  const user = c.get('user');
  
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Home</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 1000px;
          margin: 50px auto;
          padding: 20px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        .card {
          background-color: #f8f9fa;
          border: 1px solid #dee2e6;
          border-radius: 5px;
          padding: 20px;
          margin: 15px 0;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
        }
        a {
          color: #007bff;
          text-decoration: none;
        }
        button {
          padding: 10px 20px;
          background-color: #dc3545;
          color: white;
          border: none;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>Welcome, ${user.username}!</h1>
        <div>
          <a href="/api/users">API</a> | 
          <a href="/data">Data</a> | 
          <a href="/auth/profile">Profile</a>
        </div>
      </div>
      
      <div class="grid">
        <div class="card">
          <h3>📊 Analytics</h3>
          <p>View your analytics dashboard</p>
          <a href="/data">View Data →</a>
        </div>
        
        <div class="card">
          <h3>🔌 API Access</h3>
          <p>Access API endpoints</p>
          <a href="/api/users">Try API →</a>
        </div>
        
        <div class="card">
          <h3>⚙️ Settings</h3>
          <p>Manage your account</p>
          <a href="/auth/settings">Settings →</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

export default home;
