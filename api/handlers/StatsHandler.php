<?php

function stats_handle(): void
{
    require_method('GET');

    $pdo = db();
    $stmt = $pdo->query(
        "SELECT
            c.id,
            c.name,
            COALESCE(SUM(e.type = 'click'),      0) AS clicks,
            COALESCE(SUM(e.type = 'impression'), 0) AS impressions,
            CASE
                WHEN COALESCE(SUM(e.type = 'impression'), 0) = 0 THEN 0
                ELSE ROUND(
                    COALESCE(SUM(e.type = 'click'), 0) /
                    COALESCE(SUM(e.type = 'impression'), 0) * 100,
                    2
                )
            END AS ctr
         FROM campaigns c
         LEFT JOIN events e ON c.id = e.campaign_id
         GROUP BY c.id, c.name
         ORDER BY c.created_at DESC"
    );

    $rows = array_map(static function (array $row): array {
        return [
            'id'          => (int)$row['id'],
            'name'        => $row['name'],
            'clicks'      => (int)$row['clicks'],
            'impressions' => (int)$row['impressions'],
            'ctr'         => (float)$row['ctr'],
        ];
    }, $stmt->fetchAll());

    response_success($rows);
}
