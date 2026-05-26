<?php

declare(strict_types=1);

namespace App\Commands;

use App\Interfaces\CommandInterface;
use App\Models\User;

abstract readonly class BaseCommand implements CommandInterface
{
    public function __construct(
        protected ?User $user = null
    ) {}

    public function getUser(): ?User
    {
        return $this->user;
    }
}
