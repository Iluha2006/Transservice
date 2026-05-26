<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Schemas;

use App\Enums\UserPermissionEnum;
use App\Enums\UserRoleEnum;
use App\Enums\UserStatusEnum;
use App\Models\User;
use Filament\Forms\Components\CheckboxList;
use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->schema([
                Section::make('Основная информация')
                    ->schema([
                        Select::make('status')
                            ->label('Статус')
                            ->options(UserStatusEnum::class)
                            ->required()
                            ->default(UserStatusEnum::Active)
                            ->native(false),

                        TextInput::make('name')
                            ->label('Имя')
                            ->required()
                            ->maxLength(100),

                        TextInput::make('lastname')
                            ->label('Фамилия')
                            ->maxLength(100),

                        TextInput::make('patronymic')
                            ->label('Отчество')
                            ->maxLength(100),

                        TextInput::make('email')
                            ->label('Email')
                            ->email()
                            ->required()
                            ->unique(ignoreRecord: true)
                            ->maxLength(255),

                        TextInput::make('phone')
                            ->label('Телефон')
                            ->tel()
                            ->maxLength(255),
                    ])
                    ->columns(2),

                Section::make('Безопасность')
                    ->schema([
                        TextInput::make('password')
                            ->label('Пароль')
                            ->password()
                            ->dehydrated(fn ($state) => filled($state))
                            ->required(fn (string $context): bool => $context === 'create')
                            ->minLength(8)
                            ->revealable()
                            ->helperText('Оставьте пустым чтобы не менять пароль'),

                        DateTimePicker::make('email_verified_at')
                            ->label('Email подтвержден')
                            ->displayFormat('d.m.Y H:i')
                            ->native(false),

                        DateTimePicker::make('phone_verified_at')
                            ->label('Телефон подтвержден')
                            ->displayFormat('d.m.Y H:i')
                            ->native(false),
                    ])
                    ->columns(2)
                    ->collapsible(),

                Section::make('Роли и разрешения')
                    ->schema([
                        Select::make('roles')
                            ->label('Роли')
                            ->options(
                                Role::query()
                                    ->orderBy('name')
                                    ->get()
                                    ->mapWithKeys(fn (Role $role) => [
                                        $role->id => UserRoleEnum::tryFrom($role->name)?->label() ?? $role->name,
                                    ])
                            )
                            ->multiple()
                            ->searchable()
                            ->preload()
                            ->native(false)
                            ->helperText('Выберите одну или несколько ролей')
                            ->visible(fn () => auth()->user()->can(UserPermissionEnum::UserRoleEdit->value)),

                        CheckboxList::make('permissions')
                            ->label('Дополнительные разрешения')
                            ->options(
                                Permission::query()
                                    ->orderBy('name')
                                    ->get()
                                    ->mapWithKeys(fn (Permission $p) => [
                                        $p->id => UserPermissionEnum::tryFrom($p->name)?->label() ?? $p->name,
                                    ])
                            )
                            ->columns(3)
                            ->searchable()
                            ->bulkToggleable()
                            ->gridDirection('row')
                            ->helperText('Прямые разрешения в дополнение к ролям (опционально)')
                            ->visible(fn () => auth()->user()->can(UserPermissionEnum::UserPermissionEdit->value)),
                    ])
                    ->visible(fn () => auth()->user()->can(UserPermissionEnum::UserRoleView->value))
                    ->columns(1)
                    ->collapsed(fn (string $context): bool => $context === 'edit')
                    ->collapsible(),

                Section::make('Дополнительная информация')
                    ->schema([
                        TextEntry::make('created_at')
                            ->label('Создан')
                            ->state(fn (User $record): ?string => $record->created_at?->format('d.m.Y H:i')),

                        TextEntry::make('updated_at')
                            ->label('Обновлен')
                            ->state(fn (User $record): ?string => $record->updated_at?->format('d.m.Y H:i')),

                        TextEntry::make('last_login_at')
                            ->label('Последний вход')
                            ->state(fn (User $record): ?string => $record->last_login_at?->format('d.m.Y H:i') ?? 'Никогда'),
                    ])
                    ->columns(3)
                    ->hiddenOn('create')
                    ->collapsed(fn (string $context): bool => $context === 'edit')
                    ->collapsible(),
            ]);
    }
}
