"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_config_1 = require("./config/env.config");
const database_config_1 = __importDefault(require("./config/database.config"));
const PORT = env_config_1.env.PORT || 5000;
async function startServer() {
    try {
        // Audit database connection state
        await database_config_1.default.$connect();
        console.log('✅ Connected to database via Prisma.');
        const server = app_1.default.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT} in ${env_config_1.env.NODE_ENV} mode`);
        });
        // Graceful Shutdown Helpers
        const shutdown = async () => {
            console.log('⏳ Shutting down server gracefully...');
            server.close(async () => {
                await database_config_1.default.$disconnect();
                console.log('🛑 Server and Database connections closed successfully.');
                process.exit(0);
            });
        };
        process.on('SIGINT', shutdown);
        process.on('SIGTERM', shutdown);
    }
    catch (error) {
        console.error('❌ Failed to launch server:', error);
        process.exit(1);
    }
}
startServer();
//# sourceMappingURL=server.js.map