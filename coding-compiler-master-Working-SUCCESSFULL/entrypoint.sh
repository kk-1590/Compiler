#!/bin/sh

# Force script to run from the NestJS workspace root
cd /app

echo "✅ Current working directory: $(pwd)"

echo "🟡 Installing dependencies..."
npm install
npm install -g wait-on

echo "🟡 Installing NestJS CLI globally..."
npm install -g @nestjs/cli
npm install --save-dev @types/node

echo "🟡 Running Prisma migrations BEFORE build..."
npx prisma migrate dev --name init || echo "Prisma migration 'init' may already exist."
npx prisma db push
npx prisma migrate dev --name init_execution_submissions || echo "Prisma migration 'init_execution_submissions' may already exist."
npx prisma db push

echo "🟡 Generating Prisma Client..."
npx prisma generate

echo "🟡 Building all services..."
nest build api-gateway
nest build backend-engine
nest build cron-scheduler

echo "🟢 Starting all NestJS services..."
nest start api-gateway & 
nest start backend-engine & 
nest start cron-scheduler & 

echo "🟢 Starting PM2..."
npm install -g pm2
pm2 start pm2.config.js
pm2 monit
