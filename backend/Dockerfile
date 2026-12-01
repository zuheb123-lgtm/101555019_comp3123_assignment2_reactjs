# backend api image
FROM node:20-alpine

WORKDIR /app

# install only the real dependencies first (better layer caching)
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

# app code
COPY src ./src

# folders the app writes to, owned by the non-root node user
RUN mkdir -p uploads logs && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=5000

# dont run as root
USER node

EXPOSE 5000

# docker checks /health every 30s (busybox wget is in alpine already)
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -qO- http://localhost:5000/health > /dev/null || exit 1

CMD ["node", "src/server.js"]
