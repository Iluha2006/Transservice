<?php

declare(strict_types=1);

namespace App\Observers;

use App\Models\User;
use Illuminate\Support\Facades\Cache;

/**
 * Observer для модели User
 *
 * Автоматически очищает кеш при изменениях используя теги из Query классов
 */
class UserObserver
{
    private string $allTag;

    private string $activeTag;

    private string $cachePrefix;

    public function __construct()
    {
        $this->allTag = config('user.cache_tag_all', 'users');
        $this->activeTag = config('user.cache_tag_active', 'active_users');
        $this->cachePrefix = config('user.cache_prefix', 'user:');
    }

    public function created(User $user): void
    {
        if ($user->isActive()) {
            $this->clearActiveCache();
        }
        $this->clearAllCache();
    }

    public function updated(User $user): void
    {
        if ($user->wasChanged('status')) {
            $this->clearActiveCache();
        }
        $this->clearEntityCache($user);
        $this->clearAllCache();
    }

    public function deleted(User $user): void
    {
        $this->clearEntityCache($user);
        $this->clearActiveCache();
        $this->clearAllCache();
    }

    public function restored(User $user): void
    {
        $this->clearActiveCache();
        $this->clearAllCache();
    }

    private function clearEntityCache(User $user): void
    {
        Cache::tags(["{$this->cachePrefix}{$user->id}"])->flush();
        Cache::tags(["{$this->cachePrefix}{$user->uuid}"])->flush();
    }

    private function clearActiveCache(): void
    {
        Cache::tags([$this->activeTag])->flush();
    }

    private function clearAllCache(): void
    {
        Cache::forget('nav_badge:'.User::class);
        Cache::tags([$this->allTag])->flush();
    }
}
