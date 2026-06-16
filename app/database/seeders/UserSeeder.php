<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use GeekCo\CommerceJson\Database\Seeders\CounterpartySeeder;
use GeekCo\CommerceJson\Models\Counterparty;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $this->command->warn('Начинаю создавать тестовых пользователей...');

        if (Counterparty::count() === 0) {
            $this->call(CounterpartySeeder::class);
        }

        $counterparties = Counterparty::query()->limit(5)->get();

        if ($counterparties->count() < 5) {
            $this->command->error('Недостаточно контрагентов в БД. Сначала запустите LoadTestDatabaseSeeder.');

            return;
        }

        foreach ($counterparties as $i => $counterparty) {
            $n = $i + 1;
            $email = "user{$n}@i2tech.ru";

            if (User::where('email', $email)->exists()) {
                $this->command->warn("  Пользователь {$email} уже существует, пропускаю");

                continue;
            }

            User::factory()
                ->active()
                ->withVerifiedEmail($email)
                ->withPassword('qwerty12')
                ->withCounterparty($counterparty->id)
                ->withoutTwoFactor()
                ->withoutPhone()
                ->withoutRememberToken()
                ->withoutLastLoginAt()
                ->user()
                ->create();
        }

        $this->command->info('✓ Тестовые пользователи успешно созданы');
    }
}
