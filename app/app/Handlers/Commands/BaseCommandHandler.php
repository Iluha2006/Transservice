<?php

declare(strict_types=1);

namespace App\Handlers\Commands;

use App\Enums\CommandCategoryEnum;
use App\Interfaces\CommandHandlerInterface;
use App\Interfaces\CommandInterface;
use BackedEnum;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Log;
use Throwable;

abstract class BaseCommandHandler implements CommandHandlerInterface
{
    /**
     * Выполнить команду с логированием и проверкой прав
     *
     * @throws Throwable
     */
    public function handle(CommandInterface $command): mixed
    {
        $this->startTime = microtime(true);
        $this->logCommandStart($command);

        try {
            // Проверка прав доступа
            $this->authorize($command);

            // Выполнение команды
            $result = $this->execute($command);

            $this->logCommandSuccess($command, $result);

            return $result;
        } catch (Throwable $e) {
            $this->logCommandError($command, $e);
            throw $e;
        }
    }

    /**
     * Реальное выполнение команды (переопределяется в наследниках)
     */
    abstract protected function execute(CommandInterface $command): mixed;

    /**
     * Проверка разрешений (переопределяется в наследниках)
     */
    public function authorize(CommandInterface $command): void
    {
        // По умолчанию разрешено
        // Наследники могут переопределить для своей логики
    }

    /**
     * Логирование начала выполнения команды
     */
    protected function logCommandStart(CommandInterface $command): void
    {
        $category = $this->getCommandCategory($command);

        Log::channel('commands')->info('Command started', [
            'command' => class_basename($command),
            'command_full' => get_class($command),
            'category' => $category->value,
            'category_label' => $category->getLabel(),
            'retention_days' => $category->getRetentionDays(),
            'retention_period' => $category->getRetentionPeriod(),
            'user_id' => $command->getUser()?->id,
            'user_email' => $command->getUser()?->email,
            'user_name' => $command->getUser()?->name,
            'ip' => request()->ip(),
            'user_agent' => request()->userAgent(),
            'timestamp' => now()->toIso8601String(),
            'data' => $this->getCommandData($command),
        ]);
    }

    /**
     * Логирование успешного выполнения
     */
    protected function logCommandSuccess(CommandInterface $command, mixed $result): void
    {
        $category = $this->getCommandCategory($command);

        Log::channel('commands')->info('Command completed', [
            'command' => class_basename($command),
            'command_full' => get_class($command),
            'category' => $category->value,
            'user_id' => $command->getUser()?->id,
            'user_email' => $command->getUser()?->email,
            'ip' => request()->ip(),
            'duration_ms' => $this->getExecutionDuration(),
            'timestamp' => now()->toIso8601String(),
            'result' => $this->serializeResult($result),
        ]);
    }

    /**
     * Время начала выполнения команды
     */
    private float $startTime = 0;

    /**
     * Получить длительность выполнения в миллисекундах
     */
    protected function getExecutionDuration(): int
    {
        if ($this->startTime === 0) {
            $this->startTime = microtime(true);

            return 0;
        }

        return (int) ((microtime(true) - $this->startTime) * 1000);
    }

    /**
     * Логирование ошибки
     */
    protected function logCommandError(CommandInterface $command, Throwable $exception): void
    {
        $category = $this->getCommandCategory($command);

        Log::channel('commands')->error('Command failed', [
            'command' => class_basename($command),
            'command_full' => get_class($command),
            'category' => $category->value,
            'user_id' => $command->getUser()?->id,
            'user_email' => $command->getUser()?->email,
            'ip' => request()->ip(),
            'timestamp' => now()->toIso8601String(),
            'error' => $exception->getMessage(),
            'error_class' => get_class($exception),
            'file' => $exception->getFile(),
            'line' => $exception->getLine(),
            'trace' => $exception->getTraceAsString(),
        ]);
    }

    /**
     * Получить категорию команды
     */
    protected function getCommandCategory(CommandInterface $command): CommandCategoryEnum
    {
        return CommandCategoryEnum::fromCommandClass(get_class($command));
    }

    /**
     * Получить данные команды для логирования
     */
    protected function getCommandData(CommandInterface $command): array
    {
        $reflection = new \ReflectionClass($command);
        $data = [];

        foreach ($reflection->getProperties(\ReflectionProperty::IS_PUBLIC) as $property) {
            if ($property->getName() === 'user') {
                continue; // Пропускаем пользователя
            }

            $value = $property->getValue($command);
            $data[$property->getName()] = $this->serializeValue($value);
        }

        return $data;
    }

    /**
     * Сериализация значения для логирования
     */
    protected function serializeValue(mixed $value): mixed
    {
        if ($value instanceof Model) {
            return ['id' => $value->id, 'type' => get_class($value)];
        }

        if ($value instanceof BackedEnum) {
            return $value->value;
        }

        if (is_object($value) && method_exists($value, 'toArray')) {
            return $value->toArray();
        }

        return $value;
    }

    /**
     * Сериализация результата для логирования
     */
    protected function serializeResult(mixed $result): mixed
    {
        if ($result instanceof Model) {
            return ['id' => $result->id, 'type' => get_class($result)];
        }

        if (is_bool($result)) {
            return $result;
        }

        if (is_scalar($result)) {
            return $result;
        }

        return 'Result logged';
    }
}
