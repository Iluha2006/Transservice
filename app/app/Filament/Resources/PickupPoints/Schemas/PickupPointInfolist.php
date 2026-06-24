<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class PickupPointInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->schema([
                Section::make('Основная информация')
                    ->schema([
                        TextEntry::make('is_active')
                            ->label('Статус')
                            ->badge()
                            ->formatStateUsing(fn (bool $state): string => $state ? 'Активен' : 'Неактивен')
                            ->color(fn (bool $state): string => $state ? 'success' : 'danger'),

                        TextEntry::make('sort')
                            ->label('Порядок сортировки'),

                        TextEntry::make('name')
                            ->label('Название')
                            ->weight('bold')
                            ->columnSpanFull(),

                        TextEntry::make('address')
                            ->label('Адрес')
                            ->columnSpanFull(),

                        TextEntry::make('description')
                            ->label('Описание')
                            ->placeholder('Нет')
                            ->columnSpanFull(),
                    ])
                    ->columns(2),

                Section::make('Контакты')
                    ->schema([
                        TextEntry::make('phone')
                            ->label('Телефон')
                            ->icon('heroicon-m-phone')
                            ->copyable()
                            ->copyMessage('Телефон скопирован'),

                        TextEntry::make('email')
                            ->label('Email')
                            ->placeholder('Не указан')
                            ->icon('heroicon-m-envelope')
                            ->copyable()
                            ->copyMessage('Email скопирован'),
                    ])
                    ->columns(2),

                Section::make('Координаты на карте')
                    ->schema([
                        TextEntry::make('latitude')
                            ->label('Широта'),

                        TextEntry::make('longitude')
                            ->label('Долгота'),
                    ])
                    ->columns(2),

                Section::make('Режим работы')
                    ->schema([
                        TextEntry::make('opening_hours')
                            ->label('Часы работы')
                            ->placeholder('Не указаны')
                            ->html()
                            ->formatStateUsing(fn (?string $state): ?string => $state !== null
                                ? nl2br(e($state))
                                : null
                            ),
                    ]),

                Section::make('Системная информация')
                    ->schema([
                        TextEntry::make('created_at')
                            ->label('Создан')
                            ->dateTime('d.m.Y H:i'),

                        TextEntry::make('updated_at')
                            ->label('Обновлён')
                            ->dateTime('d.m.Y H:i'),
                    ])
                    ->columns(2),
            ]);
    }
}
