"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const assert_1 = __importDefault(require("assert"));
const campaign_service_1 = require("../modules/campaign/campaign.service");
async function runCampaignServiceTests() {
    const repositoryStub = {
        createCampaign: async () => ({ id: 'campaign-1', name: 'Test campaign', userId: 'owner-1' }),
        findById: async (id) => ({ id, name: 'Test campaign', userId: 'owner-1' }),
        updateCampaign: async (_id, _userId, data) => ({ id: 'campaign-1', name: data.name, userId: 'owner-1' }),
        deleteCampaign: async () => ({ id: 'campaign-1' }),
        findByUserId: async () => [],
    };
    const service = new campaign_service_1.CampaignService(repositoryStub);
    const updated = await service.updateCampaign('campaign-1', 'owner-1', 'USER', { name: 'Updated campaign' });
    assert_1.default.strictEqual(updated.name, 'Updated campaign');
    await assert_1.default.rejects(() => service.updateCampaign('campaign-1', 'other-user', 'USER', { name: 'Blocked' }), /Access denied/);
    console.log('✅ Campaign service tests passed');
}
runCampaignServiceTests().catch((error) => {
    console.error('❌ Campaign service tests failed:', error);
    process.exit(1);
});
//# sourceMappingURL=campaign.service.test.js.map