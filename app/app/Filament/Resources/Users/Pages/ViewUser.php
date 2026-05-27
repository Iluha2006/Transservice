<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Pages;

use App\Filament\Resources\Users\Actions\GenerateApiTokenAction;
use App\Filament\Resources\Users\Actions\UserDeleteAction;
use App\Filament\Resources\Users\Actions\UserForceDeleteAction;
use App\Filament\Resources\Users\Actions\UserRestoreAction;
use App\Filament\Resources\Users\UserResource;
use Filament\Actions\EditAction;
use Filament\Resources\Pages\ViewRecord;

class ViewUser extends ViewRecord
{
    protected static string $resource = UserResource::class;

    protected function getHeaderActions(): array
    {
        return [
            GenerateApiTokenAction::make(),
            EditAction::make(),
            UserDeleteAction::make(),
            UserForceDeleteAction::make(),
            UserRestoreAction::make(),
        ];
    }
}
