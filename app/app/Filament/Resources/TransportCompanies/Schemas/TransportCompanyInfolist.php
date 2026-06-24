<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Illuminate\Support\Facades\Storage;

class TransportCompanyInfolist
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

                        TextEntry::make('description')
                            ->label('Описание')
                            ->placeholder('Нет')
                            ->columnSpanFull(),
                    ])
                    ->columns(2),

                Section::make('Контакты')
                    ->schema([
                        TextEntry::make('website')
                            ->label('Веб-сайт')
                            ->url(fn (?string $state): ?string => $state)
                            ->placeholder('Не указан')
                            ->icon('heroicon-m-globe-alt'),

                        TextEntry::make('phone')
                            ->label('Телефон')
                            ->icon('heroicon-m-phone')
                            ->copyable()
                            ->copyMessage('Телефон скопирован'),

                        TextEntry::make('logo')
                            ->label('Логотип')
                            ->formatStateUsing(fn (?string $state): ?string => $state
                                ? '<img src="'.e(Storage::disk('public')->url($state)).'" alt="Логотип" class="max-h-20 rounded" />'
                                : null
                            )
                            ->html()
                            ->placeholder('Не загружен'),
                    ])
                    ->columns(2),

                Section::make('Способы доставки')
                    ->schema([
                        TextEntry::make('delivery_methods')
                            ->label('Варианты доставки')
                            ->getStateUsing(function ($record): ?string {
                                $methods = $record->delivery_methods;

                                if (! is_array($methods) || $methods === []) {
                                    return null;
                                }

                                $lines = array_map(function (mixed $method): string {
                                    $data = is_array($method) ? $method : [];
                                    $label = e((string) ($data['label'] ?? ''));
                                    $price = isset($data['price']) ? (float) $data['price'] : null;
                                    $days = $data['delivery_days'] ?? null;

                                    $parts = [$label];
                                    if ($price !== null) {
                                        $parts[] = $price > 0 ? number_format($price, 0, ',', ' ').' ₽' : 'Бесплатно';
                                    }
                                    if ($days) {
                                        $parts[] = e((string) $days);
                                    }

                                    return '<li class="mb-1">'.implode(' — ', $parts).'</li>';
                                }, $methods);

                                return '<ul class="list-disc list-inside">'.implode('', $lines).'</ul>';
                            })
                            ->html()
                            ->placeholder('Нет'),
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
