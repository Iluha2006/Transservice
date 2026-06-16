<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Enums\UserPermissionEnum;
use App\Enums\UserRoleEnum;
use App\Enums\UserStatusEnum;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;

/**
 * @property User $model
 */
class UserRepository extends BaseRepository
{
    public function __construct(User $model)
    {
        parent::__construct($model);
    }

    public function findByLogin(string $login): User|Model|null
    {
        return $this->newQuery()
            ->where('email', $login)
            ->orWhereLike('phone', $login)
            ->first();
    }

    public function findByEmail(string $email): User|Model|null
    {
        return $this->newQuery()
            ->where('email', $email)
            ->first();
    }

    public function findActiveByEmail(string $email): User|Model|null
    {
        return $this->newQuery()
            ->where('email', $email)
            ->where('status', UserStatusEnum::Active)
            ->first();
    }

    public function findByPhone(string $phone): User|Model|null
    {
        return $this->newQuery()
            ->where('phone', $phone)
            ->first();
    }

    public function findByStatus(UserStatusEnum $status): Collection
    {
        return $this->newQuery()
            ->where('status', $status)
            ->get();
    }

    public function findActive(): Collection
    {
        return $this->findByStatus(UserStatusEnum::Active);
    }

    public function findByCounterpartyId(string $counterpartyId): Collection
    {
        return $this->newQuery()
            ->where('counterparty_id', $counterpartyId)
            ->get();
    }

    public function findByPermission(UserPermissionEnum $permission): Collection
    {
        return $this->newQuery()
            ->permission($permission)
            ->get();
    }

    public function findByRole(UserRoleEnum $role): Collection
    {
        return $this->newQuery()
            ->role($role)
            ->get();
    }
}
