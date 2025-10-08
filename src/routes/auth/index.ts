import { Hono } from 'hono';
import login from './login.js';
import register from './register.js';
import profile from './profile.js';
import dashboard from './dashboard.js';
import settings from './settings.js';

const auth = new Hono();

auth.route('/login', login);
auth.route('/register', register);
auth.route('/profile', profile);
auth.route('/dashboard', dashboard);
auth.route('/settings', settings);

export default auth;
