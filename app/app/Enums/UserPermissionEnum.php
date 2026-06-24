<?php

declare(strict_types=1);

namespace App\Enums;

enum UserPermissionEnum: string
{
    case AdminPanel = 'admin.panel';

    case UserView = 'user.view';
    case UserViewAny = 'user.view.any';
    case UserViewTrash = 'user.view.trash';
    case UserCreate = 'user.create';
    case UserEdit = 'user.edit';
    case UserDelete = 'user.delete';
    case UserDeleteForce = 'user.delete.force';
    case UserRestore = 'user.restore';

    case UserRoleView = 'user.role.view';
    case UserRoleEdit = 'user.role.edit';
    case UserRoleDelete = 'user.role.delete';

    case UserPermissionView = 'user.permission.view';
    case UserPermissionEdit = 'user.permission.edit';
    case UserPermissionDelete = 'user.permission.delete';

    case RoleView = 'role.view';
    case RoleViewAny = 'role.view.any';

    case PermissionView = 'permission.view';
    case PermissionViewAny = 'permission.view.any';

    case FileView = 'file.view';
    case FileViewAny = 'file.view.any';
    case FileCreate = 'file.create';
    case FileEdit = 'file.edit';
    case FileDelete = 'file.delete';

    case Exchange = 'exchange';

    case PickupPointView = 'pickup-point.view';
    case PickupPointViewAny = 'pickup-point.view.any';
    case PickupPointCreate = 'pickup-point.create';
    case PickupPointEdit = 'pickup-point.edit';
    case PickupPointDelete = 'pickup-point.delete';
    case PickupPointDeleteForce = 'pickup-point.delete.force';
    case PickupPointRestore = 'pickup-point.restore';

    case TransportCompanyView = 'transport-company.view';
    case TransportCompanyViewAny = 'transport-company.view.any';
    case TransportCompanyCreate = 'transport-company.create';
    case TransportCompanyEdit = 'transport-company.edit';
    case TransportCompanyDelete = 'transport-company.delete';
    case TransportCompanyDeleteForce = 'transport-company.delete.force';
    case TransportCompanyRestore = 'transport-company.restore';

    public static function list(): array
    {
        return array_map(fn (self $item) => $item->value, self::cases());
    }

    public static function forForm(): array
    {
        return [
            self::AdminPanel->value => 'Доступ в административную панель',

            self::UserView->value => 'Просмотр пользователя',
            self::UserViewAny->value => 'Просмотр всех пользователей',
            self::UserViewTrash->value => 'Просмотр удалённых пользователей',
            self::UserCreate->value => 'Создание пользователя',
            self::UserEdit->value => 'Редактирование пользователя',
            self::UserDelete->value => 'Удаление пользователя',
            self::UserDeleteForce->value => 'Полное удаление пользователя',
            self::UserRestore->value => 'Восстановление пользователя',

            self::UserRoleView->value => 'Просмотр роли пользователя',
            self::UserRoleEdit->value => 'Редактирование роли пользователя',
            self::UserRoleDelete->value => 'Удаление роли пользователя',

            self::UserPermissionView->value => 'Просмотр разрешения пользователя',
            self::UserPermissionEdit->value => 'Редактирование разрешения пользователя',
            self::UserPermissionDelete->value => 'Удаление разрешения пользователя',

            self::RoleView->value => 'Просмотр роли',
            self::RoleViewAny->value => 'Просмотр всех ролей',

            self::PermissionView->value => 'Просмотр разрешения',
            self::PermissionViewAny->value => 'Просмотр всех разрешений',

            self::FileView->value => 'Просмотр файла',
            self::FileViewAny->value => 'Просмотр всех файлов',
            self::FileCreate->value => 'Создание файла',
            self::FileEdit->value => 'Изменение файла',
            self::FileDelete->value => 'Удаление файла',

            self::Exchange->value => 'Обмен данными с 1С',

            self::PickupPointView->value => 'Просмотр пункта самовывоза',
            self::PickupPointViewAny->value => 'Просмотр всех пунктов самовывоза',
            self::PickupPointCreate->value => 'Создание пункта самовывоза',
            self::PickupPointEdit->value => 'Редактирование пункта самовывоза',
            self::PickupPointDelete->value => 'Удаление пункта самовывоза',
            self::PickupPointDeleteForce->value => 'Полное удаление пункта самовывоза',
            self::PickupPointRestore->value => 'Восстановление пункта самовывоза',

            self::TransportCompanyView->value => 'Просмотр транспортной компании',
            self::TransportCompanyViewAny->value => 'Просмотр всех транспортных компаний',
            self::TransportCompanyCreate->value => 'Создание транспортной компании',
            self::TransportCompanyEdit->value => 'Редактирование транспортной компании',
            self::TransportCompanyDelete->value => 'Удаление транспортной компании',
            self::TransportCompanyDeleteForce->value => 'Полное удаление транспортной компании',
            self::TransportCompanyRestore->value => 'Восстановление транспортной компании',
        ];
    }

    public function label(): string
    {
        return self::forForm()[$this->value];
    }
}
