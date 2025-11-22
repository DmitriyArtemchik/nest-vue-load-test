import { DataSource } from 'typeorm';
import { Item } from '../items/entities/item.entity';

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'load_test_db',
  entities: [Item],
  synchronize: false, // Не использовать в проде
  migrations: ['dist/migrations/*.js'],
  logging: false,
});