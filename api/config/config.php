<?php

return [
    'db' => [
        'host'    => 'localhost',
        'name'    => 'testtask',
        'user'    => 'root',
        'pass'    => 'root',
        'charset' => 'utf8mb4',
    ],
    'cors' => [
        'allowed_origins' => [
            'http://localhost:5173',
            'http://localhost:3000',
            'http://websitefortask',
            'http://websiteForTask',
        ],
    ],
    'rate_limit' => [
        'requests' => 60,
        'window'   => 60,
    ],
];
