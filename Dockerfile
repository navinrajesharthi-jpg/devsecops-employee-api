FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./

RUN npm ci --omit=dev && npm cache clean --force

# Copy application source
COPY src/ ./src/

# Run as non-root user
USER node

EXPOSE 3000

ENV NODE_ENV=production

CMD ["npm", "start"]
