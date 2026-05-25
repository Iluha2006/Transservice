#!/bin/sh
set -e

echo "[scheduler] Caching Laravel framework..."
php artisan config:cache
php artisan route:cache
php artisan event:cache
php artisan view:cache

echo "[scheduler] Starting scheduler worker..."
exec php artisan schedule:work
