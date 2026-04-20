# LAGOS DATA EMBASSY - SOVEREIGN NODE 01
# Target IP: 159.198.43.58

FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/server.ts ./
COPY --from=builder /app/node_modules ./node_modules

ENV NODE_ENV=production
ENV PORT=3000

# Expose the standard container port
EXPOSE 3000

# Start the Sovereign Backend
CMD ["npm", "start"]
