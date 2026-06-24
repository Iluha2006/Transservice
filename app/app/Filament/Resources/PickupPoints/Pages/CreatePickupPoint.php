<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Pages;

use App\Commands\PickupPoint\CreatePickupPointCommand;
use App\Data\PickupPointData;
use App\Filament\Resources\PickupPoints\PickupPointResource;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class CreatePickupPoint extends CreateRecord
{
    protected static string $resource = PickupPointResource::class;

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function handleRecordCreation(array $data): Model
    {
        $formData = PickupPointData::from($data);
        $model = app(Dispatcher::class)->dispatch(new CreatePickupPointCommand($formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при создании пункта самовывоза');
    }
}
