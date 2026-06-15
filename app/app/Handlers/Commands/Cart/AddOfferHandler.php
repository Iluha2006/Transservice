<?php

declare(strict_types=1);

namespace App\Handlers\Commands\Cart;

use App\Commands\Cart\AddOfferCommand;
use App\Handlers\Commands\BaseCommandHandler;
use App\Interfaces\CommandInterface;
use App\Models\Cart;
use App\Repositories\CartRepository;
use GeekCo\CommerceJson\Models\Offer;
use GeekCo\CommerceJson\Repositories\OfferRepository;

final class AddOfferHandler extends BaseCommandHandler
{
    public function __construct(
        private readonly CartRepository $repository,
        private readonly OfferRepository $offerRepository,
    ) {}

    protected function execute(CommandInterface $command): Cart
    {
        assert($command instanceof AddOfferCommand);

        /** @var Offer $offer */
        $offer = $this->offerRepository->findOrFail($command->offerId);
        $cart = $this->repository->findOrCreateForUser($command->userId);

        $this->repository->addOffer($cart, $offer, $command->quantity);

        return $cart->fresh();
    }
}
