"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchController = void 0;
const search_service_1 = require("./search.service");
const searchService = new search_service_1.SearchService();
class SearchController {
    async search(req, res) {
        try {
            // Only admins or the owner can search for NON-active ads. 
            // For simplicity, if a regular user passes `status=DRAFT`, 
            // we ignore it and only return ACTIVE unless they prove clearance.
            const isAdmin = req.user?.role === 'ADMIN';
            const queryParams = { ...req.query };
            // Force status to ACTIVE if user is not an admin attempting a specialized search
            if (!isAdmin && queryParams.status && queryParams.status !== 'ACTIVE') {
                queryParams.status = 'ACTIVE';
            }
            const results = await searchService.performSearch(queryParams);
            return res.status(200).json({
                message: 'Search completed',
                count: results.length,
                data: results
            });
        }
        catch (error) {
            return res.status(500).json({ message: error.message || 'Search failed' });
        }
    }
}
exports.SearchController = SearchController;
//# sourceMappingURL=search.controller.js.map