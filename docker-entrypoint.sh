#!/bin/sh
set -e

echo "Setting up database..."

# Устанавливаем переменную окружения для базы данных
export DATABASE_URL="file:/backend/data/database.db"

# Проверяем существует ли база данных
if [ ! -f "/backend/data/database.db" ]; then
    echo "Database file does not exist, copying template..."
    cp /backend/database-template.db /backend/data/database.db
    echo "Database initialized from template"
else
    echo "Database file already exists"
fi

echo "Applying database migrations..."
npx prisma migrate deploy

echo "Starting application..."
exec node dist/main.js
