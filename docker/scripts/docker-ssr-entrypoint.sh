#!/bin/sh
set -e

echo "[ssr-entrypoint] Starting Inertia SSR server on port 13714..."

# SSR сервер слушает все интерфейсы для доступа из других контейнеров
exec node bootstrap/ssr/ssr.js
