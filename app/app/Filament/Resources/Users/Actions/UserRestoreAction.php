<?php

declare(strict_types=1);

namespace App\Filament\Resources\Users\Actions;

use App\Commands\User\RestoreUserCommand;
use App\Models\User;
use Exception;
use Filament\Actions\Action;
use Filament\Actions\Concerns\CanCustomizeProcess;
use Filament\Actions\View\ActionsIconAlias;
use Filament\Support\Facades\FilamentIcon;
use Filament\Support\Icons\Heroicon;
use Illuminate\Bus\Dispatcher;

class UserRestoreAction extends Action
{
    use CanCustomizeProcess;

    public static function getDefaultName(): ?string
    {
        return 'restore';
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->label(__('filament-actions::restore.single.label'));

        $this->modalHeading(fn (): string => __('filament-actions::restore.single.modal.heading', ['label' => $this->getRecordTitle()]));

        $this->modalDescription('Пользователь будет восстановлен из корзины.');

        $this->modalSubmitActionLabel(__('filament-actions::restore.single.modal.actions.restore.label'));

        $this->modalCancelActionLabel(__('Отмена'));

        $this->successNotificationTitle(__('filament-actions::restore.single.notifications.restored.title'));

        $this->defaultColor('gray');

        $this->tableIcon(FilamentIcon::resolve(ActionsIconAlias::RESTORE_ACTION) ?? Heroicon::ArrowUturnLeft);
        $this->groupedIcon(FilamentIcon::resolve(ActionsIconAlias::RESTORE_ACTION_GROUPED) ?? Heroicon::ArrowUturnLeft);

        $this->requiresConfirmation();

        $this->modalIcon(FilamentIcon::resolve(ActionsIconAlias::RESTORE_ACTION_MODAL) ?? Heroicon::OutlinedArrowUturnLeft);

        $this->visible(static function (User $record): bool {
            if (! method_exists($record, 'trashed')) {
                return false;
            }

            return $record->trashed();
        });

        $this->action(function (User $record): void {
            if (! method_exists($record, 'restore')) {
                $this->failure();

                return;
            }
            try {
                $result = $this->process(static fn (): ?bool => app(Dispatcher::class)->dispatch(new RestoreUserCommand($record)));
            } catch (Exception $e) {
                $this->failureNotificationTitle('Ошибка при восстановлении пользователя');
                $this->failure();

                return;
            }
            if (! $result) {
                $this->failure();

                return;
            }
            $this->success();
        });
    }
}
