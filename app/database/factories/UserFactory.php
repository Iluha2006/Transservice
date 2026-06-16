<?php

namespace Database\Factories;

use App\Enums\UserRoleEnum;
use App\Enums\UserStatusEnum;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * @extends Factory<User>
 */
class UserFactory extends Factory
{
    protected $model = User::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'uuid' => $this->faker->uuid(),
            'status' => $this->faker->boolean(70)
                ? UserStatusEnum::Active
                : $this->faker->randomElement(UserStatusEnum::cases()),
            'name' => $this->faker->firstName(),
            'lastname' => $this->faker->optional()->lastName(),
            'patronymic' => $this->faker->optional()->lastName(),
            'email' => $this->faker->unique()->safeEmail(),
            'email_verified_at' => $this->faker->boolean() ? Carbon::now() : null,
            'phone' => $this->faker->unique()->ruAnyPhoneNumber(),
            'phone_verified_at' => $this->faker->boolean() ? Carbon::now() : null,
            'password' => Hash::make('qwerty12'),
            'two_factor_secret' => Str::random(10),
            'two_factor_recovery_codes' => Str::random(10),
            'two_factor_confirmed_at' => $this->faker->boolean() ? Carbon::now() : null,
            'remember_token' => Str::random(10),
            'last_login_at' => $this->faker->boolean() ? Carbon::now() : null,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ];
    }

    public function active(): UserFactory
    {
        return $this->state(fn () => ['status' => UserStatusEnum::Active]);
    }

    public function inactive(): UserFactory
    {
        return $this->state(fn () => ['status' => UserStatusEnum::Inactive]);
    }

    public function blocked(): UserFactory
    {
        return $this->state(fn () => ['status' => UserStatusEnum::Blocked]);
    }

    public function withEmail(string $email): UserFactory
    {
        return $this->state(fn () => ['email' => $email]);
    }

    public function withVerifiedEmail(string $email): UserFactory
    {
        return $this->state(fn () => [
            'email' => $email,
            'email_verified_at' => Carbon::now(),
        ]);
    }

    public function withoutEmail(): UserFactory
    {
        return $this->state(fn () => [
            'email' => null,
            'email_verified_at' => null,
        ]);
    }

    public function withCounterparty(string $counterpartyId): UserFactory
    {
        return $this->state(fn () => ['counterparty_id' => $counterpartyId]);
    }

    public function withPhone(string $phone): UserFactory
    {
        return $this->state(fn () => ['phone' => $phone]);
    }

    public function withVerifiedPhone(string $phone): UserFactory
    {
        return $this->state(fn () => [
            'phone' => $phone,
            'phone_verified_at' => Carbon::now(),
        ]);
    }

    public function withoutPhone(): UserFactory
    {
        return $this->state(fn () => [
            'phone' => null,
            'phone_verified_at' => null,
        ]);
    }

    public function withPassword(string $password): UserFactory
    {
        return $this->state(fn () => ['password' => Hash::make($password)]);
    }

    public function superuser(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::Superuser);
        });
    }

    public function developer(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::Developer);
        });

    }

    public function admin(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::Admin);
        });
    }

    public function moderator(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::Moderator);
        });
    }

    public function system(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::System);
        });
    }

    public function user(): UserFactory
    {
        return $this->afterCreating(function (User $user) {
            $user->assignRole(UserRoleEnum::User);
        });
    }

    /**
     * Indicate that the model's email address should be unverified.
     */
    public function unverifiedEmail(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'email_verified_at' => null,
        ]);
    }

    public function unverifiedPhone(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'phone_verified_at' => null,
        ]);
    }

    /**
     * Indicate that the model does not have two-factor authentication configured.
     */
    public function withoutTwoFactor(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'two_factor_secret' => null,
            'two_factor_recovery_codes' => null,
            'two_factor_confirmed_at' => null,
        ]);
    }

    public function withoutPassword(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'password' => null,
        ]);
    }

    public function withoutRememberToken(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'remember_token' => null,
        ]);
    }

    public function withoutLastLoginAt(): UserFactory
    {
        return $this->state(fn (array $attributes) => [
            'last_login_at' => null,
        ]);
    }
}
