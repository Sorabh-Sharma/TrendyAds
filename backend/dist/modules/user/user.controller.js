"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const user_service_1 = require("./user.service");
const user_validator_1 = require("./user.validator");
const zod_1 = require("zod");
const userService = new user_service_1.UserService();
class UserController {
    async getProfile(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const user = await userService.getUserProfile(userId);
            return res.status(200).json({ data: user });
        }
        catch (error) {
            return res.status(404).json({ message: error.message || 'User not found' });
        }
    }
    async updateProfile(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId)
                return res.status(401).json({ message: 'Unauthorized' });
            const validatedData = user_validator_1.updateUserSchema.parse(req.body);
            const updatedUser = await userService.updateUser(userId, validatedData);
            return res.status(200).json({ message: 'Profile updated successfully', data: updatedUser });
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return res.status(400).json({ errors: error.errors });
            }
            return res.status(400).json({ message: error.message || 'Update failed' });
        }
    }
    async getAllUsers(req, res) {
        try {
            const users = await userService.getAllUsers();
            return res.status(200).json({ data: users });
        }
        catch (error) {
            return res.status(500).json({ message: 'Failed to retrieve users' });
        }
    }
    async deleteUser(req, res) {
        try {
            const { id } = req.params;
            await userService.deleteUser(id);
            return res.status(200).json({ message: 'User deleted successfully' });
        }
        catch (error) {
            return res.status(400).json({ message: 'Failed to delete user' });
        }
    }
}
exports.UserController = UserController;
//# sourceMappingURL=user.controller.js.map