<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Pages;

use App\Commands\User\UpdateUserCommand;
use App\Data\Filament\User\UserFormData;
use App\Filament\Resources\Users\Actions\UserDeleteAction;
use App\Filament\Resources\Users\Actions\UserForceDeleteAction;
use App\Filament\Resources\Users\Actions\UserRestoreAction;
use App\Filament\Resources\Users\UserResource;
use App\Models\User;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class EditUser extends EditRecord
{
    protected static string $resource = UserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            UserDeleteAction::make(),
            UserForceDeleteAction::make(),
            UserRestoreAction::make(),
        ];
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function mutateFormDataBeforeFill(array $data): array
    {
        /** @var User $record */
        $record = $this->getRecord();

        $data['roles'] = $record->roles->pluck('id')->toArray();

        $data['permissions'] = $record->permissions->pluck('id')->toArray();

        return $data;
    }

    /**
     * @param  User  $record
     */
    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        $formData = UserFormData::from($data);
        $model = app(Dispatcher::class)->dispatch(new UpdateUserCommand($record, $formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при обновлении пользователя');
    }
}
