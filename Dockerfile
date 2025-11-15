# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/gateway/package.json ./apps/gateway/
COPY apps/authentication/package.json ./apps/authentication/
COPY common/package.json ./common/
COPY core/package.json ./core/
COPY config/package.json ./config/

# Install dependencies
RUN yarn install

# Copy source code
COPY . .

# Build the application
RUN yarn build

# Production stage
FROM node:22-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/gateway/package.json ./apps/gateway/
COPY apps/authentication/package.json ./apps/authentication/
COPY common/package.json ./common/
COPY core/package.json ./core/
COPY config/package.json ./config/

# Install production dependencies only
RUN yarn install --only=production && yarn cache clean

# Copy built application
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules

# Expose ports
EXPOSE 3000 3001

