# Use the official Node.js LTS image as the base image
FROM node:22-alpine AS base

# Set working directory
WORKDIR /app

# Add node_modules/.bin to PATH
ENV PATH=/app/node_modules/.bin:$PATH

# Install production dependencies only
FROM base AS deps
COPY package*.json ./
RUN npm install --only=production

# Install all dependencies for development/build
FROM base AS builder
COPY package*.json ./
RUN npm install

# Copy application code
COPY . .

# Lint and test (can be uncommented when tests are implemented)
# RUN npm run lint
# RUN npm test

# Development image
FROM base AS development
ENV NODE_ENV=development
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "run", "dev"]

# Production image
FROM base AS production

# Set environment variables
ENV NODE_ENV=production

# Create app user for security
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nodeuser && \
    chown -R nodeuser:nodejs /app

# Copy dependencies and built application
COPY --from=deps --chown=nodeuser:nodejs /app/node_modules ./node_modules
COPY --chown=nodeuser:nodejs . .

# Switch to non-root user
USER nodeuser

# Expose the port the app will run on
EXPOSE 3000

# Command to run the application
CMD ["node", "src/server.js"]