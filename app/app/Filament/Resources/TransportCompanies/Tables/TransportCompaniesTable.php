<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies\Tables;

use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyDeleteAction;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyDeleteBulkAction;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyForceDeleteBulkAction;
use App\Filament\Resources\TransportCompanies\Actions\TransportCompanyRestoreBulkAction;
use Filament\Actions\ActionGroup;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Forms\Components\DatePicker;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\Filter;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Filters\TrashedFilter;
use Filament\Tables\Table;

class TransportCompaniesTable
{
    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                IconColumn::make('is_active')
                    ->label('Активен')
                    ->boolean()
                    ->trueIcon('heroicon-o-check-circle')
                    ->falseIcon('heroicon-o-x-circle')
                    ->trueColor('success')
                    ->falseColor('danger')
                    ->sortable()
                    ->toggleable(),

                TextColumn::make('sort')
                    ->label('Сортировка')
                    ->sortable()
                    ->toggleable(),

                ImageColumn::make('logo')
                    ->label('Логотип')
                    ->disk('public')
                    ->square()
                    ->size(40)
                    ->toggleable(),

                TextColumn::make('name')
                    ->label('Название')
                    ->weight('bold')
                    ->searchable()
                    ->sortable()
                    ->toggleable(),

                TextColumn::make('website')
                    ->label('Сайт')
                    ->icon('heroicon-m-globe-alt')
                    ->searchable()
                    ->toggleable(),

                TextColumn::make('phone')
                    ->label('Телефон')
                    ->icon('heroicon-m-phone')
                    ->searchable()
                    ->toggleable(),

                TextColumn::make('delivery_methods')
                    ->label('Способы доставки')
                    ->formatStateUsing(fn (mixed $state): string => is_array($state) ? count($state).' вар.' : '—')
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('created_at')
                    ->label('Создан')
                    ->dateTime('d.m.Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('updated_at')
                    ->label('Обновлён')
                    ->dateTime('d.m.Y H:i')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),

                TextColumn::make('id')
                    ->label('ID')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('is_active')
                    ->label('Статус')
                    ->options([
                        1 => 'Активен',
                        0 => 'Неактивен',
                    ])
                    ->native(false),

                Filter::make('created_at')
                    ->label('Дата создания')
                    ->form([
                        DatePicker::make('created_from')
                            ->label('С')
                            ->native(false),
                        DatePicker::make('created_until')
                            ->label('По')
                            ->native(false),
                    ])
                    ->query(function ($query, array $data) {
                        return $query
                            ->when($data['created_from'], fn ($q, $date) => $q->whereDate('created_at', '>=', $date))
                            ->when($data['created_until'], fn ($q, $date) => $q->whereDate('created_at', '<=', $date));
                    }),

                TrashedFilter::make(),
            ])
            ->recordActions([
                ActionGroup::make([
                    ViewAction::make(),
                    EditAction::make(),
                    TransportCompanyDeleteAction::make(),
                ]),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    TransportCompanyDeleteBulkAction::make(),
                    TransportCompanyForceDeleteBulkAction::make(),
                    TransportCompanyRestoreBulkAction::make(),
                ]),
            ])
            ->deferLoading()
            ->defaultSort('sort')
            ->emptyStateHeading('Нет транспортных компаний')
            ->emptyStateIcon('heroicon-o-truck');
    }
}
