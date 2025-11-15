# Test NestJS Monorepo Backend

A NestJS monorepo backend application with microservices architecture, featuring a gateway HTTP API and an authentication microservice communicating via TCP.

## Architecture

This project follows a clean architecture pattern with the following structure:

```
test-nestjs-monorepo/
├── apps/
│   ├── gateway/           # HTTP REST API (only place that handles HTTP)
│   └── authentication/    # TCP microservice with business logic & persistence
├── common/                # Shared DTOs, RTOs, interfaces, decorators, constants
├── core/                  # Shared core modules (logging, config, database)
└── config/                # Configuration (env validation, configuration factory)
```

### Key Features

- **Monorepo Structure**: NestJS official monorepo pattern with `apps/` directory
- **MVC Architecture**: Controller → Service → Repository pattern per feature
- **Microservices**: TCP-based communication between gateway and authentication service
- **MongoDB**: Mongoose ODM with repository pattern
- **Validation**: class-validator and class-transformer with global ValidationPipe
- **Swagger**: API documentation at `/api`
- **Docker**: Full Docker and docker-compose setup
- **Bonus Features**:
  - JWT-based authentication
  - Centralized logging
  - Health checks
  - Rate limiting

## Project Structure

### Apps

#### Gateway (`apps/gateway`)
- HTTP REST API endpoints
- TCP client to communicate with authentication microservice
- Swagger documentation
- Rate limiting
- Health checks

#### Authentication (`apps/authentication`)
- TCP microservice server
- User management business logic
- MongoDB persistence
- JWT token generation

### Shared Libraries

#### Common (`common/`)
- DTOs: `RegisterUserDto`, `LoginUserDto`
- RTOs: `UserRto`, `LoginResponseRto`
- Constants: Message patterns for microservice communication

#### Core (`core/`)
- Database module: Mongoose configuration
- Logging module: Centralized logger service

#### Config (`config/`)
- Environment variable validation with Joi
- Configuration service with type-safe access

## Prerequisites

- Node.js 20+ 
- npm or yarn
- MongoDB (or use Docker)
- Docker and Docker Compose (optional, for containerized setup)

## Installation

### Local Development

1. Clone the repository:
```bash
git clone <repository-url>
cd test-nestjs-monorepo
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://localhost:27017/test-nestjs
TCP_AUTH_HOST=localhost
TCP_AUTH_PORT=3001
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=1d
```

4. Make sure MongoDB is running locally on port 27017

5. Start the applications:

**Terminal 1 - Authentication Microservice:**
```bash
npm run start:dev authentication
```

**Terminal 2 - Gateway:**
```bash
npm run start:dev gateway
```

Or start both with a process manager (you'll need to configure this separately).

## Running with Docker

1. Build and start all services:
```bash
docker-compose up --build
```

2. The services will be available at:
   - Gateway: http://localhost:3000
   - Swagger: http://localhost:3000/api
   - MongoDB: localhost:27017

3. Stop services:
```bash
docker-compose down
```

4. Stop and remove volumes:
```bash
docker-compose down -v
```

## API Endpoints

### Authentication

#### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "fullName": "John Doe"
}
```

**Response:**
```json
{
  "id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "fullName": "John Doe",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get All Users
```bash
GET /auth/users
```

**Response:**
```json
[
  {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "fullName": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### Login
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "fullName": "John Doe",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Health Check

#### Check Service Health
```bash
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "services": {
    "authService": true,
    "database": true
  }
}
```

## Example cURL Commands

### Register a user:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!",
    "fullName": "John Doe"
  }'
```

### Get all users:
```bash
curl http://localhost:3000/auth/users
```

### Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePassword123!"
  }'
```

### Health check:
```bash
curl http://localhost:3000/health
```

## Scripts

- `npm run build` - Build all applications
- `npm run start:dev` - Start in development mode (watch mode)
- `npm run start:prod` - Start in production mode
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage

## Technology Stack

- **Framework**: NestJS 10.x
- **Language**: TypeScript 5.x
- **Database**: MongoDB with Mongoose
- **Microservices**: @nestjs/microservices (TCP transport)
- **Validation**: class-validator, class-transformer
- **API Documentation**: Swagger/OpenAPI
- **Authentication**: JWT (@nestjs/jwt)
- **Security**: bcrypt for password hashing, rate limiting
- **Containerization**: Docker, Docker Compose

## Development

### Code Structure

The project follows MVC pattern with repositories:

- **Controllers**: Handle HTTP requests (gateway) or TCP messages (authentication)
- **Services**: Business logic
- **Repositories**: Data access layer (Mongoose models)

### Adding New Features

1. Create DTOs/RTOs in `common/` if shared
2. Add schemas in the appropriate app
3. Create repository for data access
4. Implement service with business logic
5. Create controller to expose endpoints/message handlers
6. Register in module

### Environment Variables

All environment variables are validated on startup using Joi. See `config/src/config-validation.service.ts` for the schema.

## Testing

Run unit tests:
```bash
npm test
```

Run e2e tests:
```bash
npm run test:e2e
```

## License

This is a test project for demonstration purposes.

