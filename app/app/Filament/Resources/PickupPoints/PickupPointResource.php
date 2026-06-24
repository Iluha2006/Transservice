<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints;

use App\Filament\Resources\PickupPoints\Pages\CreatePickupPoint;
use App\Filament\Resources\PickupPoints\Pages\EditPickupPoint;
use App\Filament\Resources\PickupPoints\Pages\ListPickupPoints;
use App\Filament\Resources\PickupPoints\Pages\ViewPickupPoint;
use App\Filament\Resources\PickupPoints\Schemas\PickupPointForm;
use App\Filament\Resources\PickupPoints\Schemas\PickupPointInfolist;
use App\Filament\Resources\PickupPoints\Tables\PickupPointsTable;
use App\Models\PickupPoint;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

class PickupPointResource extends Resource
{
    protected static ?string $model = PickupPoint::class;

    protected static ?string $slug = 'pickup-points';

    protected static string|null|BackedEnum $navigationIcon = Heroicon::OutlinedMapPin;

    protected static ?string $navigationLabel = 'Пункты самовывоза';

    protected static ?string $modelLabel = 'Пункт самовывоза';

    protected static ?string $pluralModelLabel = 'Пункты самовывоза';

    protected static string|null|UnitEnum $navigationGroup = 'Доставка';

    protected static ?int $navigationSort = 10;

    public static function form(Schema $schema): Schema
    {
        return PickupPointForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return PickupPointInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return PickupPointsTable::table($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListPickupPoints::route('/'),
            'create' => CreatePickupPoint::route('/create'),
            'view' => ViewPickupPoint::route('/{record}'),
            'edit' => EditPickupPoint::route('/{record}/edit'),
        ];
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery();
    }

    public static function getGloballySearchableAttributes(): array
    {
        return ['name', 'address', 'phone'];
    }
}
