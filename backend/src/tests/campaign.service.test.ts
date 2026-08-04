import assert from 'assert';
import { CampaignService } from '../modules/campaign/campaign.service';

async function runCampaignServiceTests() {
  const repositoryStub = {
    createCampaign: async () => ({ id: 'campaign-1', name: 'Test campaign', userId: 'owner-1' }),
    findById: async (id: string) => ({ id, name: 'Test campaign', userId: 'owner-1' }),
    updateCampaign: async (_id: string, _userId: string, data: any) => ({ id: 'campaign-1', name: data.name, userId: 'owner-1' }),
    deleteCampaign: async () => ({ id: 'campaign-1' }),
    findByUserId: async () => [],
  };

  const service = new CampaignService(repositoryStub as any);

  const updated = await service.updateCampaign('campaign-1', 'owner-1', 'USER', { name: 'Updated campaign' } as any);
  assert.strictEqual(updated.name, 'Updated campaign');

  await assert.rejects(
    () => service.updateCampaign('campaign-1', 'other-user', 'USER', { name: 'Blocked' } as any),
    /Access denied/
  );

  console.log('✅ Campaign service tests passed');
}

runCampaignServiceTests().catch((error) => {
  console.error('❌ Campaign service tests failed:', error);
  process.exit(1);
});
