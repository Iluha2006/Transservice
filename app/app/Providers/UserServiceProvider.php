<?php

declare(strict_types=1);

namespace App\Providers;

use App\Commands\User\CreateUserCommand;
use App\Commands\User\DeleteUserCommand;
use App\Commands\User\ForceDeleteUserCommand;
use App\Commands\User\RegisterUserCommand;
use App\Commands\User\RestoreUserCommand;
use App\Commands\User\SetupPasswordCommand;
use App\Commands\User\UpdateUserCommand;
use App\Handlers\Commands\User\CreateUserHandler;
use App\Handlers\Commands\User\DeleteUserHandler;
use App\Handlers\Commands\User\ForceDeleteUserHandler;
use App\Handlers\Commands\User\RegisterUserHandler;
use App\Handlers\Commands\User\RestoreUserHandler;
use App\Handlers\Commands\User\SetupPasswordHandler;
use App\Handlers\Commands\User\UpdateUserHandler;
use Illuminate\Bus\Dispatcher;
use Illuminate\Contracts\Container\BindingResolutionException;
use Illuminate\Support\ServiceProvider;

class UserServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void {}

    /**
     * Bootstrap services.
     *
     * @throws BindingResolutionException
     */
    public function boot(): void
    {
        $this->app->make(Dispatcher::class)->map([
            CreateUserCommand::class => CreateUserHandler::class,
            RegisterUserCommand::class => RegisterUserHandler::class,
            SetupPasswordCommand::class => SetupPasswordHandler::class,
            UpdateUserCommand::class => UpdateUserHandler::class,
            DeleteUserCommand::class => DeleteUserHandler::class,
            ForceDeleteUserCommand::class => ForceDeleteUserHandler::class,
            RestoreUserCommand::class => RestoreUserHandler::class,
        ]);
    }
}
