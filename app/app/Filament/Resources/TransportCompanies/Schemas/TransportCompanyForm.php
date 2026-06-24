<?php

declare(strict_types=1);

namespace App\Filament\Resources\TransportCompanies\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class TransportCompanyForm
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

                        Textarea::make('description')
                            ->label('Описание')
                            ->rows(4)
                            ->columnSpanFull()
                            ->helperText('Условия сотрудничества, примечания'),
                    ])
                    ->columns(2),

                Section::make('Контакты')
                    ->schema([
                        TextInput::make('website')
                            ->label('Веб-сайт')
                            ->url()
                            ->nullable()
                            ->maxLength(255)
                            ->placeholder('https://example.com'),

                        TextInput::make('phone')
                            ->label('Телефон')
                            ->tel()
                            ->nullable()
                            ->maxLength(50),

                        FileUpload::make('logo')
                            ->label('Логотип')
                            ->disk('public')
                            ->directory('logos')
                            ->image()
                            ->maxSize(2048)
                            ->automaticallyResizeImagesMode('contain')
                            ->automaticallyResizeImagesToWidth('200')
                            ->automaticallyResizeImagesToHeight('200')
                            ->columnSpanFull(),
                    ])
                    ->columns(2),

                Section::make('Способы доставки')
                    ->schema([
                        Repeater::make('delivery_methods')
                            ->label('Варианты доставки')
                            ->schema([
                                Select::make('type')
                                    ->label('Тип')
                                    ->options([
                                        'door' => 'До двери',
                                        'terminal' => 'До терминала',
                                        'pickup' => 'Самовывоз',
                                    ])
                                    ->required()
                                    ->native(false),

                                TextInput::make('label')
                                    ->label('Название')
                                    ->required()
                                    ->maxLength(255),

                                TextInput::make('price')
                                    ->label('Стоимость')
                                    ->numeric()
                                    ->nullable()
                                    ->step(0.01)
                                    ->minValue(0)
                                    ->placeholder('0 = бесплатно'),

                                TextInput::make('delivery_days')
                                    ->label('Срок доставки')
                                    ->placeholder('1-3 дня')
                                    ->maxLength(50),
                            ])
                            ->columns(2)
                            ->addActionLabel('Добавить способ доставки')
                            ->defaultItems(0)
                            ->collapsible(),
                    ]),
            ]);
    }
}
