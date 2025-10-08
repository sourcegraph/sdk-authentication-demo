import { Hono } from 'hono';
import { authMiddleware } from '../../middleware/auth.js';

const api = new Hono();

api.use('*', authMiddleware);

api.get('/users', (c) => {
  const user = c.get('user');
  
  return c.json({
    message: 'User list retrieved successfully',
    requestedBy: user.username,
    users: [
      { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
      { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
      { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User' }
    ]
  });
});

api.get('/users/:id', (c) => {
  const user = c.get('user');
  const id = c.req.param('id');
  
  return c.json({
    message: 'User details retrieved successfully',
    requestedBy: user.username,
    user: {
      id: parseInt(id),
      name: 'Sample User',
      email: 'user@example.com',
      role: 'User',
      createdAt: new Date().toISOString()
    }
  });
});

api.post('/users', async (c) => {
  const user = c.get('user');
  const body = await c.req.json();
  
  return c.json({
    message: 'User created successfully',
    createdBy: user.username,
    newUser: {
      id: Math.floor(Math.random() * 1000),
      ...body,
      createdAt: new Date().toISOString()
    }
  }, 201);
});

api.get('/stats', (c) => {
  const user = c.get('user');
  
  return c.json({
    requestedBy: user.username,
    stats: {
      totalUsers: 150,
      activeUsers: 98,
      newUsersToday: 5,
      totalRequests: 12450,
      avgResponseTime: '45ms'
    }
  });
});

export default api;
