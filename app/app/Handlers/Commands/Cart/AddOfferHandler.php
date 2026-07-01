<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Cart;

use App\Commands\Cart\AddOfferCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Repositories\CartRepository;
use GeekCo\CommerceJson\Models\Counterparty;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Repositories\OfferRepository;

final class AddOfferHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartRepository $repository,
        private readonly OfferRepository $offerRepository,
    ) {}

    protected function execute(CommandInterface $command): mixed
    {
        assert($command instanceof AddOfferCommand);

        $user = $command->getUser();

        if ($user === null || ! $user->isActive()) {
            throw new \RuntimeException('Пользователь не активен. Добавление в корзину недоступно.');
        }

        if ($user->counterparty_id === null) {
            throw new \RuntimeException('Добавление в корзину доступно только после активации аккаунта и привязки контрагента.');
        }

        $counterparty = Counterparty::find($user->counterparty_id);

        if ($counterparty === null || ! $counterparty->is_active) {
            throw new \RuntimeException('Контрагент не найден или деактивирован. Добавление в корзину недоступно.');
        }

        /** @var Offer $offer */
        $offer = $this->offerRepository->findOrFail($command->offerId);
        $cart = $this->repository->findOrCreateForUser($user->id);

        $this->repository->addOffer($cart, $offer, $command->quantity, $command->warehouseId);

        return $cart;
    }
}
