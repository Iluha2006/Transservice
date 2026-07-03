<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Commands\CreateReconciliationRequestCommand;
use App\Commands\Order\CancelOrderCommand;
use App\Data\ReconciliationRequestData;
use App\Models\Order;
use App\Queries\User\GetOrderDetailQuery;
use App\Queries\User\GetUserOrdersQuery;
use GeekCo\CommerceJson\Bus\QueryBusInterface;
use GeekCo\CommerceJson\Enums\DeliveryMethodEnum;
use GeekCo\CommerceJson\Enums\DocumentTypeEnum;
use GeekCo\CommerceJson\Enums\OrderStatusEnum;
use Illuminate\Bus\Dispatcher;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function __construct(
        private readonly QueryBusInterface $queryBus,
        private readonly Dispatcher $commandBus,
    ) {}

    public function index(Request $request): Response
    {
        $user = $request->user()->load('counterparty');

        return Inertia::render('profile/Index', [
            'profile' => [
                'name' => $user->name,
                'lastname' => $user->lastname,
                'patronymic' => $user->patronymic,
                'email' => $user->email,
                'phone' => $user->phone,
                'counterparty_name' => $user->counterparty?->name,
                'counterparty_inn' => $user->counterparty?->inn,
            ],
        ]);
    }

    public function documents(): Response
    {
        return Inertia::render('profile/Documents');
    }

    public function orders(Request $request, string $statusGroup = 'active'): Response
    {
        $user = $request->user()->load('counterparty');

        if (! $user->counterparty_id) {
            return Inertia::render('profile/Orders', [
                'orders' => null,
                'status_group' => $statusGroup,
            ]);
        }

        $paginator = $this->queryBus->ask(new GetUserOrdersQuery(
            counterpartyId: $user->counterparty_id,
            statusGroup: $statusGroup,
            perPage: 20,
        ));

        $orders = collect($paginator->items())->map(fn ($order) => $this->formatOrderListItem($order));

        return Inertia::render('profile/Orders', [
            'orders' => [
                'data' => $orders,
                'meta' => [
                    'current_page' => $paginator->currentPage(),
                    'last_page' => $paginator->lastPage(),
                    'per_page' => $paginator->perPage(),
                    'total' => $paginator->total(),
                ],
            ],
            'status_group' => $statusGroup,
        ]);
    }

    public function show(Request $request, string $order): Response
    {
        $user = $request->user()->load('counterparty');

        if (! $user->counterparty_id) {
            abort(403);
        }

        $order = $this->queryBus->ask(new GetOrderDetailQuery(
            orderId: $order,
            counterpartyId: $user->counterparty_id,
        ));

        if ($order === null) {
            abort(404);
        }

        return Inertia::render('profile/OrderDetail', [
            'order' => $this->formatOrderDetail($order),
        ]);
    }

    private function buildDeliveryInfo(Order $order): array
    {
        if ($order->delivery_type === DeliveryMethodEnum::Pickup->value) {
            $pickupPoint = $order->relationLoaded('pickupPoint') ? $order->pickupPoint : null;

            return [
                'delivery_type' => DeliveryMethodEnum::Pickup->value,
                'delivery_type_label' => 'Самовывоз',
                'delivery_address' => $order->delivery_address_full,
                'pickup_point_name' => $pickupPoint?->name,
                'pickup_point_address' => $pickupPoint?->address,
            ];
        }

        if ($order->delivery_type === DeliveryMethodEnum::TransportCompany->value) {
            $deliveryDetails = is_array($order->delivery_details) ? $order->delivery_details : [];
            $deliveryMethod = $deliveryDetails['transport_delivery_method'] ?? '';
            $methodLabel = $deliveryMethod === 'door' ? 'До двери' : 'До терминала';
            $transportCompany = $order->relationLoaded('transportCompany') ? $order->transportCompany : null;

            return [
                'delivery_type' => DeliveryMethodEnum::TransportCompany->value,
                'delivery_type_label' => 'Транспортная компания',
                'delivery_address' => $order->delivery_address_full,
                'transport_delivery_method' => $deliveryMethod,
                'transport_delivery_method_label' => $methodLabel,
                'transport_company_name' => $transportCompany?->name,
            ];
        }

        return [
            'delivery_type' => null,
            'delivery_type_label' => null,
            'delivery_address' => $order->delivery_address_full,
        ];
    }

    public function cancel(Request $request, string $order): RedirectResponse
    {
        $user = $request->user();

        try {
            $this->commandBus->dispatch(new CancelOrderCommand(
                user: $user,
                orderId: $order,
            ));
        } catch (\RuntimeException $e) {
            return redirect()->back()
                ->withErrors(['cancel' => $e->getMessage()]);
        }

        return redirect()->route('profile.orders.show', ['order' => $order])
            ->with('success', 'Заказ отменён');
    }

    public function reconciliation(Request $request): Response
    {
        $user = $request->user()->load('counterparty');

        return Inertia::render('profile/Reconciliation', [
            'profile' => [
                'name' => $user->name,
                'lastname' => $user->lastname,
                'patronymic' => $user->patronymic,
                'email' => $user->email,
                'phone' => $user->phone,
                'counterparty_name' => $user->counterparty?->name,
                'counterparty_inn' => $user->counterparty?->inn,
                'counterparty_kpp' => $user->counterparty?->kpp,
                'counterparty_ogrn' => $user->counterparty?->ogrn,
            ],
        ]);
    }

    public function sendReconciliation(Request $request): RedirectResponse
    {
        $user = $request->user()->load('counterparty');

        $data = ReconciliationRequestData::validateAndCreate([
            ...$request->all(),
            'user_id' => (string) $user->id,
            'counterparty_id' => (string) ($user->counterparty?->id ?? ''),
            'user_name' => $user->name,
            'user_lastname' => $user->lastname,
            'user_patronymic' => $user->patronymic,
            'counterparty_name' => $user->counterparty?->name,
            'counterparty_legal_address_full' => $user->counterparty?->legal_address_full,
            'counterparty_inn' => $user->counterparty?->inn,
            'counterparty_kpp' => $user->counterparty?->kpp,
            'counterparty_ogrn' => $user->counterparty?->ogrn,
        ]);

        $this->commandBus->dispatch(new CreateReconciliationRequestCommand(
            user: $user,
            data: $data,
        ));

        return redirect()->back()->with('success', 'Запрос на акт сверки отправлен в бухгалтерию');
    }

    private function formatOrderListItem(mixed $order): array
    {
        $items = $order->items?->map(fn ($item) => [
            'product_name' => $item->product_name,
            'product_code' => $item->product_code,
            'quantity' => (float) $item->quantity,
            'price_amount' => (float) $item->price_amount,
            'total_amount' => (float) $item->total_amount,
        ]) ?? collect();

        return [
            'id' => $order->id,
            'number' => $order->number,
            'status' => $order->status->value,
            'status_name' => $order->status->getLocalizedName(app()->getLocale()),
            'created_at' => $order->created_at?->format('d.m.Y H:i'),
            'customer_name' => $order->customer_name,
            'customer_phone' => $order->customer_phone,
            'customer_email' => $order->customer_email,
            'delivery_address' => $order->delivery_address_full,
            'delivery' => $this->buildDeliveryInfo($order),
            'comment' => $order->comment,
            'items' => $items,
            'items_count' => $items->count(),
            'total' => (float) ($order->totals_total_amount ?? 0),
            'can_cancel' => $order->status->canTransitionTo(OrderStatusEnum::Cancelled),
        ];
    }

    private function formatOrderDetail(mixed $order): array
    {
        $items = $order->items->map(fn ($item) => [
            'product_name' => $item->product_name,
            'product_code' => $item->product_code,
            'quantity' => (float) $item->quantity,
            'price_amount' => (float) $item->price_amount,
            'total_amount' => (float) $item->total_amount,
        ]);

        $statusHistory = $order->statusHistory
            ->sortByDesc('changed_at')
            ->map(fn ($entry) => [
                'status' => OrderStatusEnum::tryFrom($entry->status)?->value ?? $entry->status,
                'status_name' => OrderStatusEnum::tryFrom($entry->status)?->getLocalizedName(app()->getLocale())
                    ?? $entry->status,
                'changed_at' => $entry->changed_at?->format('d.m.Y H:i'),
                'changed_by' => $entry->changed_by,
                'comment' => $entry->comment,
            ]);

        return [
            'id' => $order->id,
            'number' => $order->number,
            'status' => $order->status->value,
            'status_name' => $order->status->getLocalizedName(app()->getLocale()),
            'created_at' => $order->created_at?->format('d.m.Y H:i'),
            'updated_at' => $order->updated_at?->format('d.m.Y H:i'),
            'customer_name' => $order->customer_name,
            'customer_phone' => $order->customer_phone,
            'customer_email' => $order->customer_email,
            'delivery_address' => $order->delivery_address_full,
            'delivery_type' => $order->delivery_type,
            'delivery_method_name' => $order->delivery_method_name,
            'delivery_tracking_number' => $order->delivery_tracking_number,
            'delivery_cost' => (float) ($order->delivery_cost_amount ?? 0),
            'delivery' => $this->buildDeliveryInfo($order),
            'payment_type' => $order->payment_type,
            'payment_status' => $order->payment_status,
            'comment' => $order->comment,
            'items' => $items,
            'items_count' => $items->count(),
            'subtotal' => (float) ($order->totals_subtotal_amount ?? 0),
            'discount_amount' => (float) ($order->totals_discount_amount ?? 0),
            'total' => (float) ($order->totals_total_amount ?? 0),
            'can_cancel' => $order->status->canTransitionTo(OrderStatusEnum::Cancelled),
            'can_refund' => $order->status->canTransitionTo(OrderStatusEnum::Refunded),
            'status_history' => $statusHistory,
            'linked_documents' => $order->relationLoaded('linkedDocuments')
                ? $order->linkedDocuments->map(function ($doc) {
                    $docType = DocumentTypeEnum::tryFrom($doc->pivot->type);

                    return [
                        'id' => $doc->id,
                        'number' => $doc->number,
                        'type' => $docType?->value ?? $doc->pivot->type,
                        'type_name' => $docType?->getLocalizedName(app()->getLocale()) ?? $doc->pivot->type,
                        'external_id' => $doc->pivot->external_id,
                    ];
                })->values()
                : [],
        ];
    }
}
