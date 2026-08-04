"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const admin_service_1 = require("../modules/admin/admin.service");
async function runAdminServiceTest() {
    const service = new admin_service_1.AdminService();
    const repositoryStub = {
        getDashboardStats: async () => ({
            users: 10,
            advertisements: 25,
            campaigns: 8,
            pendingAds: 3,
            pendingCampaigns: 2,
        }),
        listUsers: async () => [{ id: '1', email: 'admin@example.com', role: 'ADMIN' }],
        findUserById: async () => ({ id: '1', email: 'admin@example.com', role: 'ADMIN', isSuspended: false }),
        updateUserRole: async () => ({ id: '1', role: 'ADMIN' }),
        suspendUser: async () => ({ id: '1', isSuspended: true }),
        unsuspendUser: async () => ({ id: '1', isSuspended: false }),
        listAdsByStatus: async () => [{ id: 'ad-1', status: 'PENDING_REVIEW' }],
        findAdById: async () => ({ id: 'ad-1', status: 'PENDING_REVIEW' }),
        updateAdStatus: async () => ({ id: 'ad-1', status: 'ACTIVE' }),
        listCampaignsByStatus: async () => [{ id: 'cmp-1', status: 'DRAFT' }],
        findCampaignById: async () => ({ id: 'cmp-1', status: 'DRAFT' }),
        updateCampaignStatus: async () => ({ id: 'cmp-1', status: 'ACTIVE' }),
    };
    service.adminRepository = repositoryStub;
    const stats = await service.getDashboardStats();
    const users = await service.getUsers();
    const suspended = await service.suspendUser('1');
    const ads = await service.getPendingAds();
    if (!stats || stats.users !== 10 || stats.pendingAds !== 3) {
        throw new Error(`Unexpected dashboard stats: ${JSON.stringify(stats)}`);
    }
    if (!users || users.length === 0) {
        throw new Error('Expected users list to be returned');
    }
    if (!suspended || suspended.isSuspended !== true) {
        throw new Error('Expected suspend action to return suspended user');
    }
    if (!ads || ads.length === 0) {
        throw new Error('Expected pending ads list to be returned');
    }
    console.log('✅ Admin service dashboard test passed');
}
runAdminServiceTest().catch((error) => {
    console.error('❌ Admin service test failed:', error);
    process.exit(1);
});
//# sourceMappingURL=admin.test.js.map