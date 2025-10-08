import { Hono } from 'hono';
import { AuthService } from '../../services/authService.js';

const login = new Hono();
const authService = new AuthService();

login.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Login</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 400px;
          margin: 50px auto;
          padding: 20px;
        }
        input {
          width: 100%;
          padding: 10px;
          margin: 10px 0;
          box-sizing: border-box;
        }
        button {
          width: 100%;
          padding: 10px;
          background-color: #007bff;
          color: white;
          border: none;
          cursor: pointer;
        }
        button:hover {
          background-color: #0056b3;
        }
        .error {
          color: red;
          margin: 10px 0;
        }
        a {
          display: block;
          text-align: center;
          margin-top: 10px;
        }
      </style>
    </head>
    <body>
      <h2>Login</h2>
      <div id="error" class="error"></div>
      <form id="loginForm">
        <input type="text" name="username" placeholder="Username" required>
        <input type="password" name="password" placeholder="Password" required>
        <button type="submit">Login</button>
      </form>
      <a href="/auth/register">Don't have an account? Register</a>
      
      <script>
        document.getElementById('loginForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const data = Object.fromEntries(formData);
          
          try {
            const response = await fetch('/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
              localStorage.setItem('token', result.token);
              window.location.href = '/auth/profile';
            } else {
              document.getElementById('error').textContent = result.error || 'Login failed';
            }
          } catch (error) {
            document.getElementById('error').textContent = 'An error occurred';
          }
        });
      </script>
    </body>
    </html>
  `);
});

login.post('/', async (c) => {
  try {
    const { username, password } = await c.req.json();
    const result = await authService.login(username, password);
    return c.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    return c.json({ error: errorMessage }, 401);
  }
});

export default login;
