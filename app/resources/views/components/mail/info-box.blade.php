@props([
    'title' => '',
    'variant' => 'default',
    'items' => [],
])

@php
$variants = [
    'default' => [
        'bg' => '#f5f1e8',
        'border' => '#e5d4b8',
        'title' => '#7a5f37',
        'text' => '#8b6d43',
    ],
    'highlight' => [
        'bg' => '#faf7f2',
        'border' => '#b79357',
        'title' => '#7a5f37',
        'text' => '#8b6d43',
    ],
    'warning' => [
        'bg' => '#fffbeb',
        'border' => '#f59e0b',
        'title' => '#92400e',
        'text' => '#78350f',
    ],
    'error' => [
        'bg' => '#fef2f2',
        'border' => '#dc2626',
        'title' => '#991b1b',
        'text' => '#7f1d1d',
    ],
];

$colors = $variants[$variant] ?? $variants['default'];
@endphp

<table width="100%" cellpadding="0" cellspacing="0" role="presentation"
       style="margin: 24px 0; background-color: {{ $colors['bg'] }}; border-radius: 8px; border-left: 4px solid {{ $colors['border'] }};">
<tr>
<td style="padding: 20px 24px;">
@if($title)
<p
style="margin: 0 0 16px 0; font-size: 14px; font-weight: 600; color: {{ $colors['title'] }}; text-transform: uppercase; letter-spacing: 0.5px;">
{{ $title }}
</p>
@endif

@if(!empty($items))
<table width="100%" cellpadding="0" cellspacing="0" role="presentation">
@foreach($items as $item)
<tr>
<td style="padding: 6px 0; font-size: 14px; color: {{ $colors['title'] }}; width: 40%; font-weight: 500;">
{{ $item['label'] }}:
</td>
<td style="padding: 6px 0; font-size: 14px; color: #231f20; font-weight: 600;">
{!! $item['value'] !!}
</td>
</tr>
@endforeach
</table>
@else
<div style="font-size: 15px; color: {{ $colors['text'] }}; line-height: 1.6;">
{!! $slot !!}
</div>
@endif
</td>
</tr>
</table>
