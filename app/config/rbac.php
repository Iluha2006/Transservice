<?php

use App\Enums\UserPermissionEnum;
use App\Enums\UserRoleEnum;

return [
    'mapping' => [
        'guards' => [
            'web' => [
                // Суперпользователь - все разрешения
                UserRoleEnum::Superuser->value => UserPermissionEnum::list(),

                // Разработчик - все разрешения
                UserRoleEnum::Developer->value => UserPermissionEnum::list(),

                // Администратор
                UserRoleEnum::Admin->value => [
                    UserPermissionEnum::AdminPanel->value,

                    // Пользователи
                    UserPermissionEnum::UserView->value,
                    UserPermissionEnum::UserViewAny->value,
                    UserPermissionEnum::UserViewTrash->value,
                    UserPermissionEnum::UserCreate->value,
                    UserPermissionEnum::UserEdit->value,
                    UserPermissionEnum::UserDelete->value,
                    UserPermissionEnum::UserRestore->value,

                    UserPermissionEnum::UserRoleView->value,
                    UserPermissionEnum::UserRoleEdit->value,
                    UserPermissionEnum::UserPermissionView->value,
                    UserPermissionEnum::UserPermissionEdit->value,

                    // Роли
                    UserPermissionEnum::RoleView->value,
                    UserPermissionEnum::RoleViewAny->value,

                    // Разрешения
                    UserPermissionEnum::PermissionView->value,
                    UserPermissionEnum::PermissionViewAny->value,

                    // Файлы
                    UserPermissionEnum::FileView->value,
                    UserPermissionEnum::FileViewAny->value,
                    UserPermissionEnum::FileCreate->value,
                    UserPermissionEnum::FileEdit->value,
                    UserPermissionEnum::FileDelete->value,

                    // Пункты самовывоза
                    UserPermissionEnum::PickupPointView->value,
                    UserPermissionEnum::PickupPointViewAny->value,
                    UserPermissionEnum::PickupPointCreate->value,
                    UserPermissionEnum::PickupPointEdit->value,
                    UserPermissionEnum::PickupPointDelete->value,
                    UserPermissionEnum::PickupPointRestore->value,
                    UserPermissionEnum::PickupPointDeleteForce->value,

                    // Транспортные компании
                    UserPermissionEnum::TransportCompanyView->value,
                    UserPermissionEnum::TransportCompanyViewAny->value,
                    UserPermissionEnum::TransportCompanyCreate->value,
                    UserPermissionEnum::TransportCompanyEdit->value,
                    UserPermissionEnum::TransportCompanyDelete->value,
                    UserPermissionEnum::TransportCompanyRestore->value,
                    UserPermissionEnum::TransportCompanyDeleteForce->value,
                ],

                // Модератор
                UserRoleEnum::Moderator->value => [
                    UserPermissionEnum::AdminPanel->value,

                    // Пользователи
                    UserPermissionEnum::UserView->value,
                    UserPermissionEnum::UserViewAny->value,

                    // Файлы
                    UserPermissionEnum::FileView->value,
                    UserPermissionEnum::FileViewAny->value,
                    UserPermissionEnum::FileCreate->value,
                    UserPermissionEnum::FileEdit->value,
                    UserPermissionEnum::FileDelete->value,
                ],

                // Пользователь - минимальные права
                UserRoleEnum::User->value => [
                    // Базовый доступ без админ панели
                    // Файлы
                    UserPermissionEnum::FileViewAny->value,
                ],

                UserRoleEnum::System->value => [
                    UserPermissionEnum::Exchange->value,
                ],
            ],
            'api' => [],
        ],
    ],
];
