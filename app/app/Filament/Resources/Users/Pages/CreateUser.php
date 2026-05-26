<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Pages;

use App\Commands\User\CreateUserCommand;
use App\Data\Filament\User\UserFormData;
use App\Filament\Resources\Users\UserResource;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class CreateUser extends CreateRecord
{
    protected static string $resource = UserResource::class;

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function handleRecordCreation(array $data): Model
    {
        $formData = UserFormData::from($data);
        $model = app(Dispatcher::class)->dispatch(new CreateUserCommand($formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при создании пользователя');
    }
}
