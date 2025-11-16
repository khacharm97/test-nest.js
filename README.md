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

## Prerequisites

- Node.js 20+ 
- npm or yarn
- MongoDB URL (local or cloud)
- Docker

## Installation

### Local Development

Install dependencies:
```bash
  yarn install
```
Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=3000
MONGO_URI=mongodb://localhost:27017/test-nestjs
TCP_AUTH_HOST=localhost
TCP_AUTH_PORT=3001
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=1d
```
or
```bash
  cp env.simple .env
 ```

5. Start the applications:

**Terminal 1 - Authentication Microservice:**
```bash
  yarn start:dev:gateway
```

**Terminal 2 - Gateway:**
```bash
   yarn start:dev:gateway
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

3. Stop services:
```bash
  docker-compose down
```

4. Stop and remove volumes:
```bash
  docker-compose down -v
```

## Scripts

- `yarn run build` - Build all applications
- `yarn run start:dev` - Start in development mode (watch mode)
- `yarn run start:prod` - Start in production mode
- `yarn run lint` - Run ESLint
- `yarn run format` - Format code with Prettier
- `yarn test` - Run tests
- `yarn run test:watch` - Run tests in watch mode
- `yarn run test:cov` - Run tests with coverage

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
