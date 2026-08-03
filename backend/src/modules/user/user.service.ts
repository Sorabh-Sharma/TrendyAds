import { UserRepository } from './user.repository';
import { Prisma } from '@prisma/client';

const userRepository = new UserRepository();

export class UserService {
  async getUserProfile(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) throw new Error('User not found');
    const { password, refreshToken, ...userWithoutSecrets } = user;
    return userWithoutSecrets;
  }

  async getAllUsers() {
    return await userRepository.findAll();
  }

  async updateUser(userId: string, data: Prisma.UserUpdateInput) {
    const user = await userRepository.updateUser(userId, data);
    const { password, refreshToken, ...userWithoutSecrets } = user;
    return userWithoutSecrets;
  }

  async deleteUser(userId: string) {
    await userRepository.deleteUser(userId);
  }
}
