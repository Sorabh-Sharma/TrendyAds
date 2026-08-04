"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const search_controller_1 = require("./search.controller");
const auth_middleware_1 = require("../../middleware/auth.middleware");
const router = (0, express_1.Router)();
const controller = new search_controller_1.SearchController();
// We inject authMiddleware purely to populate req.user, but make it optional if we want public searches.
// Since authMiddleware throws on fail today, let's just make search public.
// Wait, currently authMiddleware completely rejects if no token. Let's make an optional auth wrapper inline if needed,
// but for now, let's keep search fully public for the marketplace, and admin filtering works elsewhere, or we use auth.
// We'll use a try/catch wrapper for optional auth.
const optionalAuth = (req, res, next) => {
    // If token exists, parse it, if not, continue as guest
    (0, auth_middleware_1.authMiddleware)(req, res, (err) => {
        // Ignore authentication errors (e.g. no token provided) for public search
        next();
    });
};
router.get('/', optionalAuth, (req, res) => controller.search(req, res));
exports.default = router;
//# sourceMappingURL=search.routes.js.map