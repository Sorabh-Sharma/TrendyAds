"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class UserRepository {
    async findById(id) {
        return database_config_1.default.user.findUnique({
            where: { id },
        });
    }
    async findAll() {
        return database_config_1.default.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                createdAt: true,
                updatedAt: true,
            },
        });
    }
    async updateUser(id, data) {
        return database_config_1.default.user.update({
            where: { id },
            data,
        });
    }
    async deleteUser(id) {
        return database_config_1.default.user.delete({
            where: { id },
        });
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=user.repository.js.map