<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies;

use App\Filament\Resources\TransportCompanies\Pages\CreateTransportCompany;
use App\Filament\Resources\TransportCompanies\Pages\EditTransportCompany;
use App\Filament\Resources\TransportCompanies\Pages\ListTransportCompanies;
use App\Filament\Resources\TransportCompanies\Pages\ViewTransportCompany;
use App\Filament\Resources\TransportCompanies\Schemas\TransportCompanyForm;
use App\Filament\Resources\TransportCompanies\Schemas\TransportCompanyInfolist;
use App\Filament\Resources\TransportCompanies\Tables\TransportCompaniesTable;
use App\Models\TransportCompany;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use UnitEnum;

class TransportCompanyResource extends Resource
{
    protected static ?string $model = TransportCompany::class;

    protected static ?string $slug = 'transport-companies';

    protected static string|null|BackedEnum $navigationIcon = Heroicon::OutlinedTruck;

    protected static ?string $navigationLabel = 'Транспортные компании';

    protected static ?string $modelLabel = 'Транспортная компания';

    protected static ?string $pluralModelLabel = 'Транспортные компании';

    protected static string|null|UnitEnum $navigationGroup = 'Доставка';

    protected static ?int $navigationSort = 20;

    public static function form(Schema $schema): Schema
    {
        return TransportCompanyForm::configure($schema);
    }

    public static function infolist(Schema $schema): Schema
    {
        return TransportCompanyInfolist::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return TransportCompaniesTable::table($table);
    }

    public static function getPages(): array
    {
        return [
            'index' => ListTransportCompanies::route('/'),
            'create' => CreateTransportCompany::route('/create'),
            'view' => ViewTransportCompany::route('/{record}'),
            'edit' => EditTransportCompany::route('/{record}/edit'),
        ];
    }

    public static function getEloquentQuery(): Builder
    {
        return parent::getEloquentQuery();
    }

    public static function getGloballySearchableAttributes(): array
    {
        return ['name', 'description', 'phone'];
    }
}
