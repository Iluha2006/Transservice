<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies\Pages;

use App\Commands\TransportCompany\UpdateTransportCompanyCommand;
use App\Data\TransportCompanyData;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyDeleteAction;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyForceDeleteAction;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyRestoreAction;
use App\Filament\Resources\TransportCompanies\TransportCompanyResource;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class EditTransportCompany extends EditRecord
{
    protected static string $resource = TransportCompanyResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            TransportCompanyDeleteAction::make(),
            TransportCompanyForceDeleteAction::make(),
            TransportCompanyRestoreAction::make(),
        ];
    }

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function handleRecordUpdate(Model $record, array $data): Model
    {
        $formData = TransportCompanyData::from($data);
        $model = app(Dispatcher::class)->dispatch(new UpdateTransportCompanyCommand($record, $formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при обновлении транспортной компании');
    }
}
