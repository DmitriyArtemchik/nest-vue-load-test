import { DataSource } from 'typeorm';

export default new DataSource({
  // ... другие настройки
  extra: {
    max: 20, // Максимум 20 соединений в пуле
    min: 5,  // Минимум 5 соединений
    acquireTimeoutMillis: 60000,
    idleTimeoutMillis: 30000,
  },
});