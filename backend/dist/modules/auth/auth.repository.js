"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class AuthRepository {
    /**
     * Find a user by their registered email address
     */
    async findByEmail(email) {
        return database_config_1.default.user.findUnique({
            where: { email },
        });
    }
    /**
     * Find a user by their primary unique identifier
     */
    async findById(id) {
        return database_config_1.default.user.findUnique({
            where: { id },
        });
    }
    /**
     * Create a new user record in the database
     */
    async createUser(data) {
        return database_config_1.default.user.create({
            data,
        });
    }
    /**
     * Save / update the user's active session refresh token
     */
    async updateRefreshToken(userId, refreshToken) {
        return database_config_1.default.user.update({
            where: { id: userId },
            data: { refreshToken },
        });
    }
}
exports.AuthRepository = AuthRepository;
//# sourceMappingURL=auth.repository.js.map