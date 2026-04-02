CREATE DATABASE IF NOT EXISTS ad_campaigns
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE ad_campaigns;

CREATE TABLE IF NOT EXISTS campaigns (
    id   INT UNSIGNED    AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255)    NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS events (
    id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    campaign_id INT UNSIGNED NOT NULL,
    type        ENUM('click','impression') NOT NULL,
    ip_hash     CHAR(64)     NOT NULL,
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (campaign_id) REFERENCES campaigns(id) ON DELETE CASCADE,
    INDEX idx_campaign_id (campaign_id),
    INDEX idx_type        (type),
    INDEX idx_created_at  (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rate_limits (
    id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ip_hash      CHAR(64)     NOT NULL,
    endpoint     VARCHAR(50)  NOT NULL,
    requests     INT UNSIGNED DEFAULT 1,
    window_start TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_ip_endpoint (ip_hash, endpoint),
    INDEX idx_window_start (window_start)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
