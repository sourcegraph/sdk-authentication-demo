import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import authRoutes from './routes/auth/index.js';
import homeRoutes from './routes/protected/home.js';
import apiRoutes from './routes/protected/api.js';
import dataRoutes from './routes/protected/data.js';

const app = new Hono();

app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Authentication App</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 600px;
          margin: 100px auto;
          text-align: center;
          padding: 20px;
        }
        a {
          display: inline-block;
          margin: 10px;
          padding: 10px 20px;
          background-color: #007bff;
          color: white;
          text-decoration: none;
          border-radius: 5px;
        }
        a:hover {
          background-color: #0056b3;
        }
      </style>
    </head>
    <body>
      <h1>Welcome to Authentication App</h1>
      <p>Built with Hono.js and TypeScript</p>
      <div>
        <a href="/auth/login">Login</a>
        <a href="/auth/register">Register</a>
      </div>
    </body>
    </html>
  `);
});

app.route('/auth', authRoutes);
app.route('/home', homeRoutes);
app.route('/api', apiRoutes);
app.route('/data', dataRoutes);

const port = 3000;
serve({
  fetch: app.fetch,
  port
});

console.log(`Server is running on http://localhost:${port}`);
