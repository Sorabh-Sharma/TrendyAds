"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchService = void 0;
const search_repository_1 = require("./search.repository");
const searchRepository = new search_repository_1.SearchRepository();
class SearchService {
    async performSearch(params) {
        const { q, type, status, tags } = params;
        // Parse tags array if passed as comma separated string
        const parsedTags = typeof tags === 'string' ? tags.split(',').map((t) => t.trim()) : tags;
        return searchRepository.searchAdvertisements({
            query: q,
            type: type,
            status: status, // Might require authorization block on controller level if looking at non-active
            tags: parsedTags,
        });
    }
}
exports.SearchService = SearchService;
//# sourceMappingURL=search.service.js.map