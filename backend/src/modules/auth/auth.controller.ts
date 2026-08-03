import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { registerSchema, loginSchema } from './auth.validator';
import { z } from 'zod';

const authService = new AuthService();

// Helper to set cookie settings
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
};

export class AuthController {
  /**
   * Handle user signup requests
   */
  async register(req: Request, res: Response) {
    try {
      const validatedData = registerSchema.parse(req.body);
      const user = await authService.register(validatedData);
      return res.status(201).json({
        message: 'User registered successfully.',
        data: user,
      });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(400).json({ message: error.message || 'Registration failed.' });
    }
  }

  /**
   * Handle user login requests
   */
  async login(req: Request, res: Response) {
    try {
      const validatedData = loginSchema.parse(req.body);
      const result = await authService.login(validatedData);

      // Set cookie containing the JWTs
      res.cookie('access_token', result.accessToken, {
        ...cookieOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes (or match config)
      });

      res.cookie('refresh_token', result.refreshToken, {
        ...cookieOptions,
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      return res.status(200).json({
        message: 'Login successful.',
        data: {
          user: result.user,
          accessToken: result.accessToken, // send in response body too
        },
      });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(401).json({ message: error.message || 'Login failed.' });
    }
  }

  /**
   * Handle session refreshing using refresh token
   */
  async refresh(req: Request, res: Response) {
    try {
      let refreshToken = req.cookies.refresh_token || req.body.refreshToken;

      if (!refreshToken) {
        return res.status(400).json({ message: 'Refresh token is required.' });
      }

      const result = await authService.refresh(refreshToken);

      res.cookie('access_token', result.accessToken, {
        ...cookieOptions,
        maxAge: 15 * 60 * 1000, // 15 minutes
      });

      return res.status(200).json({
        message: 'Token refreshed successfully.',
        data: {
          accessToken: result.accessToken,
        },
      });
    } catch (error: any) {
      return res.status(401).json({ message: error.message || 'Refresh failed.' });
    }
  }

  /**
   * Handle user logout and session purging
   */
  async logout(req: Request, res: Response) {
    try {
      // req.user is populated by authorization middleware
      if (req.user?.userId) {
        await authService.logout(req.user.userId);
      }

      // Overwrite tokens in cookies with active dates in past
      res.clearCookie('access_token', cookieOptions);
      res.clearCookie('refresh_token', cookieOptions);

      return res.status(200).json({
        message: 'Logout successful.',
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Logout failed.' });
    }
  }

  /**
   * Retrieve currently signed in profile
   */
  async me(req: Request, res: Response) {
    try {
      if (!req.user?.userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const user = await authService.getProfile(req.user.userId);
      return res.status(200).json({
        message: 'Profile retrieved successfully.',
        data: user,
      });
    } catch (error: any) {
      return res.status(400).json({ message: error.message || 'Failed to fetch status.' });
    }
  }
}
