import { Request, Response } from 'express';
import { UserService } from './user.service';
import { updateUserSchema } from './user.validator';
import { z } from 'zod';

const userService = new UserService();

export class UserController {
  async getProfile(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });
      
      const user = await userService.getUserProfile(userId);
      return res.status(200).json({ data: user });
    } catch (error: any) {
      return res.status(404).json({ message: error.message || 'User not found' });
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      const userId = req.user?.userId;
      if (!userId) return res.status(401).json({ message: 'Unauthorized' });

      const validatedData = updateUserSchema.parse(req.body);
      const updatedUser = await userService.updateUser(userId, validatedData);
      
      return res.status(200).json({ message: 'Profile updated successfully', data: updatedUser });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ errors: error.errors });
      }
      return res.status(400).json({ message: error.message || 'Update failed' });
    }
  }

  async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();
      return res.status(200).json({ data: users });
    } catch (error: any) {
      return res.status(500).json({ message: 'Failed to retrieve users' });
    }
  }

  async deleteUser(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await userService.deleteUser(id);
      return res.status(200).json({ message: 'User deleted successfully' });
    } catch (error: any) {
      return res.status(400).json({ message: 'Failed to delete user' });
    }
  }
}
