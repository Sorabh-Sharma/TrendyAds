"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const auth_repository_1 = require("./auth.repository");
const jwt_utils_1 = require("../../utils/jwt.utils");
const authRepository = new auth_repository_1.AuthRepository();
class AuthService {
    /**
     * Register a new marketplace user
     */
    async register(data) {
        const existingUser = await authRepository.findByEmail(data.email);
        if (existingUser) {
            throw new Error('User with this email already exists.');
        }
        // Hash the password securely
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash(data.password, salt);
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
    async login(credentials) {
        const user = await authRepository.findByEmail(credentials.email);
        if (!user) {
            throw new Error('Invalid email or password.');
        }
        const isMatch = await bcryptjs_1.default.compare(credentials.password, user.password);
        if (!isMatch) {
            throw new Error('Invalid email or password.');
        }
        const payload = {
            userId: user.id,
            email: user.email,
            role: user.role,
        };
        const accessToken = (0, jwt_utils_1.generateAccessToken)(payload);
        const refreshToken = (0, jwt_utils_1.generateRefreshToken)(payload);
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
    async refresh(token) {
        try {
            const decoded = (0, jwt_utils_1.verifyRefreshToken)(token);
            const user = await authRepository.findById(decoded.userId);
            if (!user || user.refreshToken !== token) {
                throw new Error('Invalid refresh token.');
            }
            const payload = {
                userId: user.id,
                email: user.email,
                role: user.role,
            };
            const newAccessToken = (0, jwt_utils_1.generateAccessToken)(payload);
            return { accessToken: newAccessToken };
        }
        catch (error) {
            throw new Error('Invalid or expired refresh token.');
        }
    }
    /**
     * Terminate user session and clear active token
     */
    async logout(userId) {
        await authRepository.updateRefreshToken(userId, null);
    }
    /**
     * Find details of the active user profile
     */
    async getProfile(userId) {
        const user = await authRepository.findById(userId);
        if (!user) {
            throw new Error('User not found.');
        }
        const { password: _, refreshToken: __, ...userWithoutSecrets } = user;
        return userWithoutSecrets;
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map