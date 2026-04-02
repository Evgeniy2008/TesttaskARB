<?php

function response_json(mixed $data, int $status = 200): never
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function response_error(string $message, int $status = 400): never
{
    response_json(['error' => $message], $status);
}

function response_success(mixed $data, int $status = 200): never
{
    response_json(['data' => $data], $status);
}
