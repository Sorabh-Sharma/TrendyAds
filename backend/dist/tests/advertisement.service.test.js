"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const assert_1 = __importDefault(require("assert"));
const advertisement_service_1 = require("../modules/advertisement/advertisement.service");
async function runAdvertisementServiceTests() {
    const repositoryStub = {
        createAd: async () => ({ id: 'ad-1', title: 'Test ad', userId: 'owner-1' }),
        findById: async (id) => ({ id, title: 'Test ad', userId: 'owner-1' }),
        updateAd: async (_id, _userId, data) => ({ id: 'ad-1', title: data.title, userId: 'owner-1' }),
        deleteAd: async () => ({ id: 'ad-1' }),
        findAllActive: async () => [],
        findByUserId: async () => [],
    };
    const service = new advertisement_service_1.AdvertisementService(repositoryStub);
    const updated = await service.updateAd('ad-1', 'owner-1', 'USER', { title: 'Updated ad' });
    assert_1.default.strictEqual(updated.title, 'Updated ad');
    await assert_1.default.rejects(() => service.updateAd('ad-1', 'other-user', 'USER', { title: 'Blocked' }), /Access denied/);
    console.log('✅ Advertisement service tests passed');
}
runAdvertisementServiceTests().catch((error) => {
    console.error('❌ Advertisement service tests failed:', error);
    process.exit(1);
});
//# sourceMappingURL=advertisement.service.test.js.map