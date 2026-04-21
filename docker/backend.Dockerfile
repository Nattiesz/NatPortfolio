# ── Backend Dockerfile ────────────────────────────────────────────────────
FROM node:20-alpine

# Install dependencies for native modules (sharp, bcrypt)
RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY backend/package*.json ./
RUN npm install

COPY backend/ .

# Create uploads directory
RUN mkdir -p uploads

EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=10s --start-period=30s --retries=3 \
  CMD wget -qO- http://localhost:4000/health || exit 1

CMD ["node", "server.js"]
