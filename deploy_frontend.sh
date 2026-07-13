#!/bin/bash
set -e

echo "Starting Deployment for Frontend..."

# Navegar al directorio del proyecto
cd /www/wwwroot/store.fulfillec.com

# Instalar dependencias
npm install --legacy-peer-deps

# Construir el proyecto Next.js
npm run build

# Reiniciar el proceso con PM2
# Intentamos reiniciar si ya existe, de lo contrario lo iniciamos
pm2 restart ecoshop-front || pm2 start npm --name "ecoshop-front" -- start

echo "Deployment finished successfully!"
