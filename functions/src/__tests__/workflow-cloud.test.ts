import appFactory from '../handlers/workflow-cloud';
import * as admin from 'firebase-admin';

describe('workflow-cloud handler', () => {
  it('should export a function as default', () => {
    expect(typeof appFactory).toBe('function');
  });

  it('should create an Express app instance', async () => {
    // Minimal mock of Firestore and Auth
    const mockCollection = jest.fn(() => ({
      doc: jest.fn(() => ({
        id: 'mockDocId',
        collection: mockCollection,
        set: jest.fn(),
        get: jest.fn().mockResolvedValue({ exists: false })
      })),
      collectionGroup: jest.fn(() => ({
        get: jest.fn().mockResolvedValue({ forEach: jest.fn() })
      }))
    }));

    const mockDb = {
      collection: mockCollection,
      collectionGroup: mockCollection
    } as unknown as admin.firestore.Firestore;

    const mockAuth = {
      getUserByEmail: jest.fn().mockResolvedValue({ uid: 'uid123' })
    } as unknown as admin.auth.Auth;

    const app = appFactory({ db: mockDb, auth: mockAuth });
    expect(app).toBeDefined();
    // Express app should have a .use method
    expect(typeof (app as any).use).toBe('function');
  });
});