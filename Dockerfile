FROM node:22-alpine

WORKDIR /app

# Install git
RUN apk add --no-cache git && \
    git config --global --add safe.directory /app

COPY package*.json ./
RUN npm install

COPY . .

# Dokploy clones with a token that expires, !gitpull and !reload need the public url
RUN [ ! -d .git ] || git remote set-url origin https://github.com/leafyzito/jsFolhinha.git

# Ensure cross-env is available for the CMD script
RUN npm install -g cross-env

# Run depending on the environment declared in docker-compose.yml
CMD if [ "$ENV" = "prod" ]; then \
    npm run start; \
    else \
    npm run dev; \
    fi 