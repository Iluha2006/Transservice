<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>API Documentation - {{ config('app.name') }}</title>
    
    <!-- Swagger UI (локальные файлы) -->
    <link rel="stylesheet" href="{{ asset('vendor/swagger-ui/dist/swagger-ui.css') }}">
    
    <style>
        body {
            margin: 0;
            padding: 0;
        }
        .swagger-ui .topbar {
            display: none;
        }
        .swagger-ui .info .title {
            color: #1f2937;
        }
        .swagger-ui .info .description {
            max-width: 100%;
        }
        .auth-wrapper {
            margin-right: 20px;
        }
    </style>
</head>
<body>
    <div id="swagger-ui"></div>

    <script src="{{ asset('vendor/swagger-ui/dist/swagger-ui-bundle.js') }}"></script>
    <script src="{{ asset('vendor/swagger-ui/dist/swagger-ui-standalone-preset.js') }}"></script>
    <script>
        window.onload = function() {
            const ui = SwaggerUIBundle({
                url: '{{ url('/api/spec.yaml') }}',
                dom_id: '#swagger-ui',
                presets: [
                    SwaggerUIBundle.presets.apis,
                    SwaggerUIStandalonePreset
                ],
                layout: "BaseLayout",
                deepLinking: true,
                showExtensions: true,
                showCommonExtensions: true,
                tryItOutEnabled: true,
                requestInterceptor: function(request) {
                    // Добавляем токен из Swagger UI авторизации
                    return request;
                },
                responseInterceptor: function(response) {
                    return response;
                },
                onComplete: function() {
                    // Устанавливаем заголовок страницы после загрузки
                    document.title = 'API Documentation - {{ config('app.name') }}';
                }
            });

            window.ui = ui;
        };
    </script>
</body>
</html>
