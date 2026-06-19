import mongoose from 'mongoose';

beforeAll(async () => {
  const testUri = process.env.MONGODB_URI
    ? process.env.MONGODB_URI.replace(/\/[^/]+$/, '/nexachain_test')
    : 'mongodb://localhost:27017/nexachain_test';
  await mongoose.connect(testUri);
});

afterAll(async () => {
  const db = mongoose.connection.db;
  if (db) {
    const collections = await db.listCollections().toArray();
    for (const col of collections) {
      await db.dropCollection(col.name);
    }
  }
  await mongoose.disconnect();
});
