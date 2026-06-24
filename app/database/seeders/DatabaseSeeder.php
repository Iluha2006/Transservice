<?php

declare(strict_types=1);

namespace Database\Seeders;

use GeekCo\CommerceJson\Database\Seeders\LoadTestDatabaseSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RolesAndPermissionsSeeder::class,
            SuperuserSeeder::class,
            AdminSeeder::class,
            ModeratorSeeder::class,
            DeveloperSeeder::class,
            SystemUserSeeder::class,
            LoadTestDatabaseSeeder::class,
            UserSeeder::class,
            PickupPointSeeder::class,
            TransportCompanySeeder::class,
        ]);
    }
}
