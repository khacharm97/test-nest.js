#!/bin/bash

# Start script for development mode
# This script starts both the authentication microservice and gateway in separate terminals

echo "Starting NestJS Monorepo in development mode..."
echo ""
echo "Make sure MongoDB is running on localhost:27017"
echo ""

# Start authentication microservice in background
echo "Starting authentication microservice..."
npm run start:dev:auth &
AUTH_PID=$!

# Wait a bit for auth service to start
sleep 3

# Start gateway
echo "Starting gateway..."
npm run start:dev:gateway &
GATEWAY_PID=$!

echo ""
echo "Services started!"
echo "Authentication microservice PID: $AUTH_PID"
echo "Gateway PID: $GATEWAY_PID"
echo ""
echo "To stop services, run: kill $AUTH_PID $GATEWAY_PID"
echo "Or use: pkill -f 'nest start'"

# Wait for user interrupt
trap "kill $AUTH_PID $GATEWAY_PID; exit" INT TERM
wait

