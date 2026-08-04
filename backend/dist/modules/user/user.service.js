"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_repository_1 = require("./user.repository");
const userRepository = new user_repository_1.UserRepository();
class UserService {
    async getUserProfile(userId) {
        const user = await userRepository.findById(userId);
        if (!user)
            throw new Error('User not found');
        const { password, refreshToken, ...userWithoutSecrets } = user;
        return userWithoutSecrets;
    }
    async getAllUsers() {
        return await userRepository.findAll();
    }
    async updateUser(userId, data) {
        const user = await userRepository.updateUser(userId, data);
        const { password, refreshToken, ...userWithoutSecrets } = user;
        return userWithoutSecrets;
    }
    async deleteUser(userId) {
        await userRepository.deleteUser(userId);
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map