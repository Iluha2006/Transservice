<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать пользователей...');
        User::factory(50)
            ->withoutTwoFactor()
            ->withoutEmail()
            ->withoutPassword()
            ->withoutRememberToken()
            ->withoutLastLoginAt()
            ->user()
            ->create();
        $this->command->info('✓ Пользователи успешно созданы');
    }
}
