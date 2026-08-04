"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jwt_utils_1 = require("../utils/jwt.utils");
const authMiddleware = (req, res, next) => {
    try {
        let token = '';
        // 1. Try parsing token from Authorization Header
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        }
        // 2. Try parsing token from the cookie
        if (!token && req.cookies) {
            token = req.cookies.access_token;
        }
        if (!token) {
            return res.status(401).json({ message: 'Authentication required. No token provided.' });
        }
        const decoded = (0, jwt_utils_1.verifyAccessToken)(token);
        req.user = decoded;
        next();
    }
    catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: 'Authentication failed. Token has expired.' });
        }
        return res.status(401).json({ message: 'Authentication failed. Invalid token.' });
    }
};
exports.authMiddleware = authMiddleware;
//# sourceMappingURL=auth.middleware.js.map