# ── Frontend Dockerfile ───────────────────────────────────────────────────
# Stage 1: Build
FROM node:20-alpine AS builder

# Define build arguments for Vite
ARG VITE_API_BASE_URL
ARG VITE_ADMIN_PATH

# Set as environment variables for build time
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_ADMIN_PATH=$VITE_ADMIN_PATH

WORKDIR /app
COPY frontend/package*.json ./
RUN npm install

COPY frontend/ .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine AS production

COPY --from=builder /app/dist /usr/share/nginx/html
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
