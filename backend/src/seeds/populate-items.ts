import { DataSource } from 'typeorm';
import { Item } from '../items/entities/item.entity';

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'postgres',
  database: 'load_test_db',
  entities: [Item],
  synchronize: false,
});

async function seed() {
  await dataSource.initialize();

  const repo = dataSource.getRepository(Item);

  const batchSize = 1000;
  const total = 50000;

  for (let i = 0; i < total; i += batchSize) {
    const batch = [];
    for (let j = 0; j < batchSize && i + j < total; j++) {
      batch.push(repo.create({ name: `Item ${i + j + 1}` }));
    }
    await repo.save(batch, { chunk: 100 });
  }

  console.log('Seeding completed');
  await dataSource.destroy();
}

seed().catch(err => console.error(err));