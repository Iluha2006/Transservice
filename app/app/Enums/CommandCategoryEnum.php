<?php

declare(strict_types=1);

namespace App\Enums;

enum CommandCategoryEnum: string
{
    case User = 'user';
    case Other = 'other';

    /**
     * Получить период хранения логов (в днях)
     */
    public function getRetentionDays(): int
    {
        return match ($this) {
            self::User => 180,                     // Пользователи - 6 месяцев
            self::Other => 90,                     // Прочее - 3 месяца
        };
    }

    /**
     * Получить период хранения в формате для Loki
     */
    public function getRetentionPeriod(): string
    {
        return $this->getRetentionDays().' days';
    }

    /**
     * Получить label для отображения
     */
    public function getLabel(): string
    {
        return match ($this) {
            self::User => 'Пользователь',
            self::Other => 'Прочее',
        };
    }

    /**
     * Определить категорию по классу команды
     */
    public static function fromCommandClass(string $commandClass): self
    {
        return match (true) {
            str_contains($commandClass, '\\User\\') => self::User,
            default => self::Other,
        };
    }
}
