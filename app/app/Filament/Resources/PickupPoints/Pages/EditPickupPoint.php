<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Pages;

use App\Commands\PickupPoint\UpdatePickupPointCommand;
use App\Data\PickupPointData;
use App\Filament\Resources\PickupPoints\Actions\PickupPointDeleteAction;
use App\Filament\Resources\PickupPoints\Actions\PickupPointForceDeleteAction;
use App\Filament\Resources\PickupPoints\Actions\PickupPointRestoreAction;
use App\Filament\Resources\PickupPoints\PickupPointResource;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class EditPickupPoint extends EditRecord
{
    protected static string $resource = PickupPointResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            PickupPointDeleteAction::make(),
            PickupPointForceDeleteAction::make(),
            PickupPointRestoreAction::make(),
        ];
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        $formData = PickupPointData::from($data);
        $model = app(Dispatcher::class)->dispatch(new UpdatePickupPointCommand($record, $formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при обновлении пункта самовывоза');
    }
}
