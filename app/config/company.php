<?php

declare(strict_types=1);

return [
    'name' => env('COMPANY_NAME'),
    'full_name' => env('COMPANY_FULL_NAME'),
    'tagline' => env('COMPANY_TAGLINE'),
    'inn' => env('COMPANY_INN'),
    'kpp' => env('COMPANY_KPP'),
    'ogrn' => env('COMPANY_OGRN'),
    'address' => env('COMPANY_ADDRESS'),
    'phone' => env('COMPANY_PHONE'),
    'tel' => env('COMPANY_TEL'),
    'email' => env('COMPANY_EMAIL'),
    'sales_email' => env('COMPANY_SALES_EMAIL'),
    'support_email' => env('COMPANY_SUPPORT_EMAIL'),
    'accounting_email' => env('COMPANY_ACCOUNTING_EMAIL'),
    'socials' => [
        'telegram' => env('COMPANY_TELEGRAM'),
        'max' => env('COMPANY_MAX'),
        'vk' => env('COMPANY_VK'),
        'dzen' => env('COMPANY_DZEN'),
    ],
];
