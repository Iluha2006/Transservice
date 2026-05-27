<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать администратора...');
        $admin = User::where('email', 'admin@i2tech.ru')->first();
        if (! $admin) {
            User::factory()
                ->active()
                ->withVerifiedEmail('admin@i2tech.ru')
                ->withPassword('qwerty12')
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->admin()
                ->create();
        }
        $this->command->info('✓ Администратор успешно создан');
    }
}
