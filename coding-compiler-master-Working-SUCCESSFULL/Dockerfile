FROM node:20

# Install Docker CLI inside the container
RUN apt-get update && apt-get install -y docker.io

# Create app directory
WORKDIR /app

# Install app dependencies
COPY package*.json ./
RUN npm install

# Copy entire source code
COPY . .

# Install global NestJS CLI
RUN npm install -g @nestjs/cli

# VERY IMPORTANT: Generate Prisma client BEFORE build
RUN npx prisma generate

# Give permission and set entrypoint
COPY entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh

# Build the app AFTER generating Prisma client
RUN npm run build

# Expose the application port
EXPOSE 3000

ENTRYPOINT ["/app/entrypoint.sh"]
