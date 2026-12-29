# Exp 11: Dockerize the Node.js + MongoDB students API (exp 9)
# Build from the experiments folder (the build context):
#   docker build -f exp11-docker/Dockerfile -t students-api .
# Run (MongoDB on the host machine):
#   docker run --rm -p 5003:5003 -e MONGO_URI=mongodb://host.docker.internal:27017 students-api
FROM node:22-alpine

WORKDIR /app

# Install only production dependencies first, so this layer is cached between code changes
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY exp09-students-api/ ./exp09-students-api/

ENV PORT=5003
EXPOSE 5003

CMD ["node", "exp09-students-api/exp09-students-api.js"]
