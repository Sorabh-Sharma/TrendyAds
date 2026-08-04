import assert from 'assert';
import { AdvertisementService } from '../modules/advertisement/advertisement.service';

async function runAdvertisementServiceTests() {
  const repositoryStub = {
    createAd: async () => ({ id: 'ad-1', title: 'Test ad', userId: 'owner-1' }),
    findById: async (id: string) => ({ id, title: 'Test ad', userId: 'owner-1' }),
    updateAd: async (_id: string, _userId: string, data: any) => ({ id: 'ad-1', title: data.title, userId: 'owner-1' }),
    deleteAd: async () => ({ id: 'ad-1' }),
    findAllActive: async () => [],
    findByUserId: async () => [],
  };

  const service = new AdvertisementService(repositoryStub as any);

  const updated = await service.updateAd('ad-1', 'owner-1', 'USER', { title: 'Updated ad' } as any);
  assert.strictEqual(updated.title, 'Updated ad');

  await assert.rejects(
    () => service.updateAd('ad-1', 'other-user', 'USER', { title: 'Blocked' } as any),
    /Access denied/
  );

  console.log('✅ Advertisement service tests passed');
}

runAdvertisementServiceTests().catch((error) => {
  console.error('❌ Advertisement service tests failed:', error);
  process.exit(1);
});
