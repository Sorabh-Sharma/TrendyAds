import bcrypt from 'bcryptjs';
import { AuthRepository } from './auth.repository';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../../utils/jwt.utils';
import { Prisma } from '@prisma/client';

const authRepository = new AuthRepository();

export class AuthService {
  /**
   * Register a new marketplace user
   */
  async register(data: Prisma.UserCreateInput) {
    const existingUser = await authRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User with this email already exists.');
    }

    // Hash the password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);

    // Save user record
    const user = await authRepository.createUser({
      ...data,
      password: hashedPassword,
    });

    // Strip password from the returned object
    const { password: _, refreshToken: __, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Authenticate credentials and sign session tokens
   */
  async login(credentials: Prisma.UserCreateInput) {
    const user = await authRepository.findByEmail(credentials.email);
    if (!user) {
      throw new Error('Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(credentials.password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    const payload = {
      userId: user.id,
      email: user.email,
      role: user.role,
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);

    // Save refresh token to user record in DB
    await authRepository.updateRefreshToken(user.id, refreshToken);

    const { password: _, refreshToken: __, ...userWithoutSecrets } = user;

    return {
      user: userWithoutSecrets,
      accessToken,
      refreshToken,
    };
  }

  /**
   * Sign a new access token using a valid refresh token structure
   */
  async refresh(token: string) {
    try {
      const decoded = verifyRefreshToken(token);
      const user = await authRepository.findById(decoded.userId);

      if (!user || user.refreshToken !== token) {
        throw new Error('Invalid refresh token.');
      }

      const payload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };

      const newAccessToken = generateAccessToken(payload);
      return { accessToken: newAccessToken };
    } catch (error) {
      throw new Error('Invalid or expired refresh token.');
    }
  }

  /**
   * Terminate user session and clear active token
   */
  async logout(userId: string) {
    await authRepository.updateRefreshToken(userId, null);
  }

  /**
   * Find details of the active user profile
   */
  async getProfile(userId: string) {
    const user = await authRepository.findById(userId);
    if (!user) {
      throw new Error('User not found.');
    }

    const { password: _, refreshToken: __, ...userWithoutSecrets } = user;
    return userWithoutSecrets;
  }
}
