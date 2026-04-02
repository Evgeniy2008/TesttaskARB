<?php

function validate_campaign_name(mixed $value): string
{
    if (!is_string($value) || trim($value) === '') {
        response_error('Field "name" is required and must be a non-empty string.', 422);
    }

    $name = mb_substr(trim($value), 0, 255);
    if (mb_strlen($name) < 2) {
        response_error('Campaign name must be at least 2 characters.', 422);
    }

    return $name;
}

function validate_campaign_id(mixed $value): int
{
    if (!is_int($value) && !ctype_digit((string)$value)) {
        response_error('Field "campaign_id" must be a positive integer.', 422);
    }

    $id = (int)$value;
    if ($id <= 0) {
        response_error('Field "campaign_id" must be a positive integer.', 422);
    }

    return $id;
}

function validate_event_type(mixed $value): string
{
    $allowed = ['click', 'impression'];
    if (!is_string($value) || !in_array($value, $allowed, true)) {
        response_error('Field "type" must be one of: click, impression.', 422);
    }

    return $value;
}
