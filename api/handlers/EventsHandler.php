<?php

function events_handle(): void
{
    require_method('POST');

    $body = get_json_body();
    $campaignId = validate_campaign_id($body['campaign_id'] ?? null);
    $type = validate_event_type($body['type'] ?? null);

    $pdo = db();

    $exists = $pdo->prepare('SELECT id FROM campaigns WHERE id = ? LIMIT 1');
    $exists->execute([$campaignId]);
    if (!$exists->fetch()) {
        response_error('Campaign not found.', 404);
    }

    $ipHash = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');

    $stmt = $pdo->prepare('INSERT INTO events (campaign_id, type, ip_hash) VALUES (?, ?, ?)');
    $stmt->execute([$campaignId, $type, $ipHash]);

    response_success(['recorded' => true], 201);
}
