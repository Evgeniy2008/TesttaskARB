<?php

declare(strict_types=1);

require_once __DIR__ . '/config/Database.php';
require_once __DIR__ . '/Response.php';
require_once __DIR__ . '/middleware/Security.php';
require_once __DIR__ . '/middleware/Validator.php';
require_once __DIR__ . '/handlers/CampaignsHandler.php';
require_once __DIR__ . '/handlers/EventsHandler.php';
require_once __DIR__ . '/handlers/StatsHandler.php';

boot_security();

set_exception_handler(static function (Throwable $e): never {
    response_error('Internal server error.', 500);
});

$uri = parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
$uri = rtrim(preg_replace('#/+#', '/', $uri), '/');

match (true) {
    (bool)preg_match('#/api/campaigns$#', $uri) => campaigns_handle(),
    (bool)preg_match('#/api/events$#', $uri)    => events_handle(),
    (bool)preg_match('#/api/stats$#', $uri)     => stats_handle(),
    default                                      => response_error('Not found.', 404),
};
