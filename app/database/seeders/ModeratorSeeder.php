<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class ModeratorSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать модераторов...');
        User::factory(5)
            ->withoutTwoFactor()
            ->withoutPhone()
            ->withoutRememberToken()
            ->withoutLastLoginAt()
            ->moderator()
            ->create();
        $this->command->info('✓ Модераторы успешно созданы');
    }
}
