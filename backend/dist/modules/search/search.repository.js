"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchRepository = void 0;
const database_config_1 = __importDefault(require("../../config/database.config"));
class SearchRepository {
    async searchAdvertisements(options) {
        const whereClause = {
            // Typically, public search only returns active ads unless overridden (e.g. admin searches)
            status: options.status ? options.status : 'ACTIVE',
        };
        if (options.type) {
            whereClause.type = options.type;
        }
        if (options.query) {
            whereClause.OR = [
                { title: { contains: options.query, mode: 'insensitive' } },
                { description: { contains: options.query, mode: 'insensitive' } },
            ];
        }
        if (options.tags && options.tags.length > 0) {
            whereClause.tags = {
                hasSome: options.tags,
            };
        }
        return database_config_1.default.advertisement.findMany({
            where: whereClause,
            include: {
                user: { select: { name: true } },
            },
            orderBy: { createdAt: 'desc' }
        });
    }
}
exports.SearchRepository = SearchRepository;
//# sourceMappingURL=search.repository.js.map