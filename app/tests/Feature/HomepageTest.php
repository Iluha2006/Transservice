<?php

test('homepage loads successfully', function () {
    $response = $this->get(route('home'));

    $response->assertOk();
});
