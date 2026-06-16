<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\User\SetupPasswordCommand;
use App\Data\Auth\SetupPasswordData;
use App\Repositories\UserRepository;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PasswordSetupController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
        private readonly UserRepository $userRepository,
    ) {}

    public function create(Request $request): Response
    {
        if (! $request->hasValidSignature()) {
            abort(410, 'Ссылка устарела или недействительна.');
        }

        return Inertia::render('Auth/SetupPassword', [
            'email' => $request->query('email'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = SetupPasswordData::from($request);

        $user = $this->userRepository->findByEmail($data->email);

        if ($user === null || ! $user->isActive()) {
            throw ValidationException::withMessages([
                'email' => __('Аккаунт не активирован.'),
            ]);
        }

        if ($user->counterparty_id === null) {
            throw ValidationException::withMessages([
                'email' => __('Контрагент не привязан к учётной записи.'),
            ]);
        }

        $this->commandBus->dispatch(new SetupPasswordCommand(
            data: $data,
            user: $user,
        ));

        return redirect()->route('home')
            ->with('status', 'Пароль установлен. Теперь вы можете войти.');
    }
}
