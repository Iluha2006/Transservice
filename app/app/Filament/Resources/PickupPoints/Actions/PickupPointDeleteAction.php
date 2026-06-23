<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Actions;

use App\Commands\PickupPoint\DeletePickupPointCommand;
use App\Models\PickupPoint;
use Exception;
use Filament\Actions\Action;
use Filament\Actions\Concerns\CanCustomizeProcess;
use Filament\Actions\View\ActionsIconAlias;
use Filament\Support\Facades\FilamentIcon;
use Filament\Support\Icons\Heroicon;
use Illuminate\Bus\Dispatcher;

class PickupPointDeleteAction extends Action
{
    use CanCustomizeProcess;

    public static function getDefaultName(): ?string
    {
        return 'delete';
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->label(__('filament-actions::delete.single.label'));

        $this->modalHeading(fn (): string => __('filament-actions::delete.single.modal.heading', ['label' => $this->getRecordTitle()]));

        $this->modalDescription('Вы уверены? Пункт самовывоза будет перемещён в корзину.');

        $this->modalSubmitActionLabel(__('filament-actions::delete.single.modal.actions.delete.label'));

        $this->modalCancelActionLabel(__('Отмена'));

        $this->successNotificationTitle(__('filament-actions::delete.single.notifications.deleted.title'));

        $this->defaultColor('danger');

        $this->tableIcon(FilamentIcon::resolve(ActionsIconAlias::DELETE_ACTION) ?? Heroicon::Trash);
        $this->groupedIcon(FilamentIcon::resolve(ActionsIconAlias::DELETE_ACTION_GROUPED) ?? Heroicon::Trash);

        $this->requiresConfirmation();

        $this->modalIcon(FilamentIcon::resolve(ActionsIconAlias::DELETE_ACTION_MODAL) ?? Heroicon::OutlinedTrash);

        $this->keyBindings(['mod+d']);

        $this->hidden(static function (PickupPoint $record): bool {
            if (! method_exists($record, 'trashed')) {
                return false;
            }

            return $record->trashed();
        });

        $this->action(function (): void {
            try {
                $result = $this->process(static fn (PickupPoint $record): ?bool => app(Dispatcher::class)->dispatch(new DeletePickupPointCommand($record)));
            } catch (Exception $e) {
                $this->failureNotificationTitle('Ошибка при удалении пункта самовывоза: '.$e->getMessage());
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
