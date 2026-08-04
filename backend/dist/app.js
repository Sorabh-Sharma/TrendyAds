"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const user_routes_1 = __importDefault(require("./modules/user/user.routes"));
const advertisement_routes_1 = __importDefault(require("./modules/advertisement/advertisement.routes"));
const campaign_routes_1 = __importDefault(require("./modules/campaign/campaign.routes"));
const upload_routes_1 = __importDefault(require("./modules/upload/upload.routes"));
const search_routes_1 = __importDefault(require("./modules/search/search.routes"));
const analytics_routes_1 = __importDefault(require("./modules/analytics/analytics.routes"));
const notification_routes_1 = __importDefault(require("./modules/notification/notification.routes"));
const admin_routes_1 = __importDefault(require("./modules/admin/admin.routes"));
const app = (0, express_1.default)();
// Global Middlewares
app.use(express_1.default.json());
app.use((0, cookie_parser_1.default)());
// Route Registrations
app.use('/api/auth', auth_routes_1.default);
app.use('/api/users', user_routes_1.default);
app.use('/api/advertisements', advertisement_routes_1.default);
app.use('/api/campaigns', campaign_routes_1.default);
app.use('/api/uploads', upload_routes_1.default);
app.use('/api/search', search_routes_1.default);
app.use('/api/analytics', analytics_routes_1.default);
app.use('/api/notifications', notification_routes_1.default);
app.use('/api/admin', admin_routes_1.default);
// Health Check Route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date() });
});
// Global Error Handler
app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err);
    const status = err.status || 500;
    res.status(status).json({
        message: err.message || 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
});
exports.default = app;
//# sourceMappingURL=app.js.map