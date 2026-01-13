FROM node:20-alpine AS base
WORKDIR /backend

FROM base AS deps
COPY package*.json ./
RUN npm ci

FROM base AS build
ENV NODE_ENV=development
COPY --from=deps /backend/node_modules ./node_modules
COPY . .
RUN npx prisma generate

# Генерируем начальную базу данных с применением миграций
RUN mkdir -p /tmp/db && \
    DATABASE_URL="file:/tmp/db/database.db" npx prisma migrate deploy

RUN npm run build

FROM node:20-alpine AS production
WORKDIR /backend
ENV NODE_ENV=production

# Установка зависимостей для production (включая Prisma CLI для миграций)
COPY package*.json ./
RUN npm ci --omit=dev && \
    npm install prisma && \
    npm cache clean --force

# Копирование схемы Prisma и миграций
COPY prisma ./prisma
COPY --from=build /backend/generated ./generated

# Копирование собранного приложения
COPY --from=build /backend/dist ./dist

# Копирование готовой базы данных как шаблон
COPY --from=build /tmp/db/database.db ./database-template.db

# Копирование стартового скрипта
COPY docker-entrypoint.sh ./
RUN chmod +x docker-entrypoint.sh

# Создание директории для базы данных и установка прав
RUN mkdir -p /backend/data && \
    chown -R node:node /backend/data && \
    chown node:node /backend/database-template.db

USER node
EXPOSE 3000

# Использование стартового скрипта
ENTRYPOINT ["./docker-entrypoint.sh"]