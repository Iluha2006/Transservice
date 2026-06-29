<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Order;
use Illuminate\Pagination\LengthAwarePaginator;

class OrderRepository extends BaseRepository
{
    public function __construct(Order $model)
    {
        parent::__construct($model);
    }

    public function create(array $data): Order
    {
        return $this->model->create($data);
    }

    public function findByCounterpartyStatusesPaginated(
        string $counterpartyId,
        array $statuses,
        int $perPage = 20,
    ): LengthAwarePaginator {
        return $this->model
            ->where('counterparty_id', $counterpartyId)
            ->whereIn('status', $statuses)
            ->with(['items', 'pickupPoint', 'transportCompany'])
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    public function findByUuidForUser(string $id, string $counterpartyId): ?Order
    {
        return $this->model
            ->where('id', $id)
            ->where('counterparty_id', $counterpartyId)
            ->with(['items', 'statusHistory', 'linkedDocuments', 'pickupPoint', 'transportCompany'])
            ->first();
    }
}
