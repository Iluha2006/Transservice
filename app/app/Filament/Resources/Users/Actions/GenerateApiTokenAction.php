<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Actions;

use App\Enums\UserPermissionEnum;
use App\Models\User;
use Filament\Actions\Action;
use Filament\Notifications\Notification;
use Filament\Support\Colors\Color;
use Filament\Support\Icons\Heroicon;

class GenerateApiTokenAction extends Action
{
    public static function getDefaultName(): ?string
    {
        return 'generateApiToken';
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->label('Сгенерировать API токен')
            ->icon(Heroicon::Key)
            ->color(Color::Green)
            ->requiresConfirmation()
            ->modalHeading('Генерация API токена')
            ->modalDescription('После генерации нового токена, все старые токены будут отозваны. Токен будет показан в уведомлении — скопируйте его сразу.')
            ->modalSubmitActionLabel('Сгенерировать')
            ->modalCancelActionLabel('Отмена')
            ->modalIcon(Heroicon::Key)
            ->modalSubmitAction(fn ($action) => $action->color(Color::Green))
            ->action(function (User $record) {
                // Генерируем токен только для пользователей, у которых есть роль с разрешением Exchange
                $hasRoleWithExchange = $record->roles()
                    ->whereHas('permissions', function ($q) {
                        $q->where('name', UserPermissionEnum::Exchange->value);
                    })
                    ->exists();

                if (! $hasRoleWithExchange) {
                    throw new \Exception('Токен может быть сгенерирован только для пользователей с ролью, имеющей разрешение Exchange.');
                }

                // Отозвать все старые токены
                $record->tokens()->delete();

                // Создать новый токен
                $token = $record->createToken(
                    'api-token-'.now()->format('Y-m-d-H-i-s'),
                    [UserPermissionEnum::Exchange->value]
                );

                $plainTextToken = $token->plainTextToken;

                // Отправляем уведомление с токеном
                Notification::make()
                    ->title('Токен сгенерирован')
                    ->body("Скопируйте токен сейчас — он не будет показан повторно:\n\n{$plainTextToken}")
                    ->success()
                    ->persistent()
                    ->send();
            });
    }
}
