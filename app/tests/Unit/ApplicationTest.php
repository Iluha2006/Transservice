<?php

test('php version meets minimum requirement', function () {
    expect(PHP_VERSION_ID)->toBeGreaterThanOrEqual(80400);
});

test('required php extensions are loaded', function () {
    $required = ['mbstring', 'pdo', 'json', 'openssl', 'tokenizer', 'xml', 'ctype'];
    foreach ($required as $ext) {
        expect(extension_loaded($ext))->toBeTrue("Extension {$ext} is not loaded");
    }
});
