import { Hono } from 'hono';
import { authMiddleware } from '../../middleware/auth.js';

const data = new Hono();

data.use('*', authMiddleware);

data.get('/', (c) => {
  const user = c.get('user');
  
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Data Dashboard</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 1200px;
          margin: 50px auto;
          padding: 20px;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }
        th, td {
          border: 1px solid #dee2e6;
          padding: 12px;
          text-align: left;
        }
        th {
          background-color: #f8f9fa;
        }
        .chart {
          background-color: #f8f9fa;
          border: 1px solid #dee2e6;
          border-radius: 5px;
          padding: 20px;
          margin: 20px 0;
          min-height: 200px;
        }
        .nav {
          margin-bottom: 20px;
        }
        .nav a {
          margin-right: 15px;
          color: #007bff;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="nav">
        <a href="/home">← Back to Home</a>
      </div>
      
      <div class="header">
        <h1>Data Analytics</h1>
        <p>Logged in as: ${user.username}</p>
      </div>
      
      <div class="chart">
        <h3>Activity Chart</h3>
        <p>📈 Your activity over the last 7 days (Sample data)</p>
        <div style="display: flex; align-items: flex-end; gap: 10px; margin-top: 20px;">
          <div style="width: 40px; height: 60px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 90px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 75px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 120px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 85px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 110px; background-color: #007bff;"></div>
          <div style="width: 40px; height: 95px; background-color: #007bff;"></div>
        </div>
      </div>
      
      <h3>Recent Data</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>001</td>
            <td>Sample Record 1</td>
            <td>Type A</td>
            <td>Active</td>
            <td>2025-01-01</td>
          </tr>
          <tr>
            <td>002</td>
            <td>Sample Record 2</td>
            <td>Type B</td>
            <td>Pending</td>
            <td>2025-01-02</td>
          </tr>
          <tr>
            <td>003</td>
            <td>Sample Record 3</td>
            <td>Type A</td>
            <td>Active</td>
            <td>2025-01-03</td>
          </tr>
        </tbody>
      </table>
    </body>
    </html>
  `);
});

data.get('/export', (c) => {
  const user = c.get('user');
  
  return c.json({
    exportedBy: user.username,
    exportDate: new Date().toISOString(),
    data: [
      { id: 1, name: 'Record 1', value: 100 },
      { id: 2, name: 'Record 2', value: 200 },
      { id: 3, name: 'Record 3', value: 150 }
    ]
  });
});

export default data;
