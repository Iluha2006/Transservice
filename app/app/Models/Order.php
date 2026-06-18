<?php

declare(strict_types=1);

namespace App\Models;

use App\Models\Concerns\HasStatusHistory;
use GeekCo\CommerceJson\Models\Order as CommerceJsonOrder;

class Order extends CommerceJsonOrder
{
    use HasStatusHistory;
}
