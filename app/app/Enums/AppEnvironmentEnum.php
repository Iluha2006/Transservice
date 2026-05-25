<?php

declare(strict_types=1);

namespace App\Enums;


enum AppEnvironmentEnum: string
{
    case Production = 'production';
    case Staging = 'staging';
    case Development = 'development';
    case Local = 'local';
    case Testing = 'testing';
}
