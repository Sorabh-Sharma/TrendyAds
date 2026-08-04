"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tokenRefreshSchema = exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
exports.registerSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(6, 'Password must be at least 6 characters long'),
    name: zod_1.z.string().min(2, 'Name is required').optional(),
    role: zod_1.z.enum(['USER', 'ADMIN', 'ADVERTISER', 'PUBLISHER']).default('USER'),
});
exports.loginSchema = zod_1.z.object({
    email: zod_1.z.string().email('Invalid email address'),
    password: zod_1.z.string().min(1, 'Password is required'),
});
exports.tokenRefreshSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(1, 'Refresh token is required').optional(),
});
//# sourceMappingURL=auth.validator.js.map