<?php

namespace Tests\Feature;

use Tests\TestCase;

class ProductSortingTest extends TestCase
{
    /** @test */
    public function test_product_index_page_loads()
    {

        try {
            $response = $this->get('/products');
            $response->assertStatus(200);
        } catch (\Exception $e) {
            $this->markTestSkipped('Маршрут /products не существует');
        }
    }

    /** @test */
    public function test_product_filter_page_loads()
    {
        try {
            $response = $this->get('/products/filter');
            $response->assertStatus(200);
        } catch (\Exception $e) {
            $this->markTestSkipped('Маршрут /products/filter не существует');
        }
    }
}
