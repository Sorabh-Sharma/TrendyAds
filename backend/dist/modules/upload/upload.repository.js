"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class UploadRepository {
    async saveUploadRecord(data) {
        return database_config_1.default.upload.create({ data });
    }
    async getUploadsByUser(userId) {
        return database_config_1.default.upload.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }
    async setAdvertisementId(id, advertisementId) {
        return database_config_1.default.upload.update({
            where: { id },
            data: { advertisementId },
        });
    }
    async deleteUploadRecord(id) {
        return database_config_1.default.upload.delete({ where: { id } });
    }
    async findById(id) {
        return database_config_1.default.upload.findUnique({ where: { id } });
    }
}
exports.UploadRepository = UploadRepository;
//# sourceMappingURL=upload.repository.js.map