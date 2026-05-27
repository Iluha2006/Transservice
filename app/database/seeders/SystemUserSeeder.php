<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class SystemUserSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать системного пользователя...');
        $system = User::where('email', 'exchange@i2tech.ru')->first();
        if (! $system) {
            User::factory()
                ->active()
                ->withVerifiedEmail('exchange@i2tech.ru')
                ->withPassword('qwerty12')
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->system()
                ->create();
        }
        $this->command->info('✓ Системный пользователь успешно создан');
    }
}
