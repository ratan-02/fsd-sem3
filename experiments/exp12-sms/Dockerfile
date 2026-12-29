# Exp 12: Dockerfile for the Student Management System (React + Express + MongoDB)
# Build from the exp12-sms folder:
#   docker build -t sms .
# Run (MongoDB on the host machine, or set MONGO_URI to Atlas):
#   docker run --rm -p 5004:5004 -e MONGO_URI=mongodb://host.docker.internal:27017 sms

# Stage 1: build the React app
FROM node:22-alpine AS build
WORKDIR /app/client
COPY client/package.json client/package-lock.json ./
RUN npm ci
COPY client/ ./
RUN npm run build

# Stage 2: production server with the built React app
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=5004

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY server.js ./
COPY --from=build /app/client/dist ./client/dist

EXPOSE 5004
CMD ["node", "server.js"]
