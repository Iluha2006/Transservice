<?php

declare(strict_types=1);

use App\Commands\TransportCompany\CreateTransportCompanyCommand;
use App\Commands\TransportCompany\DeleteTransportCompanyCommand;
use App\Commands\TransportCompany\ForceDeleteTransportCompanyCommand;
use App\Commands\TransportCompany\RestoreTransportCompanyCommand;
use App\Commands\TransportCompany\UpdateTransportCompanyCommand;
use App\Data\TransportCompanyData;
use App\Enums\UserPermissionEnum;
use App\Models\TransportCompany;
use App\Models\User;
use App\Queries\TransportCompany\GetTransportCompanyQuery;
use App\Queries\TransportCompany\ListTransportCompaniesQuery;
use App\Repositories\TransportCompanyRepository;
use Database\Seeders\TransportCompanySeeder;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Bus\Dispatcher;
use Illuminate\Support\Facades\Gate;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

function createUserWithTransportCompanyPermissions(array $permissions): User
{
    app()[PermissionRegistrar::class]->forgetCachedPermissions();

    $user = User::factory()->create();

    foreach ($permissions as $name) {
        Permission::firstOrCreate(['name' => $name, 'guard_name' => 'web']);
    }

    $user->givePermissionTo($permissions);

    return $user;
}

it('creates a transport company via factory', function () {
    $company = TransportCompany::factory()->create([
        'name' => 'СДЭК',
        'description' => 'Экспресс-доставка',
        'phone' => '8-800-250-96-00',
        'website' => 'https://www.cdek.ru',
        'delivery_methods' => [
            ['type' => 'door', 'label' => 'До двери', 'price' => 500, 'delivery_days' => '1-3 дня'],
        ],
        'sort' => 10,
    ]);

    expect($company)
        ->name->toBe('СДЭК')
        ->description->toBe('Экспресс-доставка')
        ->phone->toBe('8-800-250-96-00')
        ->website->toBe('https://www.cdek.ru')
        ->is_active->toBeTrue()
        ->sort->toBe(10)
        ->delivery_methods->toBeArray()
        ->and($company->delivery_methods[0]['type'])->toBe('door');
});

it('creates an inactive transport company using factory state', function () {
    $company = TransportCompany::factory()->inactive()->create();

    expect($company->is_active)->toBeFalse();
});

it('supports soft deletes', function () {
    $company = TransportCompany::factory()->create();

    $company->delete();

    $this->assertSoftDeleted($company);
});

it('casts delivery_methods to array', function () {
    $company = TransportCompany::factory()->create([
        'delivery_methods' => [
            ['type' => 'door', 'label' => 'До двери', 'price' => 500, 'delivery_days' => '1-3'],
            ['type' => 'terminal', 'label' => 'До терминала', 'price' => 300, 'delivery_days' => '1-2'],
        ],
    ]);

    expect($company->delivery_methods)
        ->toBeArray()
        ->toHaveCount(2)
        ->and($company->delivery_methods[1]['label'])->toBe('До терминала');
});

it('retrieves active transport companies ordered by sort', function () {
    TransportCompany::factory()->create(['sort' => 20, 'name' => 'B']);
    TransportCompany::factory()->create(['sort' => 10, 'name' => 'A']);
    TransportCompany::factory()->inactive()->create(['sort' => 5, 'name' => 'Hidden']);
    TransportCompany::factory()->create(['sort' => 30, 'name' => 'C']);

    $companies = TransportCompany::where('is_active', true)->orderBy('sort')->get();

    expect($companies->pluck('name')->toArray())->toBe(['A', 'B', 'C']);
});

// ---- Authorization: deny tests ----

it('denies viewAny when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyViewAny->value, 'guard_name' => 'web']);

    $user = User::factory()->create();

    Gate::forUser($user)->authorize('viewAny', TransportCompany::class);
})->throws(AuthorizationException::class);

it('denies view when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyView->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $company = TransportCompany::factory()->create();

    Gate::forUser($user)->authorize('view', $company);
})->throws(AuthorizationException::class);

it('denies create when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyCreate->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);

    $data = new TransportCompanyData(
        name: 'Test',
    );

    app(Dispatcher::class)->dispatch(new CreateTransportCompanyCommand($data));
})->throws(AuthorizationException::class);

it('denies update when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyEdit->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $company = TransportCompany::factory()->create();

    $data = new TransportCompanyData(
        name: 'New',
        description: $company->description,
        website: $company->website,
        phone: $company->phone,
        delivery_methods: $company->delivery_methods,
        is_active: $company->is_active,
        sort: $company->sort,
    );

    app(Dispatcher::class)->dispatch(new UpdateTransportCompanyCommand($company, $data));
})->throws(AuthorizationException::class);

it('denies delete when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyDelete->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $company = TransportCompany::factory()->create();

    app(Dispatcher::class)->dispatch(new DeleteTransportCompanyCommand($company));
})->throws(AuthorizationException::class);

it('denies restore when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyRestore->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $company = TransportCompany::factory()->create();
    $company->delete();

    app(Dispatcher::class)->dispatch(new RestoreTransportCompanyCommand($company));
})->throws(AuthorizationException::class);

it('denies forceDelete when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::TransportCompanyDeleteForce->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $company = TransportCompany::factory()->create();
    $company->delete();

    app(Dispatcher::class)->dispatch(new ForceDeleteTransportCompanyCommand($company));
})->throws(AuthorizationException::class);

// ---- Repository ----

it('finds transport companies by is_active status via repository', function () {
    TransportCompany::factory()->create(['name' => 'Active 1']);
    TransportCompany::factory()->create(['name' => 'Active 2']);
    TransportCompany::factory()->inactive()->create(['name' => 'Inactive']);

    $repository = app(TransportCompanyRepository::class);
    $active = $repository->findByIsActive(true);
    $inactive = $repository->findByIsActive(false);

    expect($active)->toHaveCount(2)
        ->and($inactive)->toHaveCount(1)
        ->and($inactive->first()->name)->toBe('Inactive');
});

// ---- CQRS: Commands ----

it('creates transport company via command', function () {
    $user = createUserWithTransportCompanyPermissions([
        UserPermissionEnum::TransportCompanyCreate->value,
    ]);

    $this->actingAs($user);

    $data = new TransportCompanyData(
        name: 'Новая ТК',
        description: 'Описание',
        website: 'https://example.com',
        phone: '8-800-123-45-67',
        delivery_methods: [
            ['type' => 'door', 'label' => 'До двери', 'price' => 500, 'delivery_days' => '1-3'],
        ],
        is_active: true,
        sort: 10,
    );

    $company = app(Dispatcher::class)->dispatch(new CreateTransportCompanyCommand($data));

    expect($company)
        ->toBeInstanceOf(TransportCompany::class)
        ->name->toBe('Новая ТК')
        ->is_active->toBeTrue()
        ->sort->toBe(10);
});

it('updates transport company via command', function () {
    $user = createUserWithTransportCompanyPermissions([
        UserPermissionEnum::TransportCompanyEdit->value,
    ]);

    $this->actingAs($user);

    $company = TransportCompany::factory()->create(['name' => 'Старая ТК']);

    $data = new TransportCompanyData(
        name: 'Новая ТК',
        description: $company->description,
        website: $company->website,
        phone: $company->phone,
        delivery_methods: $company->delivery_methods,
        is_active: $company->is_active,
        sort: $company->sort,
    );

    $updated = app(Dispatcher::class)->dispatch(new UpdateTransportCompanyCommand($company, $data));

    expect($updated->name)->toBe('Новая ТК');
});

it('deletes transport company via command', function () {
    $user = createUserWithTransportCompanyPermissions([
        UserPermissionEnum::TransportCompanyDelete->value,
    ]);

    $this->actingAs($user);

    $company = TransportCompany::factory()->create();

    $result = app(Dispatcher::class)->dispatch(new DeleteTransportCompanyCommand($company));

    expect($result)->toBeTrue();
    $this->assertSoftDeleted($company);
});

it('force deletes transport company via command', function () {
    $user = createUserWithTransportCompanyPermissions([
        UserPermissionEnum::TransportCompanyDeleteForce->value,
    ]);

    $this->actingAs($user);

    $company = TransportCompany::factory()->create();
    $company->delete();

    $result = app(Dispatcher::class)->dispatch(new ForceDeleteTransportCompanyCommand($company));

    expect($result)->toBeTrue();
    $this->assertModelMissing($company);
});

it('restores transport company via command', function () {
    $user = createUserWithTransportCompanyPermissions([
        UserPermissionEnum::TransportCompanyRestore->value,
    ]);

    $this->actingAs($user);

    $company = TransportCompany::factory()->create();
    $company->delete();

    $result = app(Dispatcher::class)->dispatch(new RestoreTransportCompanyCommand($company));

    expect($result)->toBeTrue();
    $this->assertNotSoftDeleted($company);
});

// ---- CQRS: Queries ----

it('queries active transport companies', function () {
    TransportCompany::factory()->create(['name' => 'Active 1', 'sort' => 10]);
    TransportCompany::factory()->create(['name' => 'Active 2', 'sort' => 20]);
    TransportCompany::factory()->inactive()->create(['name' => 'Inactive']);

    $result = app(QueryBusInterface::class)->ask(new ListTransportCompaniesQuery(onlyActive: true));

    expect($result)
        ->toHaveCount(2)
        ->and($result->pluck('name')->toArray())->toBe(['Active 1', 'Active 2']);
});

it('queries all transport companies when onlyActive is false', function () {
    TransportCompany::factory()->create(['name' => 'Active 1']);
    TransportCompany::factory()->inactive()->create(['name' => 'Inactive']);

    $result = app(QueryBusInterface::class)->ask(new ListTransportCompaniesQuery(onlyActive: false));

    expect($result)->toHaveCount(2);
});

it('queries a single transport company by id', function () {
    $company = TransportCompany::factory()->create(['name' => 'Target']);

    $result = app(QueryBusInterface::class)->ask(new GetTransportCompanyQuery($company->id));

    expect($result)
        ->toBeInstanceOf(TransportCompany::class)
        ->name->toBe('Target');
});

it('returns active companies sorted by sort from seeder data', function () {
    $this->seed(TransportCompanySeeder::class);

    $companies = TransportCompany::where('is_active', true)
        ->orderBy('sort')
        ->get();

    expect($companies)->toHaveCount(10)
        ->and($companies->first()->name)->toBe('Деловые Линии')
        ->and($companies->last()->name)->toBe('Пони Экспресс');
});
