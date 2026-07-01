<?php

declare(strict_types=1);

use App\Providers\AppServiceProvider;
use App\Providers\CallbackServiceProvider;
use App\Providers\CartServiceProvider;
use App\Providers\CounterpartyServiceProvider;
use App\Providers\Filament\AdminPanelProvider;
use App\Providers\FortifyServiceProvider;
use App\Providers\HorizonServiceProvider;
use App\Providers\OrderServiceProvider;
use App\Providers\PickupPointServiceProvider;
use App\Providers\ProductRequestServiceProvider;
use App\Providers\ReconciliationServiceProvider;
use App\Providers\TransportCompanyServiceProvider;
use App\Providers\UserServiceProvider;
use GeekCo\CommerceJson\CommerceJsonServiceProvider;

return [
    AppServiceProvider::class,
    AdminPanelProvider::class,
    FortifyServiceProvider::class,
    HorizonServiceProvider::class,
    CallbackServiceProvider::class,
    CartServiceProvider::class,
    UserServiceProvider::class,
    CommerceJsonServiceProvider::class,
    CounterpartyServiceProvider::class,
    OrderServiceProvider::class,
    PickupPointServiceProvider::class,
    ProductRequestServiceProvider::class,
    ReconciliationServiceProvider::class,
    TransportCompanyServiceProvider::class,
];
