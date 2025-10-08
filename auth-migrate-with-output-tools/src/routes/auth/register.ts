import { Hono } from 'hono';
import { AuthService } from '../../services/authService.js';

const register = new Hono();
const authService = new AuthService();

register.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Register</title>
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
          background-color: #28a745;
          color: white;
          border: none;
          cursor: pointer;
        }
        button:hover {
          background-color: #218838;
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
      <h2>Register</h2>
      <div id="error" class="error"></div>
      <form id="registerForm">
        <input type="text" name="username" placeholder="Username" required>
        <input type="email" name="email" placeholder="Email" required>
        <input type="password" name="password" placeholder="Password" required>
        <button type="submit">Register</button>
      </form>
      <a href="/auth/login">Already have an account? Login</a>
      
      <script>
        document.getElementById('registerForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const formData = new FormData(e.target);
          const data = Object.fromEntries(formData);
          
          try {
            const response = await fetch('/auth/register', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
              alert('Registration successful! Please login.');
              window.location.href = '/auth/login';
            } else {
              document.getElementById('error').textContent = result.error || 'Registration failed';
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

register.post('/', async (c) => {
  try {
    const { username, password, email } = await c.req.json();
    const user = await authService.register(username, password, email);
    return c.json({ success: true, user });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An error occurred';
    return c.json({ error: errorMessage }, 400);
  }
});

export default register;
