<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class ModeratorSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать модератора...');
        $moderator = User::where('email', 'moderator@i2tech.ru')->first();
        if (! $moderator) {
            User::factory()
                ->active()
                ->withVerifiedEmail('moderator@i2tech.ru')
                ->withPassword('qwerty12')
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->moderator()
                ->create();
        }
        $this->command->info('✓ Модератор успешно создан');
    }
}
