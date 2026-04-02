<?php

function campaigns_handle(): void
{
    $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($method === 'GET') {
        campaigns_index();
        return;
    }

    if ($method === 'POST') {
        campaigns_store();
        return;
    }

    response_error('Method not allowed.', 405);
}

function campaigns_index(): void
{
    $pdo = db();
    $stmt = $pdo->query('SELECT id, name, created_at FROM campaigns ORDER BY created_at DESC');
    response_success($stmt->fetchAll());
}

function campaigns_store(): void
{
    $body = get_json_body();
    $name = validate_campaign_name($body['name'] ?? null);

    $pdo = db();
    $stmt = $pdo->prepare('INSERT INTO campaigns (name) VALUES (?)');
    $stmt->execute([$name]);

    $id = (int)$pdo->lastInsertId();
    $row = $pdo->prepare('SELECT id, name, created_at FROM campaigns WHERE id = ?');
    $row->execute([$id]);

    response_success($row->fetch(), 201);
}
