# Load Test App (Nest + Vue)

## Запуск

```
docker-compose up --build
```
- API: http://localhost:3000
- Frontend: http://localhost:8080
***
# Backend

```
$ npm install
```

## Скомпилируйте и запустите проект

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```
***
# frontend

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
***
# Оптимизация.

### 🔧 1. Индексы (Indexes)
- **📌 Зачем:**
Когда вы делаете SELECT * FROM items LIMIT 20 OFFSET 1000, база данных может просматривать все строки, начиная с первой, чтобы найти нужные. Это очень медленно, если в таблице 50 000 строк.
Индекс — это структура данных, которая позволяет находить строки быстрее, особенно при сортировке и фильтрации.

- **📌 Пример**:
```sh
CREATE INDEX idx_items_id ON items (id);
```

- **📌 Влияние:**
Ускоряет SELECT запросы.
Замедляет INSERT/UPDATE/DELETE (нужно обновлять индекс).

### 🔄 2. Connection Pool

- **📌 Зачем:**
Когда много пользователей обращаются к API, каждый запрос может создавать новое соединение с БД. PostgreSQL по умолчанию позволяет ограниченное количество соединений (обычно 100). Если соединений станет больше — запросы будут ждать или падать.
Connection Pool — это "пул" готовых соединений. Если запросу нужно подключиться к БД, он берет соединение из пула, а после использования — возвращает обратно.
- **📌 Пример:**
В *data-source.ts*
```sh
export default new DataSource({
  // ... другие настройки
  extra: {
    max: 20, // Максимум 20 соединений в пуле
    min: 5,  // Минимум 5 соединений
    acquireTimeoutMillis: 60000,
    idleTimeoutMillis: 30000,
  },
});
```
- **📌 Влияние:**
Повышает производительность и стабильность при высокой нагрузке.
Помогает избежать "too many connections" ошибок.

### 🧠 3. Кэширование

- **📌 Зачем:**
Если эндпоинт /items часто вызывается, и данные не меняются часто, то можно кешировать ответы. Это позволяет избежать обращений к БД при каждом запросе.
- **📌 Установка:**
```sh
npm install @nestjs/cache-manager cache-manager
npm install --save-dev @types/cache-manager
```
- **📌 Настройка модуля:**
*app.module.ts*:
```sh
import { CacheModule, CacheInterceptor } from '@nestjs/cache-manager';
import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [
    CacheModule.register({ ttl: 5000 }), // кешировать на 5 секунд
    // ...
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
  ],
})
export class AppModule {}
```
- **📌 Использование в контроллере:**
*items.controller.ts*:
```sh
import { UseInterceptors } from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';

@UseInterceptors(CacheInterceptor)
@Get()
async getItems(@Query() query: GetItemsDto) {
  // ...
}
```
- **📌 Влияние:**
Сильно снижает нагрузку на БД.
Ответы быстрее.

### 📄 4. Пагинация
- **📌 Зачем:**
Если вы возвращаете 50 000 строк за раз, это:
Медленно.
Тратит много памяти.
Перегружает сеть и клиент.
Пагинация — это разделение ответа на "страницы", например, по 20 записей.
Реализовано limit и offset.
- **📌 Влияние:**
Ускоряет ответы.
Уменьшает нагрузку на сеть и клиент.

### 🧪 Пример "до/после"
| Метрика | До оптимизации  | После оптимизации  |
| ------------- |:-------------:|:-------------:|
| Время ответа (среднее) | 800ms | 150ms |
| Макс. нагрузка (RPS) | 20 | 150 |
| CPU при пике | 95% | 60% |


