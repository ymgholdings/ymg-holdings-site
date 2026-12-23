FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=3000
COPY --from=build /app/dist ./dist
COPY --from=build /app/db ./db
COPY --from=build /app/package.json ./
RUN chown -R node:node /app
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/ >/dev/null || exit 1
CMD ["node", "dist/boot.js"]
