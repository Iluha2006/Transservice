<?php

declare(strict_types=1);

namespace App\Filament\Resources\PickupPoints\Actions;

use App\Commands\PickupPoint\ForceDeletePickupPointCommand;
use App\Models\PickupPoint;
use Exception;
use Filament\Actions\Action;
use Filament\Actions\Concerns\CanCustomizeProcess;
use Filament\Actions\View\ActionsIconAlias;
use Filament\Support\Facades\FilamentIcon;
use Filament\Support\Icons\Heroicon;
use Illuminate\Bus\Dispatcher;

class PickupPointForceDeleteAction extends Action
{
    use CanCustomizeProcess;

    public static function getDefaultName(): ?string
    {
        return 'forceDelete';
    }

    protected function setUp(): void
    {
        parent::setUp();

        $this->label(__('filament-actions::force-delete.single.label'));

        $this->modalHeading(fn (): string => __('filament-actions::force-delete.single.modal.heading', ['label' => $this->getRecordTitle()]));

        $this->modalDescription('Это действие нельзя отменить. Все связанные данные будут удалены.');

        $this->modalSubmitActionLabel(__('filament-actions::force-delete.single.modal.actions.delete.label'));

        $this->modalCancelActionLabel(__('Отмена'));

        $this->defaultColor('danger');

        $this->tableIcon(FilamentIcon::resolve(ActionsIconAlias::FORCE_DELETE_ACTION) ?? Heroicon::Trash);
        $this->groupedIcon(FilamentIcon::resolve(ActionsIconAlias::FORCE_DELETE_ACTION_GROUPED) ?? Heroicon::Trash);

        $this->requiresConfirmation();

        $this->modalIcon(FilamentIcon::resolve(ActionsIconAlias::FORCE_DELETE_ACTION_MODAL) ?? Heroicon::OutlinedTrash);

        $this->visible(static function (PickupPoint $record): bool {
            if (! method_exists($record, 'trashed')) {
                return false;
            }

            return $record->trashed();
        });

        $this->action(function (): void {
            try {
                $result = $this->process(static fn (PickupPoint $record): ?bool => app(Dispatcher::class)->dispatch(new ForceDeletePickupPointCommand($record)));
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
