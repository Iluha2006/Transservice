<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class DeveloperSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать разработчика...');
        $developer = User::where('email', 'developer@i2tech.ru')->first();
        if (! $developer) {
            User::factory()
                ->active()
                ->withVerifiedEmail('developer@i2tech.ru')
                ->withPassword('qwerty12')
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->developer()
                ->create();
        }
        $this->command->info('✓ Разработчик успешно создан');
    }
}
