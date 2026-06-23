<?php

declare(strict_types=1);

namespace App\Policies;

use App\Enums\UserPermissionEnum;
use App\Models\PickupPoint;
use App\Models\User;

class PickupPointPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointViewAny->value);
    }

    public function view(User $user, PickupPoint $pickupPoint): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointView->value);
    }

    public function create(User $user): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointCreate->value);
    }

    public function update(User $user, PickupPoint $pickupPoint): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointEdit->value);
    }

    public function delete(User $user, PickupPoint $pickupPoint): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointDelete->value);
    }

    public function restore(User $user, PickupPoint $pickupPoint): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointRestore->value);
    }

    public function forceDelete(User $user, PickupPoint $pickupPoint): bool
    {
        return $user->hasPermissionTo(UserPermissionEnum::PickupPointDeleteForce->value);
    }
}
