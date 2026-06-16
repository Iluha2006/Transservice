<?php

declare(strict_types=1);

namespace App\Support;

use App\Models\Cart;
use App\Models\CartItem;
use GeekCo\CommerceJson\Enums\CurrencyEnum;
use GeekCo\CommerceJson\Repositories\PriceTypeRepository;
use Illuminate\Support\Facades\Cache;

final class CartCache
{
    private const CART_KEY = 'cart:%d';

    private const PRICE_TYPE_KEY = 'cart:price_type:default';

    private const TTL = 600;

    public static function get(int $userId): ?array
    {
        return Cache::get(sprintf(self::CART_KEY, $userId));
    }

    public static function put(int $userId, array $data): void
    {
        Cache::put(sprintf(self::CART_KEY, $userId), $data, self::TTL);
    }

    public static function forget(int $userId): void
    {
        Cache::forget(sprintf(self::CART_KEY, $userId));
    }

    public static function getDefaultPriceTypeId(): ?string
    {
        return Cache::rememberForever(self::PRICE_TYPE_KEY, function () {
            /** @var PriceTypeRepository $repository */
            $repository = app(PriceTypeRepository::class);

            return $repository->all()->firstWhere('is_default', true)?->id;
        });
    }

    public static function clearPriceTypeCache(): void
    {
        Cache::forget(self::PRICE_TYPE_KEY);
    }

    public static function buildFromCart(Cart $cart): array
    {
        $items = $cart->items->map(self::buildItem(...))->values()->all();

        return [
            'items' => $items,
            'total' => $cart->items->sum(fn (CartItem $item) => $item->price_amount * $item->quantity),
            'count' => $cart->items->sum('quantity'),
        ];
    }

    public static function buildCartData(Cart $cart): array
    {
        return self::buildFromCart($cart);
    }

    private static function buildItem(CartItem $item): array
    {
        $offer = $item->relationLoaded('offer') ? $item->offer : null;

        $stock = 0;
        $brand = null;
        $product = null;

        if ($offer) {
            if ($offer->relationLoaded('stocks')) {
                $stock = (int) $offer->stocks->sum(fn ($s) => $s->quantity - ($s->quantity_reserved ?? 0));
            }

            if ($offer->relationLoaded('product') && $offer->product) {
                $p = $offer->product;
                $brand = $p->manufacturer_brand;
                $product = [
                    'id' => $p->id,
                    'name' => $p->name,
                    'code' => $p->code,
                    'image' => $p->relationLoaded('images') ? $p->images->first()?->url : null,
                ];
            }
        }

        return [
            'id' => $item->id,
            'offer_id' => $item->offer_id,
            'quantity' => $item->quantity,
            'price_amount' => (float) $item->price_amount,
            'price_currency' => $item->price_currency instanceof CurrencyEnum
                ? $item->price_currency->value
                : $item->price_currency,
            'subtotal' => $item->subtotal,
            'product' => $product,
            'stock' => $stock,
            'brand' => $brand,
        ];
    }
}
