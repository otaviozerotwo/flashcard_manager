FROM node:24-slim

WORKDIR /app
ENV NODE_ENV=development

COPY package.json package-lock.json ./
RUN npm ci

COPY --chown=node:node . .
USER node

EXPOSE 3000
CMD ["node", "--watch", "src/server.js"]