<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\Order\PlaceOrderCommand;
use App\Data\Checkout\CheckoutData;
use App\Data\Checkout\OrderSuccessData;
use App\Models\Order;
use App\Queries\Cart\GetCartQuery;
use App\Repositories\CartRepository;
use App\Repositories\PickupPointRepository;
use App\Repositories\TransportCompanyRepository;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(
        private readonly Dispatcher $commandBus,
        private readonly QueryBusInterface $queryBus,
        private readonly CartRepository $cartRepository,
        private readonly PickupPointRepository $pickupPointRepository,
        private readonly TransportCompanyRepository $transportCompanyRepository,
    ) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $user = $request->user();

        if ($user->counterparty_id === null) {
            return Inertia::render('Checkout/Index', [
                'activationRequired' => true,
            ]);
        }

        $cart = $this->queryBus->ask(new GetCartQuery(
            userId: $user->id,
            loadRelations: true,
        ));

        $cartData = $cart ? $this->cartRepository->buildCartData($cart) : null;

        if (! $cartData || count($cartData['items']) === 0) {
            return redirect()->route('cart.index');
        }

        $pickupPoints = $this->pickupPointRepository->findByIsActive(true)
            ->map(fn ($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'address' => $p->address,
                'phone' => $p->phone,
                'opening_hours' => $p->opening_hours,
                'description' => $p->description,
                'latitude' => (float) $p->latitude,
                'longitude' => (float) $p->longitude,
            ])->values()->toArray();

        $transportCompanies = $this->transportCompanyRepository->findByIsActive(true);

        $transportData = $transportCompanies->map(fn ($company) => [
            'id' => $company->id,
            'name' => $company->name,
            'description' => $company->description,
            'phone' => $company->phone,
            'delivery_methods' => $company->delivery_methods ?? [],
        ])->values()->toArray();

        return Inertia::render('Checkout/Index', [
            'cart' => $cartData,
            'user' => [
                'name' => $user->name,
                'lastname' => $user->lastname,
                'phone' => $user->phone,
                'email' => $user->email,
            ],
            'deliveryOptions' => [
                'pickup_points' => $pickupPoints,
                'transport_companies' => $transportData,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $checkoutData = CheckoutData::from($request);

        try {
            $order = $this->commandBus->dispatch(new PlaceOrderCommand(
                user: $request->user(),
                checkoutData: $checkoutData,
            ));
        } catch (\RuntimeException $e) {
            return redirect()->back()
                ->withInput()
                ->withErrors(['cart' => $e->getMessage()]);
        }

        return redirect()->route('checkout.success', ['order' => $order->id]);
    }

    public function success(Request $request, Order $order): Response
    {
        $user = $request->user();

        if ($user->counterparty_id === null
            || (string) $order->counterparty_id !== (string) $user->counterparty_id) {
            abort(403);
        }

        $order->load(['items', 'pickupPoint', 'transportCompany']);

        return Inertia::render('Checkout/Success', [
            'order' => OrderSuccessData::fromOrder($order),
        ]);
    }
}
