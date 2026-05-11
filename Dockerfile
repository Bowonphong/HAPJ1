ARG BUILD_FROM=ghcr.io/hassio-addons/base:14.0.0
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM $BUILD_FROM

# Install nginx
RUN apk add --no-cache nginx

# Copy built react app to nginx html directory
COPY --from=builder /app/dist /var/www/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy root filesystem
COPY run.sh /
RUN chmod a+x /run.sh

CMD [ "/run.sh" ]
