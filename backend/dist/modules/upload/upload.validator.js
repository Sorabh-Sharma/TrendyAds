"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachUploadSchema = void 0;
const zod_1 = require("zod");
exports.attachUploadSchema = zod_1.z.object({
    advertisementId: zod_1.z.string().uuid('Invalid Advertisement ID'),
});
//# sourceMappingURL=upload.validator.js.map