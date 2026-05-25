#!/bin/sh
set -e

echo "[entrypoint] Caching Laravel framework..."
php artisan config:cache
php artisan route:cache
php artisan event:cache
php artisan view:cache
php artisan filament:optimize
php artisan livewire:publish --assets

echo "[entrypoint] Starting server..."
exec "$@"
