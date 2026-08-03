import { Prisma, Role } from '@prisma/client';
import prisma from '../../config/database.config';

export class AuthRepository {
  /**
   * Find a user by their registered email address
   */
  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  /**
   * Find a user by their primary unique identifier
   */
  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  /**
   * Create a new user record in the database
   */
  async createUser(data: Prisma.UserCreateInput) {
    return prisma.user.create({
      data,
    });
  }

  /**
   * Save / update the user's active session refresh token
   */
  async updateRefreshToken(userId: string, refreshToken: string | null) {
    return prisma.user.update({
      where: { id: userId },
      data: { refreshToken },
    });
  }
}
