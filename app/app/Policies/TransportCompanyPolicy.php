<?php

declare(strict_types=1);

namespace App\Policies;

use App\Enums\UserPermissionEnum;
use App\Models\TransportCompany;
use App\Models\User;

class TransportCompanyPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyViewAny->value);
    }

    public function view(User $user, TransportCompany $transportCompany): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyView->value);
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyCreate->value);
    }

    public function update(User $user, TransportCompany $transportCompany): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyEdit->value);
    }

    public function delete(User $user, TransportCompany $transportCompany): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyDelete->value);
    }

    public function restore(User $user, TransportCompany $transportCompany): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyRestore->value);
    }

    public function forceDelete(User $user, TransportCompany $transportCompany): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::TransportCompanyDeleteForce->value);
    }
}
