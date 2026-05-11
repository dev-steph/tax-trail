-- phpMyAdmin SQL Dump — Tax Trail (updated to match game)
-- Host: 127.0.0.1 | Server: MariaDB | PHP: 8.2
-- Import this into a database named: tax-trail1

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";
SET NAMES utf8mb4;

-- ============================================================
-- DROP existing tables (order matters for foreign keys)
-- ============================================================
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `events_log`;
DROP TABLE IF EXISTS `transactions`;
DROP TABLE IF EXISTS `taxes`;
DROP TABLE IF EXISTS `loans`;
DROP TABLE IF EXISTS `resources`;
DROP TABLE IF EXISTS `progress`;
DROP TABLE IF EXISTS `players`;
DROP TABLE IF EXISTS `roles`;
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================
-- Table: roles  (all 20 game roles)
-- ============================================================
CREATE TABLE `roles` (
  `role_id`      int(11)      NOT NULL AUTO_INCREMENT,
  `role_key`     varchar(50)  NOT NULL COMMENT 'JS constant key e.g. FARMER',
  `role_name`    varchar(100) NOT NULL COMMENT 'Display name',
  `start_kwacha` decimal(10,2) DEFAULT 3000.00,
  `sector`       varchar(50)  DEFAULT NULL,
  PRIMARY KEY (`role_id`),
  UNIQUE KEY `role_key` (`role_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `roles` (`role_key`, `role_name`, `start_kwacha`, `sector`) VALUES
('FARMER',      'Farmer',              3000.00, 'agriculture'),
('WORKER',      'Worker',              2000.00, 'professions'),
('ENTREPRENEUR','Entrepreneur',        5000.00, 'business'),
('SHOPKEEPER',  'Shopkeeper',          4000.00, 'business'),
('DOCTOR',      'Doctor',              6000.00, 'health'),
('LAWYER',      'Lawyer',              5500.00, 'professions'),
('ENGINEER',    'Electrical Engineer', 4000.00, 'professions'),
('ARCHITECT',   'Architect',           5000.00, 'professions'),
('DEVELOPER',   'Software Developer',  3000.00, 'professions'),
('OFFICER',     'Police Officer',      2500.00, 'public'),
('GUIDE',       'Tour Guide',          2800.00, 'creative'),
('JOURNALIST',  'Journalist',          2500.00, 'public'),
('NURSE',       'Nurse',               2200.00, 'health'),
('ARTIST',      'Artist',              2000.00, 'creative'),
('PHARMACIST',  'Pharmacist',          4500.00, 'health'),
('PILOT',       'Pilot',               5000.00, 'public'),
('AGENT',       'Real Estate Agent',   4000.00, 'business'),
('FISHERMAN',   'Fisherman',           2500.00, 'agriculture'),
('DESIGNER',    'Fashion Designer',    3500.00, 'business'),
('ELECTRICIAN', 'Electrician',         2800.00, 'professions');

-- ============================================================
-- Table: players
-- ============================================================
CREATE TABLE `players` (
  `player_id`      int(11)       NOT NULL AUTO_INCREMENT,
  `username`       varchar(50)   NOT NULL,
  `password`       varchar(255)  NOT NULL COMMENT 'bcrypt hash',
  `role_id`        int(11)       DEFAULT NULL,
  `kwacha`         decimal(10,2) DEFAULT 3000.00 COMMENT 'In-game currency',
  `wellbeing`      int(11)       DEFAULT 100     COMMENT '0-100',
  `fund`           decimal(5,2)  DEFAULT 50.00   COMMENT 'National fund % 0-100',
  `debt`           decimal(10,2) DEFAULT 0.00,
  `level`          int(11)       DEFAULT 1,
  `chapter`        int(11)       DEFAULT 0       COMMENT 'City index 0-6',
  `city_ev_idx`    int(11)       DEFAULT 0       COMMENT 'Event index within city',
  `badges`         text          DEFAULT ''      COMMENT 'Comma-separated badge keys',
  `total_tax_paid` decimal(10,2) DEFAULT 0.00,
  `game_completed` tinyint(1)    DEFAULT 0,
  `final_fund`     decimal(5,2)  DEFAULT NULL    COMMENT 'Fund % at game end',
  `created_at`     timestamp     NOT NULL DEFAULT current_timestamp(),
  `last_saved`     timestamp     NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`player_id`),
  UNIQUE KEY `username` (`username`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `players_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: resources  (role-specific inventory per player)
-- ============================================================
CREATE TABLE `resources` (
  `resource_id`   int(11)      NOT NULL AUTO_INCREMENT,
  `player_id`     int(11)      NOT NULL,
  `resource_key`  varchar(50)  NOT NULL COMMENT 'JS resource key e.g. fertiliser',
  `resource_name` varchar(100) NOT NULL COMMENT 'Display label',
  `quantity`      int(11)      DEFAULT 0,
  PRIMARY KEY (`resource_id`),
  UNIQUE KEY `player_resource` (`player_id`, `resource_key`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `resources_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: taxes  (log of every tax payment)
-- ============================================================
CREATE TABLE `taxes` (
  `tax_id`     int(11)       NOT NULL AUTO_INCREMENT,
  `player_id`  int(11)       DEFAULT NULL,
  `income`     decimal(10,2) DEFAULT NULL,
  `tax_rate`   decimal(5,2)  DEFAULT NULL,
  `tax_amount` decimal(10,2) DEFAULT NULL,
  `tax_type`   varchar(50)   DEFAULT 'income' COMMENT 'income|vat|paye|royalty|levy',
  `city`       varchar(50)   DEFAULT NULL,
  `tax_date`   timestamp     NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`tax_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `taxes_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: transactions  (every kwacha change)
-- ============================================================
CREATE TABLE `transactions` (
  `transaction_id`   int(11)       NOT NULL AUTO_INCREMENT,
  `player_id`        int(11)       DEFAULT NULL,
  `type`             enum('earn','pay','penalty','fine') DEFAULT 'pay',
  `item`             varchar(200)  DEFAULT NULL COMMENT 'Event title',
  `amount`           decimal(10,2) DEFAULT NULL,
  `city`             varchar(50)   DEFAULT NULL,
  `choice_key`       varchar(5)    DEFAULT NULL COMMENT 'A B or C',
  `good_choice`      tinyint(1)    DEFAULT 0,
  `transaction_date` timestamp     NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`transaction_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `transactions_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: events_log  (which events each player saw & chose)
-- ============================================================
CREATE TABLE `events_log` (
  `log_id`      int(11)      NOT NULL AUTO_INCREMENT,
  `player_id`   int(11)      DEFAULT NULL,
  `city`        varchar(50)  DEFAULT NULL,
  `event_title` varchar(200) DEFAULT NULL,
  `choice_key`  varchar(5)   DEFAULT NULL,
  `fund_delta`  decimal(5,2) DEFAULT NULL,
  `kwacha_delta`decimal(10,2)DEFAULT NULL,
  `good_choice` tinyint(1)   DEFAULT 0,
  `logged_at`   timestamp    NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`log_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `events_log_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: loans
-- ============================================================
CREATE TABLE `loans` (
  `loan_id`           int(11)       NOT NULL AUTO_INCREMENT,
  `player_id`         int(11)       DEFAULT NULL,
  `amount`            decimal(10,2) DEFAULT NULL,
  `interest_rate`     decimal(5,2)  DEFAULT NULL,
  `remaining_balance` decimal(10,2) DEFAULT NULL,
  `status`            varchar(20)   DEFAULT 'active',
  `created_at`        timestamp     NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`loan_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `loans_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ============================================================
-- Table: progress
-- ============================================================
CREATE TABLE `progress` (
  `progress_id` int(11) NOT NULL AUTO_INCREMENT,
  `player_id`   int(11) DEFAULT NULL,
  `experience`  int(11) DEFAULT 0,
  `level`       int(11) DEFAULT 1,
  PRIMARY KEY (`progress_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `progress_ibfk_1` FOREIGN KEY (`player_id`) REFERENCES `players` (`player_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

COMMIT;
