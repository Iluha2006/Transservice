<?php

declare(strict_types=1);

use App\Commands\PickupPoint\CreatePickupPointCommand;
use App\Commands\PickupPoint\DeletePickupPointCommand;
use App\Commands\PickupPoint\ForceDeletePickupPointCommand;
use App\Commands\PickupPoint\RestorePickupPointCommand;
use App\Commands\PickupPoint\UpdatePickupPointCommand;
use App\Data\PickupPointData;
use App\Enums\UserPermissionEnum;
use App\Models\PickupPoint;
use App\Models\User;
use App\Queries\PickupPoint\GetPickupPointQuery;
use App\Queries\PickupPoint\ListPickupPointsQuery;
use App\Repositories\PickupPointRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Bus\Dispatcher;
use Illuminate\Support\Facades\Gate;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\PermissionRegistrar;

function createUserWithPickupPointPermissions(array $permissions): User
{
    app()[PermissionRegistrar::class]->forgetCachedPermissions();

    $user = User::factory()->create();

    foreach ($permissions as $name) {
        Permission::firstOrCreate(['name' => $name, 'guard_name' => 'web']);
    }

    $user->givePermissionTo($permissions);

    return $user;
}

it('creates a pickup point via factory', function () {
    $point = PickupPoint::factory()->create([
        'name' => 'Основной склад',
        'address' => 'г. Москва, ул. Ленина, д. 1',
        'phone' => '+7 (495) 123-45-67',
        'latitude' => 55.7558,
        'longitude' => 37.6173,
        'sort' => 10,
    ]);

    expect($point)
        ->name->toBe('Основной склад')
        ->address->toBe('г. Москва, ул. Ленина, д. 1')
        ->phone->toBe('+7 (495) 123-45-67')
        ->sort->toBe(10)
        ->is_active->toBeTrue()
        ->and((float) $point->latitude)->toBe(55.7558)
        ->and((float) $point->longitude)->toBe(37.6173);
});

it('creates an inactive pickup point using factory state', function () {
    $point = PickupPoint::factory()->inactive()->create();

    expect($point->is_active)->toBeFalse();
});

it('supports soft deletes', function () {
    $point = PickupPoint::factory()->create();

    $point->delete();

    $this->assertSoftDeleted($point);
});

it('casts decimal coordinates correctly', function () {
    $point = PickupPoint::factory()->create([
        'latitude' => 55.755826,
        'longitude' => 37.617299,
    ]);

    expect((float) $point->latitude)->toBe(55.755826)
        ->and((float) $point->longitude)->toBe(37.617299);
});

it('orders by sort column by default', function () {
    PickupPoint::factory()->create(['sort' => 20, 'name' => 'B']);
    PickupPoint::factory()->create(['sort' => 10, 'name' => 'A']);
    PickupPoint::factory()->create(['sort' => 30, 'name' => 'C']);

    $points = PickupPoint::orderBy('sort')->get();

    expect($points->pluck('name')->toArray())->toBe(['A', 'B', 'C']);
});

// ---- Authorization: deny tests ----

it('denies viewAny when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointViewAny->value, 'guard_name' => 'web']);

    $user = User::factory()->create();

    Gate::forUser($user)->authorize('viewAny', PickupPoint::class);
})->throws(AuthorizationException::class);

it('denies view when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointView->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $point = PickupPoint::factory()->create();

    Gate::forUser($user)->authorize('view', $point);
})->throws(AuthorizationException::class);

it('denies create when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointCreate->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);

    $data = new PickupPointData(
        name: 'Test',
        address: 'ул. Тестовая, 1',
        latitude: 55.0,
        longitude: 37.0,
    );

    app(Dispatcher::class)->dispatch(new CreatePickupPointCommand($data));
})->throws(AuthorizationException::class);

it('denies update when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointEdit->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $point = PickupPoint::factory()->create();

    $data = new PickupPointData(
        name: 'New',
        address: $point->address,
        latitude: (float) $point->latitude,
        longitude: (float) $point->longitude,
    );

    app(Dispatcher::class)->dispatch(new UpdatePickupPointCommand($point, $data));
})->throws(AuthorizationException::class);

it('denies delete when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointDelete->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $point = PickupPoint::factory()->create();

    app(Dispatcher::class)->dispatch(new DeletePickupPointCommand($point));
})->throws(AuthorizationException::class);

it('denies restore when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointRestore->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $point = PickupPoint::factory()->create();
    $point->delete();

    app(Dispatcher::class)->dispatch(new RestorePickupPointCommand($point));
})->throws(AuthorizationException::class);

it('denies forceDelete when user lacks permission', function () {
    app()[PermissionRegistrar::class]->forgetCachedPermissions();
    Permission::firstOrCreate(['name' => UserPermissionEnum::PickupPointDeleteForce->value, 'guard_name' => 'web']);

    $user = User::factory()->create();
    $this->actingAs($user);
    $point = PickupPoint::factory()->create();
    $point->delete();

    app(Dispatcher::class)->dispatch(new ForceDeletePickupPointCommand($point));
})->throws(AuthorizationException::class);

// ---- Repository ----

it('finds pickup points by is_active status via repository', function () {
    PickupPoint::factory()->create(['name' => 'Active 1']);
    PickupPoint::factory()->create(['name' => 'Active 2']);
    PickupPoint::factory()->inactive()->create(['name' => 'Inactive']);

    $repository = app(PickupPointRepository::class);
    $active = $repository->findByIsActive(true);
    $inactive = $repository->findByIsActive(false);

    expect($active)->toHaveCount(2)
        ->and($inactive)->toHaveCount(1)
        ->and($inactive->first()->name)->toBe('Inactive');
});

// ---- CQRS: Commands ----

it('creates pickup point via command', function () {
    $user = createUserWithPickupPointPermissions([
        UserPermissionEnum::PickupPointCreate->value,
    ]);

    $this->actingAs($user);

    $data = new PickupPointData(
        name: 'Команда',
        address: 'ул. Тестовая, 1',
        phone: '+7 (999) 111-22-33',
        latitude: 55.0,
        longitude: 37.0,
    );

    $point = app(Dispatcher::class)->dispatch(new CreatePickupPointCommand($data));

    expect($point)
        ->toBeInstanceOf(PickupPoint::class)
        ->name->toBe('Команда')
        ->is_active->toBeTrue();
});

it('updates pickup point via command', function () {
    $user = createUserWithPickupPointPermissions([
        UserPermissionEnum::PickupPointEdit->value,
    ]);

    $this->actingAs($user);

    $point = PickupPoint::factory()->create(['name' => 'Старое название']);

    $data = new PickupPointData(
        name: 'Новое название',
        address: $point->address,
        phone: $point->phone,
        latitude: (float) $point->latitude,
        longitude: (float) $point->longitude,
        is_active: $point->is_active,
        sort: $point->sort,
    );

    $updated = app(Dispatcher::class)->dispatch(new UpdatePickupPointCommand($point, $data));

    expect($updated->name)->toBe('Новое название');
});

it('deletes pickup point via command', function () {
    $user = createUserWithPickupPointPermissions([
        UserPermissionEnum::PickupPointDelete->value,
    ]);

    $this->actingAs($user);

    $point = PickupPoint::factory()->create();

    $result = app(Dispatcher::class)->dispatch(new DeletePickupPointCommand($point));

    expect($result)->toBeTrue();
    $this->assertSoftDeleted($point);
});

it('force deletes pickup point via command', function () {
    $user = createUserWithPickupPointPermissions([
        UserPermissionEnum::PickupPointDeleteForce->value,
    ]);

    $this->actingAs($user);

    $point = PickupPoint::factory()->create();
    $point->delete();

    $result = app(Dispatcher::class)->dispatch(new ForceDeletePickupPointCommand($point));

    expect($result)->toBeTrue();
    $this->assertModelMissing($point);
});

it('restores pickup point via command', function () {
    $user = createUserWithPickupPointPermissions([
        UserPermissionEnum::PickupPointRestore->value,
    ]);

    $this->actingAs($user);

    $point = PickupPoint::factory()->create();
    $point->delete();

    $result = app(Dispatcher::class)->dispatch(new RestorePickupPointCommand($point));

    expect($result)->toBeTrue();
    $this->assertNotSoftDeleted($point);
});

// ---- CQRS: Queries ----

it('queries active pickup points', function () {
    PickupPoint::factory()->create(['name' => 'Active 1', 'sort' => 10]);
    PickupPoint::factory()->create(['name' => 'Active 2', 'sort' => 20]);
    PickupPoint::factory()->inactive()->create(['name' => 'Inactive']);

    $result = app(QueryBusInterface::class)->ask(new ListPickupPointsQuery(onlyActive: true));

    expect($result)
        ->toHaveCount(2)
        ->and($result->pluck('name')->toArray())->toBe(['Active 1', 'Active 2']);
});

it('queries all pickup points when onlyActive is false', function () {
    PickupPoint::factory()->create(['name' => 'Active 1']);
    PickupPoint::factory()->inactive()->create(['name' => 'Inactive']);

    $result = app(QueryBusInterface::class)->ask(new ListPickupPointsQuery(onlyActive: false));

    expect($result)->toHaveCount(2);
});

it('queries a single pickup point by id', function () {
    $point = PickupPoint::factory()->create(['name' => 'Target']);

    $result = app(QueryBusInterface::class)->ask(new GetPickupPointQuery($point->id));

    expect($result)
        ->toBeInstanceOf(PickupPoint::class)
        ->name->toBe('Target');
});
