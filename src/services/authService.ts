import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

interface User {
  username: string;
  email: string;
  password: string;
  createdAt: Date;
}

interface UserResponse {
  username: string;
  email: string;
}

interface LoginResponse {
  token: string;
  user: UserResponse;
}

interface TokenPayload {
  username: string;
  email: string;
}

const users = new Map<string, User>();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export class AuthService {
  async register(username: string, password: string, email: string): Promise<UserResponse> {
    if (users.has(username)) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user: User = {
      username,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.set(username, user);
    return { username, email };
  }

  async login(username: string, password: string): Promise<LoginResponse> {
    const user = users.get(username);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
      { username: user.username, email: user.email } as TokenPayload,
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    return { token, user: { username: user.username, email: user.email } };
  }

  verifyToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as TokenPayload;
    } catch (error) {
      throw new Error('Invalid token');
    }
  }

  getUser(username: string): UserResponse | null {
    const user = users.get(username);
    if (!user) return null;
    return { username: user.username, email: user.email };
  }
}
