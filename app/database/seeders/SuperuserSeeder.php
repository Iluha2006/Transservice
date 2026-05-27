<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class SuperuserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $this->command->warn('Начинаю создавать суперпользователя...');
        $superuser = User::where('email', 'superuser@i2tech.ru')->first();
        if (! $superuser) {
            User::factory()
                ->active()
                ->withVerifiedEmail('superuser@i2tech.ru')
                ->withPassword('qwerty12')
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->superuser()
                ->create();
        }
        $this->command->info('✓ Суперпользователь успешно созданы');
    }
}
