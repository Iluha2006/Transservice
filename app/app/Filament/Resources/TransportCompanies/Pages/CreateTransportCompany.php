<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies\Pages;

use App\Commands\TransportCompany\CreateTransportCompanyCommand;
use App\Data\TransportCompanyData;
use App\Filament\Resources\TransportCompanies\TransportCompanyResource;
use Filament\Resources\Pages\CreateRecord;
use Illuminate\Bus\Dispatcher;
use Illuminate\Database\Eloquent\Model;
use RuntimeException;

class CreateTransportCompany extends CreateRecord
{
    protected static string $resource = TransportCompanyResource::class;

    protected function getRedirectUrl(): string
    {
        return $this->getResource()::getUrl('index');
    }

    protected function handleRecordCreation(array $data): Model
    {
        $formData = TransportCompanyData::from($data);
        $model = app(Dispatcher::class)->dispatch(new CreateTransportCompanyCommand($formData));

        return $model instanceof Model ? $model : throw new RuntimeException('Ошибка при создании транспортной компании');
    }
}
