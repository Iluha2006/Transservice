<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Schemas;

use App\Models\PickupPoint;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class PickupPointForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->schema([
                Section::make('Основная информация')
                    ->schema([
                        Toggle::make('is_active')
                            ->label('Активен')
                            ->default(true),

                        TextInput::make('sort')
                            ->label('Порядок сортировки')
                            ->integer()
                            ->default(0)
                            ->minValue(0)
                            ->helperText('Меньшее значение — выше в списке'),

                        TextInput::make('name')
                            ->label('Название')
                            ->required()
                            ->maxLength(255)
                            ->columnSpanFull(),

                        Textarea::make('address')
                            ->label('Адрес')
                            ->required()
                            ->rows(3)
                            ->maxLength(500)
                            ->columnSpanFull(),

                        Textarea::make('description')
                            ->label('Описание')
                            ->rows(4)
                            ->columnSpanFull()
                            ->helperText('Дополнительная информация о пункте выдачи (ориентиры, особенности проезда)'),
                    ])
                    ->columns(2),

                Section::make('Контакты')
                    ->schema([
                        TextInput::make('phone')
                            ->label('Телефон')
                            ->tel()
                            ->nullable()
                            ->maxLength(50),

                        TextInput::make('email')
                            ->label('Email')
                            ->email()
                            ->maxLength(255),
                    ])
                    ->columns(2),

                Section::make('Координаты на карте')
                    ->schema([
                        TextInput::make('latitude')
                            ->label('Широта')
                            ->required()
                            ->numeric()
                            ->step(0.0000001)
                            ->minValue(-90)
                            ->maxValue(90)
                            ->helperText('Например: 55.751244'),

                        TextInput::make('longitude')
                            ->label('Долгота')
                            ->required()
                            ->numeric()
                            ->step(0.0000001)
                            ->minValue(-180)
                            ->maxValue(180)
                            ->helperText('Например: 37.618423'),
                    ])
                    ->columns(2),

                Section::make('Режим работы')
                    ->schema([
                        Textarea::make('opening_hours')
                            ->label('Часы работы')
                            ->rows(5)
                            ->placeholder("Пн-Пт: 09:00–19:00\nСб: 10:00–17:00\nВс: выходной")
                            ->helperText('Каждая строка — отдельная запись'),
                    ])
                    ->columns(null),

                Section::make('Системная информация')
                    ->schema([
                        TextEntry::make('created_at')
                            ->label('Создан')
                            ->state(fn (PickupPoint $record): ?string => $record->created_at?->format('d.m.Y H:i')),

                        TextEntry::make('updated_at')
                            ->label('Обновлен')
                            ->state(fn (PickupPoint $record): ?string => $record->updated_at?->format('d.m.Y H:i')),
                    ])
                    ->columns(2)
                    ->hiddenOn('create')
                    ->collapsible(),
            ]);
    }
}
