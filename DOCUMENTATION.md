# NestJS Microservices Project Documentation

## Project Structure
The project follows a modular structure designed for scalability and easy extraction into separate microservices if needed.

- `src/common/`: Shared logic and base classes.
  - `database/`: Base entities (e.g., `BaseEntity`).
  - `crud/`: Generic CRUD logic (e.g., `BaseService`).
- `src/modules/`: Feature-specific modules.
  - `auth/`: JWT-based authentication logic.
  - `users/`: Example resource using the shared CRUD layer.
  - `jobs/`: Background workers using BullMQ (e.g., PDF generation).
  - `communication/`: RabbitMQ message patterns and producers/consumers.

## Shared CRUD Layer
To create a new service with CRUD functionality:
1. Create an entity that extends `BaseEntity`.
2. Create a service that extends `BaseService<YourEntity>`.
3. Inject the repository into the constructor and call `super(repository)`.

Example:
```typescript
@Injectable()
export class MyService extends BaseService<MyEntity> {
  constructor(@InjectRepository(MyEntity) repo: Repository<MyEntity>) {
    super(repo);
  }
}
```

## Service Communication (RabbitMQ)
- **Producers**: Use `CommunicationService` to emit events or send requests.
- **Consumers**: Use `@EventPattern` or `@MessagePattern` decorators in controllers.
- Configured via `ClientsModule` and `app.connectMicroservice` in `main.ts`.

## Background Jobs (BullMQ)
- Jobs are defined in `src/modules/jobs/`.
- Use `@Processor` to define a worker.
- Trigger jobs by injecting the queue (e.g., `@InjectQueue('pdf-generation')`) and calling `add()`.

## API Documentation
Swagger is available at `http://localhost:3000/api`.

## Setup & Running
1. Ensure PostgreSQL, Redis, and RabbitMQ are running.
2. Configure `.env` (optional, defaults are provided in `app.module.ts`).
3. Run `npm run start:dev`.
