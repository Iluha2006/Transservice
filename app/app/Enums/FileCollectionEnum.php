<?php

declare(strict_types=1);

namespace App\Enums;

use Filament\Support\Colors\Color;
use Filament\Support\Contracts\HasColor;
use Filament\Support\Contracts\HasIcon;
use Filament\Support\Contracts\HasLabel;


/**
 * Коллекции файлов.
 *
 * Каждая коллекция знает свой диск через config/filesystems.php.
 * Диск задаётся через .env — одна переменная на коллекцию:
 *
 *   DISK_PLANS=s3
 *   DISK_DOCUMENTS=s3_private
 *
 * Видимость (public/private) определяется самим диском в config/filesystems.php:
 *   's3_private' => ['visibility' => 'private', ...]
 *
 * Для добавления новой коллекции:
 *   1. Добавить case сюда
 *   2. При необходимости — DISK_XXX в .env
 *   3. Больше ничего менять не нужно
 */
enum FileCollectionEnum: string implements HasLabel, HasColor, HasIcon
{
    case Files = 'files';
    case Photos = 'photos';
    case Images = 'images';
    case Videos = 'videos';
    case Audios = 'audios';
    case Documents = 'documents';
    case Attachments = 'attachments';
    case Archives = 'archives';
    case Reports = 'reports';
    case Plans = 'plans';
    case Certificates = 'certificates';

    /**
     * Диск для этой коллекции из .env.
     * Fallback — 'public' для всех коллекций.
     */
    public function disk(): FilesystemDiskEnum
    {
        $diskName = config(
            "filesystems.collection_disks.{$this->value}",
            config('filesystems.default', 'public'),
        );
        return FilesystemDiskEnum::from($diskName);
    }

    /**
     * Видимость файлов коллекции — берётся из конфига диска.
     * Не нужно задавать отдельно — диск уже несёт эту информацию.
     */
    public function visibility(): string
    {
        return config(
            "filesystems.disks.{$this->disk()->value}.visibility",
            'public',
        );
    }

    /**
     * Приватная ли коллекция (доступ через signed URL).
     */
    public function isPrivate(): bool
    {
        return $this->visibility() === 'private';
    }

    public static function list(): array
    {
        return array_map(fn(self $item) => $item->value, self::cases());
    }

    public static function forForm(): array
    {
        return [
            self::Files->value => 'Файлы',
            self::Photos->value => 'Фотографии',
            self::Images->value => 'Изображения',
            self::Videos->value => 'Видео',
            self::Audios->value => 'Аудио',
            self::Documents->value => 'Документы',
            self::Attachments->value => 'Вложения',
            self::Archives->value => 'Архивы',
            self::Reports->value => 'Отчёты',
            self::Plans->value => 'Планы',
            self::Certificates->value => 'Сертификаты',
        ];
    }

    public function getLabel(): string
    {
        return self::forForm()[$this->value];
    }

    public function getIcon(): ?string
    {
        return match ($this) {
            self::Files => 'heroicon-o-folder',
            self::Photos => 'heroicon-o-camera',
            self::Images => 'heroicon-o-photo',
            self::Videos => 'heroicon-o-video-camera',
            self::Audios => 'heroicon-o-musical-note',
            self::Documents => 'heroicon-o-document-text',
            self::Attachments => 'heroicon-o-paper-clip',
            self::Archives => 'heroicon-o-archive-box',
            self::Reports => 'heroicon-o-chart-bar',
            self::Plans => 'heroicon-o-calendar',
            self::Certificates => 'heroicon-o-badge-check',
        };
    }

    public function getColor(): string | array | null
    {
        return match ($this) {
            self::Files => Color::Blue,
            self::Photos => Color::Emerald,
            self::Images => Color::Purple,
            self::Videos => Color::Red,
            self::Audios => Color::Amber,
            self::Documents => Color::Cyan,
            self::Attachments => Color::Fuchsia,
            self::Archives => Color::Gray,
            self::Reports => Color::Orange,
            self::Plans => Color::Indigo,
            self::Certificates => Color::Green,
        };
    }
}
