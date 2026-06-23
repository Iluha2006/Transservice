<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Data\PickupPointData;
use App\Queries\PickupPoint\ListPickupPointsQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Inertia\Inertia;
use Inertia\Response;

final class HomeController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
    ) {}

    public function __invoke(): Response
    {
        $pickupPoints = $this->queryBus->ask(new ListPickupPointsQuery(onlyActive: true));

        return Inertia::render('home', [
            'pickupPoints' => $pickupPoints->map(fn ($model) => PickupPointData::from($model)),
        ]);
    }
}
