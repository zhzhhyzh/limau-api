-- phpMyAdmin SQL Dump
-- version 4.9.7
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Nov 15, 2023 at 12:25 PM
-- Server version: 5.7.39
-- PHP Version: 7.4.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `limauuat`
--

-- --------------------------------------------------------

--
-- Table structure for table `backup`
--

CREATE TABLE `backup` (
  `id` int(11) NOT NULL,
  `filename` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mode` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'AUTO',
  `user` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT 'SYSTEM',
  `status` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'CMP',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `errlogpf`
--

CREATE TABLE `errlogpf` (
  `id` int(11) NOT NULL,
  `api` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `error_code` varchar(5000) COLLATE utf8mb4_unicode_ci NOT NULL,
  `error_desc` varchar(5000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `incoming` varchar(5000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `caller` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `mntlogpf`
--

CREATE TABLE `mntlogpf` (
  `id` int(11) NOT NULL,
  `prmntfile` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prmntkey` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prfieldnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prfldolddta` text COLLATE utf8mb4_unicode_ci,
  `prfldnewdta` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `praction` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prmntusr` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prfunacs`
--

CREATE TABLE `prfunacs` (
  `id` int(11) NOT NULL,
  `pracsfun` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pracsrol` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pracssts` tinyint(1) DEFAULT '1',
  `pracsa01` tinyint(1) DEFAULT '0',
  `pracsa02` tinyint(1) DEFAULT '0',
  `pracsa03` tinyint(1) DEFAULT '0',
  `pracsa04` tinyint(1) DEFAULT '0',
  `pracsa05` tinyint(1) DEFAULT '0',
  `pracsa06` tinyint(1) DEFAULT '0',
  `pracsa07` tinyint(1) DEFAULT '0',
  `pracsa08` tinyint(1) DEFAULT '0',
  `pracsa09` tinyint(1) DEFAULT '0',
  `pracsa10` tinyint(1) DEFAULT '0',
  `crtuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prfunacs`
--

INSERT INTO `prfunacs` (`id`, `pracsfun`, `pracsrol`, `pracssts`, `pracsa01`, `pracsa02`, `pracsa03`, `pracsa04`, `pracsa05`, `pracsa06`, `pracsa07`, `pracsa08`, `pracsa09`, `pracsa10`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'NOT', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(2, 'TRCV', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(3, 'NOTSCH', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(4, 'MTDA', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(5, 'NOTNEW', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(6, 'SEG', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(7, 'NOTGRP', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(8, 'NOTGRPD', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(9, 'NOTSUBS', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(10, 'PWPOLICY', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(11, 'FUNC', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(12, 'ACES', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(13, 'GEN', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(14, 'COMP', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(15, 'COMPWEB', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(16, 'WEBDOC', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(17, 'PRICING', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(18, 'PRICEITEM', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(19, 'MBRPROF', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(20, 'MBRNOTI', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(21, 'VEHICLE', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(22, 'ADMA', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(23, 'PROF', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29'),
(24, 'BACKUP', 'ADM', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:49:10', '2023-11-15 02:49:29');

-- --------------------------------------------------------

--
-- Table structure for table `prfuncde`
--

CREATE TABLE `prfuncde` (
  `id` int(11) NOT NULL,
  `prfuncde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prfunnme` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prfunlnm` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prfunsts` tinyint(1) DEFAULT '1',
  `prfungrp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prfuna01` tinyint(1) DEFAULT '0',
  `prfuna02` tinyint(1) DEFAULT '0',
  `prfuna03` tinyint(1) DEFAULT '0',
  `prfuna04` tinyint(1) DEFAULT '0',
  `prfuna05` tinyint(1) DEFAULT '0',
  `prfuna06` tinyint(1) DEFAULT '0',
  `prfuna07` tinyint(1) DEFAULT '0',
  `prfuna08` tinyint(1) DEFAULT '0',
  `prfuna09` tinyint(1) DEFAULT '0',
  `prfuna10` tinyint(1) DEFAULT '0',
  `prfunl01` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl02` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl03` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl04` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl05` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl06` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl07` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl08` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl09` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prfunl10` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prfuncde`
--

INSERT INTO `prfuncde` (`id`, `prfuncde`, `prfunnme`, `prfunlnm`, `prfunsts`, `prfungrp`, `prfuna01`, `prfuna02`, `prfuna03`, `prfuna04`, `prfuna05`, `prfuna06`, `prfuna07`, `prfuna08`, `prfuna09`, `prfuna10`, `prfunl01`, `prfunl02`, `prfunl03`, `prfunl04`, `prfunl05`, `prfunl06`, `prfunl07`, `prfunl08`, `prfunl09`, `prfunl10`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'PWPOLICY', 'Password Policy', 'Password Policy', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-05-19 04:08:45', '2023-05-19 04:08:45'),
(2, 'FUNC', 'Functions', 'Functions', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-07-17 07:10:47', '2023-07-17 07:10:47'),
(3, 'ACES', 'Accessibility', 'Accessibility', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-07-17 07:11:16', '2023-07-17 07:11:16'),
(4, 'GEN', 'General Parameter', 'General Parameter', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-07-17 07:12:27', '2023-07-17 07:12:27'),
(5, 'ADMA', 'Admin Accounts', 'Admin Accounts', 1, 'SET', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-07-17 07:13:02', '2023-07-17 07:13:02'),
(6, 'PROF', 'Profile', 'Profile', 1, 'SET', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-07-17 07:13:27', '2023-07-17 07:13:27'),
(7, 'COMP', 'Company', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-07 02:41:10', '2023-08-07 02:41:10'),
(8, 'COMPWEB', 'Company Website', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-07 02:41:38', '2023-08-07 02:41:38'),
(9, 'WEBDOC', 'Website Document', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-07 02:44:02', '2023-08-07 02:44:02'),
(10, 'PRICING', 'Pricing', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-07 02:44:33', '2023-08-07 02:44:33'),
(11, 'PRICEITEM', 'Price Item', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-07 02:44:51', '2023-08-07 02:44:51'),
(12, 'BACKUP', 'Backup Database', 'Backup Database', 1, 'SET', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'DOWNLOAD', '', '', '', '', '', '', '', NULL, NULL, '2023-08-11 11:09:16', '2023-08-11 11:09:36'),
(13, 'NOT', 'Notification', '', 1, 'NOTIFY', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-09-18 06:37:55', '2023-09-18 06:37:55'),
(14, 'TRCV', 'Test Recipient', '', 1, 'NOTIFY', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'DEL', '', '', '', '', '', '', '', NULL, NULL, '2023-09-18 06:38:15', '2023-09-18 06:38:15'),
(15, 'NOTSCH', 'Notification Schedule Detail', '', 1, 'NOTIFY', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-09-21 07:21:56', '2023-09-21 07:21:56'),
(16, 'MTDA', 'Metadata', '', 1, 'NOTIFY', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', 'UPLOAD', '', '', '', '', '', NULL, NULL, '2023-09-26 04:45:02', '2023-09-26 04:45:02'),
(17, 'NOTNEW', 'New Message', '', 1, 'NOTIFY', 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'ADD', '', '', '', '', '', '', '', '', '', NULL, NULL, '2023-10-11 07:18:49', '2023-10-11 07:18:49'),
(18, 'SEG', 'Segment', '', 1, 'NOTIFY', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-10-11 07:19:02', '2023-10-11 07:19:02'),
(19, 'MBRPROF', 'Member Profile', '', 1, 'PARAM', 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', '', '', '', '', '', '', '', '', '', NULL, NULL, '2023-11-02 05:56:45', '2023-11-02 05:56:45'),
(20, 'MBRNOTI', 'Member Notification', '', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-11-14 10:32:47', '2023-11-14 10:32:47'),
(21, 'NOTGRP', 'Notification Group', '', 1, 'NOTIFY', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', 'ADD', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-11-14 10:34:17', '2023-11-14 10:34:17'),
(22, 'NOTGRPD', 'Notification Group Data', '', 1, 'NOTIFY', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-11-14 10:34:46', '2023-11-14 10:34:46'),
(23, 'NOTSUBS', 'Notification Subscription', '', 1, 'NOTIFY', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-11-14 17:03:27', '2023-11-14 17:03:27'),
(24, 'VEHICLE', 'Vehicle Parameter', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-11-14 17:03:57', '2023-11-14 17:03:57');

-- --------------------------------------------------------

--
-- Table structure for table `prgencde`
--

CREATE TABLE `prgencde` (
  `id` int(11) NOT NULL,
  `prgtycde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prgecode` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prgedesc` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prgeldes` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prgencde`
--

INSERT INTO `prgencde` (`id`, `prgtycde`, `prgecode`, `prgedesc`, `prgeldes`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(268, 'EFTDATM', 'U', 'No Reset / No Expiry', 'Unlimited', 'admin', 'vincent', '2022-09-28 09:05:23', '2022-11-15 09:21:44'),
(269, 'EFTDATM', 'M', 'Month', 'Month', 'admin', NULL, '2022-09-28 09:05:23', '2022-09-28 09:05:23'),
(270, 'EFTDATM', 'D', 'DAY', 'DAY', 'admin', NULL, '2022-09-28 09:05:23', '2022-09-28 09:05:23'),
(271, 'EFTDATM', 'Y', 'YEAR', 'YEAR', 'admin', NULL, '2022-09-28 09:05:23', '2022-09-28 09:05:23'),
(272, 'CRDTYPE', 'L', 'LOYALTY', 'L - Loyalty', 'admin', NULL, '2022-09-28 09:05:23', '2022-09-28 09:05:23'),
(383, 'CASSTS', 'CMP', 'Completed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(384, 'CASSTS', 'OPN', 'Open', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(385, 'CASSTS', 'NEW', 'New', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(388, 'ACTSTS', 'S01', 'New', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(389, 'ACTSTS', 'S02', 'Pending Review', '', 'admin', 'cwq', '2021-12-15 09:01:43', '2022-06-21 07:39:44'),
(390, 'ACTSTS', 'S03', 'Cancelled', '', NULL, 'cwq', '2021-12-15 09:01:43', '2022-06-21 07:40:05'),
(392, 'ACTSTS', 'S05', 'Pending Consult', '', 'admin', 'cwq', '2021-12-15 09:01:43', '2022-06-21 07:40:52'),
(396, 'ACTCDE', 'A01', 'Submit Next', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(398, 'ACTCDE', 'A02', 'Cancel', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(402, 'ACTIND', 'S', 'Start', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(403, 'ACTIND', 'E', 'End', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(404, 'STS', 'A', 'Active', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(405, 'STS', 'E', 'Expired', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(406, 'SLA', 'D', 'Day(s)', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(407, 'SLA', 'M', 'Month(s)', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(408, 'ASGMTD', 'M', 'Manual', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(409, 'YESORNO', 'Y', 'Yes', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(410, 'YESORNO', 'N', 'No', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(411, 'USRTYP', 'ADM', 'Admin', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(412, 'USRTYP', 'MBR', 'Member', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(413, 'USRSTS', 'A', 'Active', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(414, 'USRSTS', 'L', 'Locked', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(415, 'USRSTS', 'C', 'Closed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(416, 'UPLRST', '01', 'Good', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(417, 'UPLRST', '02', 'Fail', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(418, 'UPLSTS', 'PD', 'Pending', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(419, 'UPLSTS', 'CP', 'Completed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(420, 'UPLSTS', 'PC', 'Partial Complete', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(421, 'UPLSTS', 'FL', 'Failed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(422, 'JOBCDE', 'BACK', 'Backup Database', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(423, 'JOBCDE', 'SCHN', 'Scheduled Notification', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(424, 'JOBCDE', 'SCHA', 'Scheduled Announcement', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(425, 'JOBCDE', 'KPKTEXP', 'KPKT Expiry Noti', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(426, 'JOBCDE', 'MBREXP', 'Membership Expiry Noti', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(427, 'JOBSTS', 'ERR', 'Error', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(428, 'JOBSTS', 'CMP', 'Completed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(429, 'ANNTYP', 'SYS', 'System', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(430, 'ANNTYP', 'EVT', 'Event', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(431, 'ANNTYP', 'INF', 'Information', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(432, 'PRGENCDE', '1', 'Active', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(433, 'PRGENCDE', '2', 'Closed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(434, 'PRGENCDE', '3', 'Suspended', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(435, 'JOBDGN', 'DR', 'Director', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(436, 'JOBDGN', 'SH', 'Shareholder', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(437, 'JOBDGN', 'NM', 'Nominees', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(438, 'IDTYPE', 'NRIC', 'New IC Number', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(439, 'IDTYPE', 'PSP', 'Passport', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(440, 'BLKSTS', '1', 'Active', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(442, 'WLISTCAT', 'INT', 'Internal', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(443, 'WLISTCAT', 'EXT', 'External', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(444, 'WLISTTYPE', 'BLKLST', 'Blacklist', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(445, 'CUSTTYPE', 'I', 'Individual', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(446, 'CUSTTYPE', 'E', 'Entity', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(447, 'APPSTS', 'NEW', 'New Application', '', 'admin', 'janice', '2021-12-15 09:01:43', '2021-12-20 02:34:52'),
(448, 'APPSTS', 'APV', 'Approved', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(449, 'APPSTS', 'REJ', 'Rejected', '', NULL, NULL, '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(450, 'APLDOC', 'SSMDOC', 'SSM Business Reg', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(451, 'APLDOC', 'KPKTLIC', 'KPKT License', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(452, 'DOCTYP', 'IMG', 'Image', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(453, 'DOCTYP', 'DOC', 'Document', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(454, 'PNTTYP', 'ANN', 'Announcement', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(455, 'NOTCHNL', 'EML', 'Email', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(457, 'NOTTYPE', 'ADH', 'Adhoc', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(458, 'NOTTYPE', 'SCH', 'Scheduled', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(459, 'DEVSTS', 'PEN', 'Pending', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(460, 'DEVSTS', 'CMP', 'Delivered', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(461, 'DEVSTS', 'FAL', 'Failed', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(462, 'NOTDTP', 'ADH', 'Adhoc', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(463, 'NOTDTP', 'SCH', 'Scheduled', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(464, 'USRROLE', 'ADM', 'Admin', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(465, 'USRROLE', 'BO', 'Back Office', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(466, 'USRROLE', 'MBR', 'Member', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(467, 'SALTN', 'MR', 'Mr', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(468, 'SALTN', 'MRS', 'Mrs', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(469, 'SALTN', 'MS', 'Miss', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(470, 'STATE', 'JHR', 'Johor', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(471, 'STATE', 'KDH', 'Kedah', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(472, 'STATE', 'KTN', 'Kelantan', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(473, 'STATE', 'MLK', 'Melaka', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(474, 'STATE', 'NSN', 'Negeri Sembilan', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(475, 'STATE', 'PHG', 'Pahang', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(476, 'STATE', 'PNG', 'Penang', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(477, 'STATE', 'PRK', 'Perak', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(478, 'STATE', 'PLS', 'Perlis', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(479, 'STATE', 'SBH', 'Sabah', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(480, 'STATE', 'SWK', 'Sarawak', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(481, 'STATE', 'SGR', 'Selangor', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(482, 'STATE', 'TRG', 'Terengganu', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(483, 'STATE', 'KUL', 'Kuala Lumpur', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(484, 'STATE', 'LBN', 'Labuan', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(485, 'STATE', 'PJY', 'Putrajaya', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(486, 'DATECODE', 'KPKTEXP', '90', '', 'admin', 'cwq', '2021-12-15 09:01:43', '2021-12-22 08:46:44'),
(487, 'DATECODE', 'MBREXP', '90', '', 'admin', 'cwq', '2021-12-15 09:01:43', '2021-12-22 08:46:52'),
(488, 'NUMBER', '1', '1', '1', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(489, 'NUMBER', '2', '2', '2', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(490, 'NUMBER', '3', '3', '3', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(491, 'NUMBER', '4', '4', '4', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(492, 'NUMBER', '5', '5', '5', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(493, 'NUMBER', '6', '6', '6', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(494, 'NUMBER', '7', '7', '7', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(495, 'NUMBER', '8', '8', '8', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(496, 'NUMBER', '9', '9', '9', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(497, 'NUMBER', '10', '10', '10', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(498, 'GTMAND', 'M', 'Mandatory', 'Mandatory', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(499, 'GTMAND', 'O', 'Optional', 'Optional', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(500, 'GTCAT', 'B', 'Business', 'Business', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(501, 'GTCAT', 'T', 'Technical', 'Technical', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(502, 'CNTRY', 'MY', 'Malaysia', NULL, 'aqilah', NULL, '2021-12-15 09:18:44', '2021-12-15 09:18:44'),
(503, 'CNTRY', 'SG', 'Singapore', NULL, 'aqilah', NULL, '2021-12-15 09:19:27', '2021-12-15 09:19:27'),
(504, 'GENDER', 'F', 'Female', NULL, 'aqilah', NULL, '2021-12-15 09:21:57', '2021-12-15 09:21:57'),
(505, 'GENDER', 'M', 'Male', NULL, 'aqilah', NULL, '2021-12-15 09:22:03', '2021-12-15 09:22:03'),
(506, 'NOTSTAT', 'A', 'Active', NULL, 'aqilah', NULL, '2021-12-15 09:42:39', '2021-12-15 09:42:39'),
(508, 'FUNGRP', 'PARAM', 'Parameter', 'parameter', 'admin', 'aqilah', '2021-12-15 00:00:00', '2021-12-16 02:42:50'),
(511, 'FUNGRP', 'SET', 'Setting', 'Setting', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(512, 'FUNGRP', 'NOTIFY', 'Notification', 'Notification', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(513, 'LENGTH', '1', '1', NULL, 'vincent', NULL, '2021-12-15 10:41:26', '2021-12-15 10:41:26'),
(514, 'LENGTH', '2', '2', NULL, 'vincent', NULL, '2021-12-15 10:41:36', '2021-12-15 10:41:36'),
(515, 'LENGTH', '3', '3', NULL, 'vincent', NULL, '2021-12-15 10:41:43', '2021-12-15 10:41:43'),
(516, 'LENGTH', '4', '4', NULL, 'vincent', NULL, '2021-12-15 10:41:50', '2021-12-15 10:41:50'),
(517, 'LENGTH', '5', '5', NULL, 'vincent', NULL, '2021-12-15 10:41:58', '2021-12-15 10:41:58'),
(518, 'LENGTH', '6', '6', NULL, 'vincent', NULL, '2021-12-15 10:42:14', '2021-12-15 10:42:14'),
(519, 'LENGTH', '7', '7', NULL, 'vincent', NULL, '2021-12-15 10:42:27', '2021-12-15 10:42:27'),
(520, 'LENGTH', '8', '8', NULL, 'vincent', NULL, '2021-12-15 10:42:35', '2021-12-15 10:42:35'),
(521, 'LENGTH', '9', '9', NULL, 'vincent', NULL, '2021-12-15 10:42:43', '2021-12-15 10:42:43'),
(523, 'FUNCACT', 'ADD', 'ADD', NULL, 'vincent', NULL, '2021-12-15 10:43:55', '2021-12-15 10:43:55'),
(524, 'FUNCACT', 'DEL', 'DELETE', NULL, 'vincent', NULL, '2021-12-15 10:44:05', '2021-12-15 10:44:05'),
(525, 'FUNCACT', 'EDIT', 'EDIT', NULL, 'vincent', NULL, '2021-12-15 10:44:17', '2021-12-15 10:44:17'),
(526, 'FUNCACT', 'LINK', 'LINK', NULL, 'vincent', NULL, '2021-12-15 10:44:26', '2021-12-15 10:44:26'),
(527, 'FUNCACT', 'UNLINK', 'UNLINK', NULL, 'vincent', NULL, '2021-12-15 10:44:36', '2021-12-15 10:44:36'),
(528, 'FUNCACT', 'VIEW', 'VIEW', NULL, 'vincent', NULL, '2021-12-15 10:44:43', '2021-12-15 10:44:43'),
(529, 'FUNACT', 'ADD', 'ADD', NULL, 'vincent', NULL, '2021-12-15 10:47:24', '2021-12-15 10:47:24'),
(530, 'FUNACT', 'DEL', 'DEL', NULL, 'vincent', NULL, '2021-12-15 10:47:58', '2021-12-15 10:47:58'),
(531, 'FUNACT', 'EDIT', 'EDIT', NULL, 'vincent', NULL, '2021-12-15 10:48:06', '2021-12-15 10:48:06'),
(532, 'FUNACT', 'LINK', 'LINK', NULL, 'vincent', NULL, '2021-12-15 10:48:14', '2021-12-15 10:48:14'),
(533, 'FUNACT', 'UNLINK', 'UNLINK', NULL, 'vincent', NULL, '2021-12-15 10:48:22', '2021-12-15 10:48:22'),
(534, 'FUNACT', 'VIEW', 'VIEW', NULL, 'vincent', NULL, '2021-12-15 10:48:32', '2021-12-15 10:48:32'),
(536, 'MBRSTS', '1', 'Active', 'Active', 'admin', NULL, '2021-12-16 03:46:15', '2021-12-16 03:46:15'),
(537, 'MBRSTS', '2', 'Closed', 'Closed', 'admin', NULL, '2021-12-16 03:46:21', '2021-12-16 03:46:21'),
(538, 'MBRSTS', '3', 'Suspended', 'Suspended', 'admin', NULL, '2021-12-16 03:46:29', '2021-12-16 03:46:29'),
(539, 'LENGTH', 'ten', '10', NULL, 'vincent', NULL, '2021-12-16 03:52:35', '2021-12-16 03:52:35'),
(540, 'ANTYP', 'SYS', 'System', 'System', 'admin', NULL, '2021-12-17 09:01:52', '2021-12-17 09:01:52'),
(541, 'ANTYP', 'EVT', 'Event', 'Event', 'admin', NULL, '2021-12-17 09:02:11', '2021-12-17 09:02:11'),
(542, 'ANTYP', 'INF', 'Information', 'Information', 'admin', NULL, '2021-12-17 09:02:27', '2021-12-17 09:02:27'),
(543, 'USRSTS', 'E', 'Expired', 'Expired', 'aqilah', NULL, '2021-12-20 05:54:09', '2021-12-20 05:54:09'),
(545, 'FUNACT', 'UPLOAD', 'UPLOAD', NULL, 'vincent', NULL, '2021-12-21 08:09:06', '2021-12-21 08:09:06'),
(546, 'DATECODE', 'KPKTEXP2', '30', NULL, 'cwq', NULL, '2021-12-22 08:47:00', '2021-12-22 08:47:00'),
(547, 'DATECODE', 'MBREXP2', '30', NULL, 'cwq', NULL, '2021-12-22 08:47:07', '2021-12-22 08:47:07'),
(548, 'FUNCACT', 'BROADCAST', 'BROADCAST', NULL, 'vincent', NULL, '2021-12-23 07:13:20', '2021-12-23 07:13:20'),
(549, 'FUNACT', 'BROADCAST', 'BROADCAST', NULL, 'vincent', NULL, '2021-12-23 07:15:50', '2021-12-23 07:15:50'),
(550, 'SALTN', 'TSR', 'Tan Sri', NULL, 'janice', NULL, '2021-12-27 07:19:36', '2021-12-27 07:19:36'),
(555, 'SALTN', 'DTK', 'Datuk', NULL, 'janice', NULL, '2021-12-27 07:21:05', '2021-12-27 07:21:05'),
(556, 'SALTN', 'DTO', 'Dato', NULL, 'janice', NULL, '2021-12-27 07:21:25', '2021-12-27 07:21:25'),
(559, 'SALTN', 'DSR', 'Dato Sri', NULL, 'janice', NULL, '2021-12-27 07:23:04', '2021-12-27 07:23:04'),
(560, 'SALTN', 'PSR', 'Puan Sri', NULL, 'janice', NULL, '2021-12-27 07:23:27', '2021-12-27 07:23:27'),
(561, 'SALTN', 'DTS', 'Datin Sri', NULL, 'janice', NULL, '2021-12-27 07:23:43', '2021-12-27 07:23:43'),
(562, 'SALTN', 'DTN', 'Datin', NULL, 'janice', NULL, '2021-12-27 07:24:30', '2021-12-27 07:24:30'),
(563, 'BCKMODE', 'AUTO', 'Daily Job', 'Daily Job', 'cwq', NULL, '2021-12-30 05:54:09', '2021-12-30 05:54:09'),
(564, 'BCKMODE', 'MANU', 'Manual', 'Manual', 'cwq', NULL, '2021-12-30 05:54:18', '2021-12-30 05:54:18'),
(565, 'BCKSTS', 'CMP', 'Completed', 'Completed', 'cwq', NULL, '2021-12-30 05:54:31', '2021-12-30 05:54:31'),
(566, 'BCKSTS', 'FAL', 'Failed', 'Failed', 'cwq', NULL, '2021-12-30 05:54:37', '2021-12-30 05:54:37'),
(567, 'BCKSTS', 'DOW', 'Downloaded', 'Downloaded', 'cwq', NULL, '2021-12-30 05:54:45', '2021-12-30 05:54:45'),
(568, 'FUNCACT', 'JOBHIS', 'Job History', NULL, 'vincent', NULL, '2021-12-31 04:42:50', '2021-12-31 04:42:50'),
(570, 'MULTI', 'BLKLST', '125', NULL, 'cwq', NULL, '2022-01-28 09:29:40', '2022-01-28 09:29:40'),
(571, 'MULTI', 'BLKSCH', '1254', NULL, 'cwq', NULL, '2022-01-28 09:29:53', '2022-01-28 09:29:53'),
(572, 'IDTYPE', 'OIC', 'Old IC Number', '', 'admin', 'admin', '2022-04-18 00:00:00', '2023-11-14 09:30:29'),
(574, 'PRDGRP', 'LAWYER', 'Lawyer', 'Lawyer', 'admin', 'admin', '2022-06-13 00:00:00', '2022-06-13 00:00:00'),
(576, 'WRKIND', 'U', 'Workgroup User', 'Workgroup User', 'admin', 'admin', '2022-06-13 00:00:00', '2022-06-13 00:00:00'),
(577, 'WRKIND', 'G', 'Workgroup User Group', 'Workgroup User Group', 'admin', 'admin', '2022-06-13 00:00:00', '2022-06-13 00:00:00'),
(578, 'PRODTYPE', 'C', 'Consultation', 'Consultation', NULL, 'cwq', '2022-06-13 11:14:12', '2022-06-20 06:49:38'),
(584, 'USRROLE', 'PRO', 'Consultant', 'Consultant', 'admin', 'admin', '2022-06-17 00:00:00', '2022-06-17 00:00:00'),
(585, 'USRROLE', 'PRA', 'Consultant Admin', 'Consultant Admin', 'admin', 'admin', '2022-06-17 00:00:00', '2022-06-17 00:00:00'),
(587, 'PRDGRP', 'ACCOUNT', 'Accounting', 'Accounting', 'cwq', NULL, '2022-06-20 06:50:10', '2022-06-20 06:50:10'),
(588, 'PRDGRP', 'PPIM', 'PPIM', 'PPIM', 'cwq', NULL, '2022-06-20 06:50:17', '2022-06-20 06:50:17'),
(589, 'PRDGRP', 'KPKT', 'KPKT', 'KPKT', 'cwq', NULL, '2022-06-20 06:50:23', '2022-06-20 06:50:23'),
(590, 'PRDGRP', 'CONSULT', 'Consultation', 'Consultation', 'cwq', NULL, '2022-06-20 06:50:34', '2022-06-20 06:50:34'),
(591, 'ASGMTD', 'R', 'Round Robin', 'Round Robin', 'cwq', NULL, '2022-06-21 03:22:44', '2022-06-21 03:22:44'),
(592, 'ACTSTS', 'S07', 'Completed', NULL, 'cwq', NULL, '2022-06-21 07:42:08', '2022-06-21 07:42:08'),
(596, 'ACTCDE', 'A03', 'Return to Sender', NULL, 'cwq', NULL, '2022-06-21 07:45:00', '2022-06-21 07:45:00'),
(597, 'ACTCDE', 'A04', 'Complete', NULL, 'cwq', 'cwq', '2022-06-21 07:45:08', '2022-06-24 03:47:30'),
(598, 'CONMTD', 'P', 'Phone', 'Phone', NULL, NULL, '2022-06-17 12:42:18', '2022-06-17 12:42:18'),
(599, 'CONMTD', 'E', 'Email', 'Email', NULL, NULL, '2022-06-17 12:42:18', '2022-06-17 12:42:18'),
(602, 'ACTSTS', 'S00', 'Open', 'Open', 'cwq', NULL, '2022-06-23 09:57:42', '2022-06-23 09:57:42'),
(604, 'CASSTS', 'WIP', 'Work in Progress', 'Work in Progress', 'admin', 'admin', '2022-06-24 00:00:00', '2022-06-24 00:00:00'),
(605, 'ACTIND', 'P', 'Previous', 'Previous', 'admin', NULL, '2022-06-27 07:18:07', '2022-06-27 07:18:07'),
(606, 'ACTIND', 'R', 'Resubmit', 'Resubmit', 'cwq', NULL, '2022-06-28 08:22:06', '2022-06-28 08:22:06'),
(607, 'ACTCDE', 'A05', 'Re-Submit', 'Re-Submit', 'cwq', NULL, '2022-06-28 08:35:49', '2022-06-28 08:35:49'),
(609, 'RPTSTS', 'P', 'Pending', 'Pending', 'admin', 'admin', '2022-07-11 00:00:00', '2022-07-11 00:00:00'),
(610, 'RPTSTS', 'C', 'Completed', 'Completed', 'admin', 'admin', '2022-07-11 00:00:00', '2022-07-11 00:00:00'),
(611, 'RPTSTS', 'E', 'Generation Error', 'Generation Error', 'admin', 'admin', '2022-07-11 00:00:00', '2022-07-11 00:00:00'),
(613, 'FUNGRP', 'REPORT', 'Reporting', NULL, 'vincent', NULL, '2022-07-12 05:34:31', '2022-07-12 05:34:31'),
(614, 'GENTYPE', 'Y', 'Yearly', NULL, 'vincent', NULL, '2022-07-12 05:50:42', '2022-07-12 05:50:42'),
(615, 'GENTYPE', 'M', 'Monthly', NULL, 'vincent', NULL, '2022-07-12 05:50:57', '2022-07-12 05:50:57'),
(616, 'GENTYPE', 'R', 'Range', NULL, 'vincent', NULL, '2022-07-12 05:51:10', '2022-07-12 05:51:10'),
(617, 'GENTYPE', 'L', 'Live to date', NULL, 'vincent', NULL, '2022-07-12 05:51:27', '2022-07-12 05:51:27'),
(618, 'USRTYP', 'PRO', 'Consultant', 'Consultant', 'cwq', NULL, '2022-07-13 08:10:16', '2022-07-13 08:10:16'),
(619, 'CASSTS', 'CNL', 'Cancelled', 'Cancelled', 'cwq', NULL, '2022-07-13 10:10:49', '2022-07-13 10:10:49'),
(620, 'ACTSTS', 'S06', 'Re-Review', 'Re-Review', 'cwq', NULL, '2022-07-13 10:15:35', '2022-07-13 10:15:35'),
(621, 'ACTSTS', 'S08', 'Re-Consult', 'Re-Consult', 'cwq', NULL, '2022-07-13 10:15:45', '2022-07-13 10:15:45'),
(622, 'ACTSTS', 'S09', 'Re-Verify', 'Re-Verify', 'cwq', NULL, '2022-07-13 10:15:52', '2022-07-13 10:15:52'),
(623, 'CAMTYP', 'E', 'Earning', 'Earning', 'admin', 'admin', '2022-10-03 00:00:00', '2022-10-03 00:00:00'),
(624, 'CAMTYP', 'G', 'Give Away', 'Give Away', 'admin', 'admin', '2022-10-03 00:00:00', '2022-10-03 00:00:00'),
(625, 'COUNTRY', 'MY', 'Malaysia', '', 'vincent', NULL, '2022-10-05 05:32:03', '2022-10-05 05:32:03'),
(626, 'COUNTRY', 'SG', 'Singapore', '', 'vincent', NULL, '2022-10-05 05:32:15', '2022-10-05 05:32:15'),
(627, 'TEETYPE', 'D', 'Discount', '', 'vincent', NULL, '2022-10-06 06:55:39', '2022-10-06 06:55:39'),
(628, 'TEETYPE', 'V', 'Voucher', '', 'vincent', NULL, '2022-10-06 06:56:02', '2022-10-06 06:56:02'),
(629, 'TEETYPE', 'N', 'Not Entitled', '', 'vincent', NULL, '2022-10-06 06:56:21', '2022-10-06 06:56:21'),
(630, 'OTPPAR', 'INTERVAL', '1', '', 'admin', 'admin', '2022-10-06 00:00:00', '2022-10-06 00:00:00'),
(631, 'OTPPAR', 'MAXL', '10', '', 'admin', 'admin', '2022-10-06 00:00:00', '2022-10-06 00:00:00'),
(632, 'OTPPAR', 'PERIOD', '5', '', 'admin', 'admin', '2022-10-06 00:00:00', '2022-10-06 00:00:00'),
(633, 'PHNPRE', '+60', 'Malaysia', 'Malaysia', 'admin', 'admin', '2022-10-11 00:00:00', '2022-10-11 00:00:00'),
(634, 'PHNPRE', '+65', 'Singapore', 'Singapore', 'admin', 'admin', '2022-10-11 00:00:00', '2022-10-11 00:00:00'),
(635, 'ITEMGRP', 'FOOD', 'Food', '', 'vincent', NULL, '2022-10-11 09:17:00', '2022-10-11 09:17:00'),
(639, 'DSCTYP', 'VAL', 'Value', '', 'vincent', NULL, '2022-10-13 05:34:48', '2022-10-13 05:34:48'),
(640, 'DSCTYP', 'RAT', 'Percentage', '', 'vincent', NULL, '2022-10-13 05:35:10', '2022-10-13 05:35:10'),
(641, 'ENTTYPE', 'P', 'Point', NULL, NULL, NULL, '2022-10-04 08:32:56', '2022-10-04 08:32:56'),
(644, 'VCHSTS', 'R', 'Used', 'Used', 'admin', 'admin', '2022-10-19 00:00:00', '2022-10-19 00:00:00'),
(645, 'VCHSTS', 'E', 'Expired', 'Expired', 'admin', 'admin', '2022-10-19 00:00:00', '2022-10-19 00:00:00'),
(646, 'VCHSTS', 'U', 'Available', 'Available', 'admin', 'admin', '2022-10-19 00:00:00', '2022-10-19 00:00:00'),
(647, 'AFTCDE', 'BL', 'Balance', '', 'janice', NULL, '2022-10-19 07:59:15', '2022-10-19 07:59:15'),
(648, 'AFTCDE', 'FE', 'Fee', '', 'janice', NULL, '2022-10-19 07:59:28', '2022-10-19 07:59:28'),
(650, 'DRCRCDE', 'D', 'Debit', '', 'janice', NULL, '2022-10-19 08:00:13', '2022-10-19 08:00:13'),
(651, 'DRCRCDE', 'C', 'Credit', '', 'janice', NULL, '2022-10-19 08:00:21', '2022-10-19 08:00:21'),
(656, 'ELGTYPE', 'S', 'Specific Item', 'Specific Item', 'admin', 'admin', '2022-10-25 00:00:00', '2022-10-25 00:00:00'),
(657, 'ELGTYPE', 'B', 'Bill Wide', 'Bill Wide', 'admin', 'admin', '2022-10-25 00:00:00', '2022-10-25 00:00:00'),
(660, 'ABC', 'ABC1', 'Test ABC', '', 'janice', NULL, '2022-10-25 09:47:55', '2022-10-25 09:47:55'),
(663, 'ABC', 'TEST', 'TEST', '', 'janice', NULL, '2022-10-25 09:51:54', '2022-10-25 09:51:54'),
(664, 'ABC', 'PPP', 'PP', '', 'janice', NULL, '2022-10-25 09:52:11', '2022-10-25 09:52:11'),
(665, 'ABC', 'SWL', 'SWL', '', 'janice', NULL, '2022-10-25 09:52:48', '2022-10-25 09:52:48'),
(666, 'ABC', 'ASDF', 'ASDF', '', 'janice', NULL, '2022-10-25 09:53:01', '2022-10-25 09:53:01'),
(667, 'ABC', '1234asd', '1234', '', 'janice', NULL, '2022-10-25 09:53:15', '2022-10-25 09:53:15'),
(668, 'ABC', 'BNM', 'BNM', '', 'janice', NULL, '2022-10-25 09:53:30', '2022-10-25 09:53:30'),
(669, 'ABC', 'YYY', 'YYY', '', 'janice', NULL, '2022-10-25 09:54:01', '2022-10-25 09:54:01'),
(670, 'ABC', 'ZZZ', 'ZZZZ', '', 'janice', NULL, '2022-10-25 09:54:18', '2022-10-25 09:54:18'),
(671, 'PRITYPE', 'D', 'Display', '', 'janice', NULL, '2022-10-26 04:12:33', '2022-10-26 04:12:33'),
(673, 'RETYPE', 'E', 'Earning', 'Earning', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(674, 'RETYPE', 'D', 'Deals', 'Deals', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(675, 'RETYPE', 'B', 'Birthday', 'Birthday', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(676, 'RETYPE', 'M', 'Exclusive Merchandize', 'Exclusive Merchandize', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(677, 'ABC', 'WQTEST', 'WQTEST', 'WQTEST', 'cwq', NULL, '2022-10-31 03:24:51', '2022-10-31 03:24:51'),
(678, 'ABC', 'AAAXXX', 'AAXX', '', 'janice', NULL, '2022-11-02 16:42:54', '2022-11-02 16:42:54'),
(680, 'VCHIST', 'I', 'Issued', 'Issued', 'cwq', NULL, '2022-11-08 06:45:26', '2022-11-08 06:45:26'),
(681, 'VCHIST', 'V', 'Voided', 'Voided', 'cwq', NULL, '2022-11-08 06:45:35', '2022-11-08 06:45:35'),
(682, 'VCHIST', 'P', 'Pending', 'Pending', 'cwq', NULL, '2022-11-08 06:45:41', '2022-11-08 06:45:41'),
(683, 'VCHIST', 'R', 'Reissued', 'Reissued', 'cwq', NULL, '2022-11-08 06:45:49', '2022-11-08 06:45:49'),
(684, 'VCHIST', 'E', 'Expired', 'Expired', 'cwq', NULL, '2022-11-08 06:45:57', '2022-11-08 06:45:57'),
(685, 'AAA', 'WQTEST', 'Test', '测试', 'cwq', 'cwq', '2022-11-11 08:11:40', '2022-11-11 08:11:55'),
(686, 'UNIT', 'U', 'Unit', '份', 'cwq', 'chiawq', '2022-11-11 08:19:34', '2022-12-30 04:57:06'),
(687, 'UNIT', 'K', 'KG', '公斤', 'cwq', NULL, '2022-11-11 08:19:43', '2022-11-11 08:19:43'),
(688, 'UNIT', 'G', 'Gram', '公克', 'cwq', 'cwq', '2022-11-11 08:19:48', '2022-11-11 08:20:04'),
(689, 'DSCTYPE', 'RAT', 'Percentage', NULL, NULL, NULL, '2022-11-12 09:33:18', '2022-11-12 09:33:18'),
(690, 'DSCTYPE', 'VAL', 'Value', NULL, NULL, NULL, '2022-11-12 09:33:18', '2022-11-12 09:33:18'),
(691, 'OTPTYPE', 'EML', 'Email', NULL, NULL, NULL, '2022-11-12 09:36:00', '2022-11-12 09:36:00'),
(692, 'OTPTYPE', 'SMS', 'SMS', NULL, NULL, NULL, '2022-11-12 09:36:00', '2022-11-12 09:36:00'),
(693, 'OTPTYPE', 'WAP', 'Whatsapp', NULL, NULL, NULL, '2022-11-12 09:36:00', '2022-11-12 09:36:00'),
(694, 'TIEIND', 'U', 'Upgrade', '升级', 'cwq', 'cwq', '2022-11-14 04:41:47', '2022-11-14 04:42:23'),
(695, 'TIEIND', 'N', 'New', '新会员', 'cwq', NULL, '2022-11-14 04:42:00', '2022-11-14 04:42:00'),
(696, 'TIEIND', 'D', 'Downgrade', '降级', 'cwq', NULL, '2022-11-14 04:42:13', '2022-11-14 04:42:13'),
(697, 'RECTYP', 'N', 'No', '', 'janice', NULL, '2022-11-15 07:00:13', '2022-11-15 07:00:13'),
(698, 'RECTYP', 'C', 'Yes', '', 'janice', NULL, '2022-11-15 07:02:45', '2022-11-15 07:02:45'),
(699, 'VOUSTS', 'R', 'Redeemed', 'Redeemed', 'admin', 'admin', '2022-11-17 00:00:00', '2022-11-17 00:00:00'),
(700, 'VOUSTS', 'V', 'Voided', 'Voided', 'admin', 'admin', '2022-11-17 00:00:00', '2022-11-17 00:00:00'),
(701, 'VOUSTS', 'P', 'Pending', 'Pending', 'admin', 'admin', '2022-11-17 00:00:00', '2022-11-17 00:00:00'),
(702, 'VOUSTS', 'I', 'Issued', 'Issued', 'admin', 'admin', '2022-11-17 00:00:00', '2022-11-17 00:00:00'),
(703, 'ITEMGRP', 'BEVERAGES', 'Beverages', '', 'admin', NULL, '2022-12-01 07:11:50', '2022-12-01 07:11:50'),
(704, 'ITEMGRP', 'DESSERTS', 'Desserts', '', 'admin', NULL, '2022-12-01 07:12:01', '2022-12-01 07:12:01'),
(705, 'ITEMGRP', 'FRUIT', 'Fruit Platter', '', 'admin', NULL, '2022-12-01 07:12:28', '2022-12-01 07:12:28'),
(707, 'ITEMTYP', 'Appetizer', 'Appetizer', '⼩⾷/前菜', 'admin', 'admin', '2022-12-01 07:16:40', '2022-12-07 06:57:53'),
(708, 'ITEMTYP', 'Soup', 'Soup / Shark\'s Fin', '鱼翅/汤', 'admin', 'admin', '2022-12-01 07:17:02', '2022-12-07 06:58:06'),
(709, 'ITEMTYP', 'Rice', 'Rice / Noodles', '饭 /⾯', 'admin', 'admin', '2022-12-01 07:17:30', '2022-12-07 06:58:16'),
(711, 'ITEMTYP', 'LIVESEA', 'Live Seafood - Prawn & Crab', '活海鲜 - 虾蟹', 'admin', 'admin', '2022-12-01 07:18:23', '2022-12-28 07:56:00'),
(712, 'ITEMTYP', 'Meat', 'Meat ', '⾁类', 'admin', 'admin', '2022-12-01 07:18:58', '2022-12-07 06:57:32'),
(713, 'ITEMTYP', 'Wine', 'Wine / Whiskey', '红酒/白酒/威士忌酒', 'admin', 'admin', '2022-12-01 07:24:39', '2022-12-07 07:07:03'),
(714, 'ITEMTYP', 'Tea', 'Chinese Tea', '中国茶', 'admin', 'admin', '2022-12-01 07:24:50', '2022-12-07 07:04:18'),
(715, 'ITEMTYP', 'Cocktails', 'Cocktails', '特调饮料', 'admin', 'admin', '2022-12-01 07:25:04', '2022-12-07 07:03:25'),
(716, 'ITEMTYP', 'Juice', 'Fresh Fruit Juices', '鲜果汁', 'admin', 'admin', '2022-12-01 07:25:45', '2022-12-07 07:04:06'),
(717, 'ITEMTYP', 'Vegetables', 'Vegetables / Egg / Bean Curd', '⾖ 腐/菜 类', 'admin', 'admin', '2022-12-01 07:26:48', '2022-12-07 06:58:57'),
(718, 'ITEMTYP', 'OTHERS', 'Other Drinks', '其它饮料', 'admin', 'admin', '2022-12-01 07:27:01', '2022-12-07 07:04:38'),
(719, 'ITEMTYP', 'SpecSea', 'Special Seafood', '特⾊海鲜', 'admin', 'admin', '2022-12-01 08:34:17', '2022-12-07 07:00:57'),
(720, 'ITEMTYP', 'Premium', 'Premium Seafood', '鲍鱼海味', 'admin', 'admin', '2022-12-01 08:47:21', '2022-12-07 07:01:28'),
(721, 'ITEMTYP', 'Desserts', 'Desserts', '甜品', 'admin', 'admin', '2022-12-01 09:06:00', '2022-12-07 07:02:02'),
(722, 'ITEMTYP', 'Fruits', 'Fruits', '⽔果拼盘', 'admin', 'admin', '2022-12-01 09:13:19', '2022-12-07 07:02:26'),
(723, 'FUNGRP', 'MEM', 'Member', '', 'admin', NULL, '2022-12-27 04:25:52', '2022-12-27 04:25:52'),
(724, 'APRV', 'PEN', 'Pending', 'Pending', 'admin1', NULL, '2022-12-27 04:42:56', '2022-12-27 04:42:56'),
(725, 'APRV', 'APV', 'Approved', 'Approved', 'admin1', NULL, '2022-12-27 04:43:05', '2022-12-27 04:43:05'),
(726, 'APRV', 'REJ', 'Reject', 'Reject', 'admin1', NULL, '2022-12-27 04:43:14', '2022-12-27 04:43:14'),
(727, 'APRV', 'CNL', 'Cancel', 'Cancel', 'admin1', NULL, '2022-12-27 04:43:24', '2022-12-27 04:43:24'),
(728, 'ITEMTYP', 'LIVEFISH', 'Live Seafood - Fish', '活海鲜 - 鱼类', 'admin', 'admin', '2022-12-28 07:57:01', '2022-12-28 09:48:25'),
(729, 'ITEMTYP', 'LIVECLAM', 'Live Seafood - Clam', '活海鲜 - 贝壳类', 'admin', NULL, '2022-12-28 07:57:59', '2022-12-28 07:57:59'),
(730, 'ITEMTYP', 'LIVEZCOOK', 'Cooking Method', '海鲜烹调法', 'admin', 'admin', '2022-12-28 07:58:54', '2022-12-28 10:05:32'),
(731, 'DELRSN', 'TCH', 'Technical Issue', '技术问题', NULL, 'aqilah', '2022-12-30 16:11:01', '2023-01-03 07:39:51'),
(732, 'ODRSTS', 'C', 'Completed', 'Completed', 'chiawq', NULL, '2022-12-30 10:01:49', '2022-12-30 10:01:49'),
(733, 'ODRSTS', 'V', 'Voided', 'Voided', 'chiawq', NULL, '2022-12-30 10:02:09', '2022-12-30 10:02:09'),
(734, 'PRITYPE', 'V', 'Gift Voucher', 'Gift Voucher', 'cwq', 'cwq', '2023-01-04 07:27:11', '2023-01-04 07:27:23'),
(735, 'RPTTYPE', 'ERN', 'Earning', 'Earning', 'cwq', NULL, '2023-01-09 08:54:41', '2023-01-09 08:54:41'),
(736, 'RPTTYPE', 'RDP', 'Redemption', 'Redemption', 'cwq', NULL, '2023-01-09 08:54:51', '2023-01-09 08:54:51'),
(737, 'RPTTYPE', 'MBR', 'Member', 'Member', 'cwq', NULL, '2023-01-09 08:54:56', '2023-01-09 08:54:56'),
(738, 'BCKSTS', 'REM', 'Removed', 'Removed', 'cwq', NULL, '2023-01-09 08:55:33', '2023-01-09 08:55:33'),
(739, 'MAXFS', 'MAXFS', '5', '5', 'admin', 'admin', '2023-01-19 09:10:20', '2023-01-19 09:13:13'),
(742, '123456', 'fgfg', 'werwer', '', 'admin', NULL, '2023-03-27 05:04:13', '2023-03-27 05:04:13'),
(744, '123456', 'test1234', 'testtesttest', 'testest', 'admin', NULL, '2023-03-27 08:04:57', '2023-03-27 08:04:57'),
(745, 'test', 'test1', 'testest', '', 'admin', NULL, '2023-03-27 08:24:59', '2023-03-27 08:24:59'),
(747, '123456', 'yy', 'guyuy', '', 'admin', NULL, '2023-03-29 05:05:55', '2023-03-29 05:05:55'),
(748, 'TAGTYPE', 'AD', 'Adhoc', 'Adhoc', 'admin', 'admin', '2023-05-11 00:00:00', '2023-05-11 00:00:00'),
(749, 'TAGTYPE', 'SC', 'Schedule', 'Schedule', 'admin', 'admin', '2023-05-11 00:00:00', '2023-05-11 00:00:00'),
(750, 'LANG', 'ENG', 'English', '', 'cwq', NULL, '2023-08-03 07:53:53', '2023-08-03 07:53:53'),
(751, 'PLANTYPE', 'M', 'Monthly', '', 'leeck', 'leeck', '2023-08-07 02:50:55', '2023-08-07 02:51:07'),
(752, 'PLANTYPE', 'Y', 'Yearly', '', 'leeck', NULL, '2023-08-07 02:51:02', '2023-08-07 02:51:02'),
(753, 'PLNTYPE', 'M', 'Monthly', '', 'leeck', NULL, '2023-08-07 02:51:43', '2023-08-07 02:51:43'),
(754, 'PLNTYPE', 'Y', 'Yearly', '', 'leeck', NULL, '2023-08-07 02:51:50', '2023-08-07 02:51:50'),
(755, 'CONTYPE', 'ANN', 'Announcement', '', 'leeck', NULL, '2023-08-07 04:10:23', '2023-08-07 04:10:23'),
(756, 'CONTYPE', 'BNR', 'Banner', '', 'leeck', NULL, '2023-08-07 04:10:33', '2023-08-07 04:10:33'),
(757, 'CONTYPE', 'EVT', 'Event', '', 'leeck', NULL, '2023-08-07 04:10:44', '2023-08-07 04:10:44'),
(758, 'FUNACT', 'DOWNLOAD', 'Download', '', 'leeck', NULL, '2023-08-11 11:09:28', '2023-08-11 11:09:28'),
(761, 'NOTCHNL', 'PSH', 'Push Notification', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(762, 'NOTLANG', '1', 'English', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(763, 'NOTLANG', '2', 'Bahasa Malaysia', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(764, 'NOTLANG', '3', 'Chinese', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(765, 'NOTCATG', 'MKT', 'Marketing', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(766, 'NOTCATG', 'PMT', 'Payment', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(767, 'NOTCATG', 'TLM', 'Telematic', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(768, 'FREQ', 'M', 'Month', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(769, 'FREQ', 'Y', 'Year', '', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(770, 'TRCTYPE', 'EML', 'Email', '', 'leeck', NULL, '2023-09-18 06:40:55', '2023-09-18 06:40:55'),
(772, 'TRCTYPE', 'PSH', 'Push Notification', '', 'leeck', NULL, '2023-09-18 06:41:19', '2023-09-18 06:41:19'),
(773, 'NOTCHNL', 'EMLE', 'HTML Email', '', 'leeck', 'admin', '2023-09-18 09:14:25', '2023-10-25 08:55:37'),
(774, 'NOTCATG', 'SYS', 'System', '', 'test', 'test', '2023-09-18 09:47:22', '2023-09-18 09:47:50'),
(775, 'SCHSTS', 'C', 'Sent', '', 'leeck', NULL, '2023-09-21 09:43:20', '2023-09-21 09:43:20'),
(776, 'SCHSTS', 'E', 'Error', 'Error', 'leeck', NULL, '2023-09-21 09:43:31', '2023-09-21 09:43:31'),
(777, 'SCHSTS', 'S', 'Scheduled', 'Scheduled', 'leeck', NULL, '2023-09-21 09:43:40', '2023-09-21 09:43:40'),
(778, 'MDAGRP', 'CUS', 'Customer', '', 'leeck', NULL, '2023-09-26 04:48:48', '2023-09-26 04:48:48'),
(779, 'MDAGRP', 'POL', 'Policy', '', 'leeck', NULL, '2023-09-26 04:48:56', '2023-09-26 04:48:56'),
(780, 'MDAGRP', 'TLM', 'Telematic', '', 'leeck', NULL, '2023-09-26 04:49:07', '2023-09-26 04:49:07'),
(781, 'MDASRC', 'LIMAU', 'Limau', '', 'leeck', NULL, '2023-09-26 04:49:39', '2023-09-26 04:49:39'),
(783, 'OPRD', 'GT', '>', '', 'leeck', NULL, '2023-10-10 04:51:44', '2023-10-10 04:51:44'),
(784, 'OPRD', 'GTE', '>=', '', 'leeck', NULL, '2023-10-10 04:51:57', '2023-10-10 04:51:57'),
(785, 'OPRD', 'LT', '<', '', 'leeck', NULL, '2023-10-10 04:52:07', '2023-10-10 04:52:07'),
(786, 'OPRD', 'LTE', '<=', '', 'leeck', NULL, '2023-10-10 04:52:14', '2023-10-10 04:52:14'),
(787, 'OPRD', 'EQ', '=', '', 'leeck', NULL, '2023-10-10 04:52:24', '2023-10-10 04:52:24'),
(788, 'BDYTYPE', 'SDN', 'Sedan', '', 'quintonpyx', NULL, '2023-11-07 10:05:54', '2023-11-07 10:05:54'),
(789, 'BDYCLR', 'BLU', 'Blue', '', 'quintonpyx', NULL, '2023-11-07 10:06:03', '2023-11-07 10:06:03'),
(790, 'BDYCLR', 'WHT', 'White', '', 'quintonpyx', NULL, '2023-11-08 07:50:46', '2023-11-08 07:50:46'),
(791, 'BDYCLR', 'RED', 'Red', '', 'quintonpyx', NULL, '2023-11-08 07:50:52', '2023-11-08 07:50:52'),
(792, 'BDYCLR', 'DFT', 'Default', '', 'quintonpyx', NULL, '2023-11-08 07:50:57', '2023-11-08 07:50:57'),
(793, 'BDYTYPE', 'MPV', 'Multipurpose Vehicle', '', 'quintonpyx', NULL, '2023-11-08 07:51:13', '2023-11-08 07:51:13'),
(794, 'AUD', 'MEM', 'Member', '', 'cwq', NULL, '2023-11-08 08:47:37', '2023-11-08 08:47:37'),
(795, 'AUD', 'ADM', 'Admin', '', 'cwq', NULL, '2023-11-08 08:48:14', '2023-11-08 08:48:14'),
(796, 'AUD', 'ALL', 'All', '', 'cwq', NULL, '2023-11-08 08:48:20', '2023-11-08 08:48:20'),
(798, 'BDYCLR', 'GRE', 'Grey', '', 'admin', 'admin', '2023-11-09 07:24:29', '2023-11-09 07:29:08'),
(799, 'BDYCLR', 'SVR', 'Silver', '', 'admin', NULL, '2023-11-09 07:24:39', '2023-11-09 07:24:39'),
(800, 'BDYCLR', 'BRO', 'Brown', '', 'admin', NULL, '2023-11-09 07:24:51', '2023-11-09 07:24:51'),
(801, 'BDYCLR', 'GLD', 'Gold', '', 'admin', NULL, '2023-11-09 07:24:58', '2023-11-09 07:24:58'),
(802, 'BDYCLR', 'GRN', 'Green', '', 'admin', NULL, '2023-11-09 07:25:07', '2023-11-09 07:25:07'),
(803, 'BDYCLR', 'TAN', 'Tan', '', 'admin', NULL, '2023-11-09 07:25:22', '2023-11-09 07:25:22'),
(804, 'BDYCLR', 'ORG', 'Orange', '', 'admin', NULL, '2023-11-09 07:25:31', '2023-11-09 07:25:31'),
(805, 'BDYCLR', 'PRP', 'Purple', '', 'admin', NULL, '2023-11-09 07:25:44', '2023-11-09 07:25:44'),
(806, 'BDYCLR', 'BLK', 'Black', '', 'admin', NULL, '2023-11-09 07:41:13', '2023-11-09 07:41:13'),
(807, 'IDTYPE', 'BUS', 'Business Registration Number', '', 'admin', NULL, '2023-11-14 09:30:15', '2023-11-14 09:30:15'),
(808, 'MDAGRP', 'WSP', 'Workshop', '', 'admin', NULL, '2023-11-14 09:32:37', '2023-11-14 09:32:37');

-- --------------------------------------------------------

--
-- Table structure for table `prgentyp`
--

CREATE TABLE `prgentyp` (
  `id` int(11) NOT NULL,
  `prgtycde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prgtydsc` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prgtylds` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prgtylen` int(11) DEFAULT NULL,
  `prgtyman` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prgtycat` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prgentyp`
--

INSERT INTO `prgentyp` (`id`, `prgtycde`, `prgtydsc`, `prgtylds`, `prgtylen`, `prgtyman`, `prgtycat`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(136, 'NOTCHNL', 'Notification Channel', '', 5, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(137, 'YESORNO', 'Open Business', '', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(138, 'USRTYP', 'User Type', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(139, 'USRSTS', 'User Status', '', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(140, 'UPLSTS', 'Upload Status', '', 2, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(141, 'UPLRSTS', 'Upload Status Code', '', 2, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(142, 'JOBCDE', 'Job Code', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(143, 'JOBSTS', 'Job Status', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(144, 'ANNTYP', 'Announcement Type', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(145, 'PRGENCDE', 'General Code', '', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(146, 'STATE', 'State', '', 50, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(147, 'CNTRY', 'Country', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(148, 'SALTN', 'Salutation', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(149, 'JOBDGN', 'Job Designation', '', 2, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(150, 'IDTYPE', 'ID Type', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(151, 'BLKSTS', 'Blacklist Status', '', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(152, 'WLISTCAT', 'Watch List Category', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(153, 'WLISTTYPE', 'Watch List Type', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(154, 'CUSTTYPE', 'Customer Type', '', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(155, 'APPSTS', 'Application Status', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(156, 'APLDOC', 'Application Document', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(157, 'DOCTYP', 'Document Type', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(158, 'CURRCY', 'Currency', '', 4, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(159, 'SYSTYPE', 'System Type', '', 5, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(160, 'PNTTYP', 'Notification Type', '', 5, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(161, 'NOTTYPE', 'Noti Delivery Type', '', 5, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(162, 'DEVSTS', 'Delivery Status', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(163, 'NOTDTP', 'Delivery Type', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(164, 'USRROLE', 'User Role', '', 3, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(165, 'DATECODE', 'Date Code', '', 10, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(166, 'NUMBER', 'Number', 'Number', 10, 'M', 'T', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(167, 'GTMAND', 'Mandatory', 'Mandatory', 1, 'M', 'T', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(168, 'GTCAT', 'Category', 'Category', 1, 'M', 'T', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(169, 'GENDER', 'Gender', NULL, 1, 'M', 'T', 'aqilah', NULL, '2021-12-15 09:21:24', '2021-12-15 09:21:24'),
(170, 'NOTSTAT', 'Notification Status', NULL, 1, 'M', 'T', 'aqilah', NULL, '2021-12-15 09:42:28', '2021-12-15 09:42:28'),
(171, 'FUNGRP', 'Function Group', 'Function Group', 10, 'M', 'T', 'admin', 'admin', '2021-12-15 00:00:00', '2021-12-15 00:00:00'),
(172, 'LENGTH', 'Number 1 -10', NULL, 10, 'M', 'T', 'vincent', NULL, '2021-12-15 10:41:06', '2021-12-15 10:41:06'),
(174, 'FUNACT', 'Function Action', NULL, 10, 'M', 'T', 'vincent', NULL, '2021-12-15 10:47:10', '2021-12-15 10:47:10'),
(175, 'MBRSTS', 'Member Status', 'Member Status', 10, 'M', 'T', 'admin', NULL, '2021-12-16 03:45:51', '2021-12-16 03:45:51'),
(176, 'BCKMODE', 'Backup Mode', 'Backup Mode', 10, 'M', 'T', 'cwq', NULL, '2021-12-30 05:53:27', '2021-12-30 05:53:27'),
(177, 'BCKSTS', 'Backup Status', 'Backup Status', 10, 'M', 'T', 'cwq', NULL, '2021-12-30 05:53:43', '2021-12-30 05:53:43'),
(178, 'MULTI', 'Multiplier', 'Multiplier', 10, 'M', 'T', 'cwq', NULL, '2022-01-28 04:44:04', '2022-01-28 04:44:04'),
(179, 'SLA', 'SLA Code', '', 10, 'M', 'T', 'admin', 'admin', '2022-06-13 00:00:00', '2022-06-13 00:00:00'),
(180, 'PRDGRP', 'Product Group', 'Product Group', 10, 'M', 'B', 'admin', 'admin', '2022-06-13 00:00:00', '2022-06-13 00:00:00'),
(181, 'WRKIND', 'Workgroup User / Group Indicator', 'Workgroup User / Group Indicator', 10, 'M', 'T', 'admin', 'cwq', '2022-06-13 00:00:00', '2022-06-20 07:20:31'),
(182, 'PRODTYPE', 'Product Type', NULL, 10, 'M', 'T', 'admin', NULL, '2022-06-13 16:52:31', '2022-06-13 16:52:31'),
(183, 'CURRCD', 'Product Currency', NULL, 10, 'O', 'T', 'admin', NULL, '2022-06-13 16:53:42', '2022-06-13 16:53:42'),
(184, 'ASGMTD', 'Assignment Method', 'Assignment Method', 10, 'M', 'B', NULL, 'cwq', '2022-06-15 06:19:18', '2023-11-06 02:56:51'),
(185, 'ACTCDE', 'Action Code', 'Action Code', 10, NULL, NULL, NULL, 'janice', '2022-06-17 05:01:48', '2022-10-25 07:04:48'),
(186, 'ACTIND', 'Activity Indicator', 'Activity Indicator', 10, NULL, NULL, NULL, NULL, '2022-06-17 05:01:48', '2022-06-17 05:01:48'),
(187, 'ACTSTS', 'Activity Status', 'Activity Status', 10, 'M', 'B', NULL, 'admin', '2022-06-17 05:01:48', '2023-11-10 03:41:15'),
(188, 'CASSTS', 'Case Status', 'Case Status', 10, NULL, NULL, NULL, NULL, '2022-06-17 05:01:48', '2022-06-17 05:01:48'),
(189, 'CONMTD', 'Contact Method', 'Contact Method', 10, NULL, NULL, NULL, NULL, '2022-06-17 12:41:53', '2022-06-17 12:41:53'),
(190, 'RPTSTS', 'Report Generation Status', 'Report Generation Status', 10, 'M', 'T', 'admin', 'admin', '2022-07-11 00:00:00', '2022-07-11 00:00:00'),
(191, 'RPTTYPE', 'Report Type', 'Report Type', 10, 'M', 'T', 'admin', 'admin', '2022-07-11 00:00:00', '2022-07-11 00:00:00'),
(192, 'GENTYPE', 'Generate Type', NULL, 1, 'M', 'T', 'vincent', NULL, '2022-07-12 05:50:13', '2022-07-12 05:50:13'),
(193, 'CAMTYP', 'Campaign Type', 'Campaign Type', 10, 'M', 'B', 'admin', 'admin', '2022-10-03 00:00:00', '2022-10-03 00:00:00'),
(194, 'EFTDATM', 'EFTDATM', 'U - Unlimited, M - Month, D - Day, Y - Year', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(195, 'CRDTYPE', 'CRDTYPE', 'L - Loyalty', 1, 'M', 'T', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
(196, 'COUNTRY', 'Country', '', 2, 'M', 'T', 'vincent', NULL, '2022-10-05 05:31:32', '2022-10-05 05:31:32'),
(197, 'TEETYPE', 'Tier Entitlement Type', '', 10, 'M', 'T', 'vincent', NULL, '2022-10-06 06:54:44', '2022-10-06 06:54:44'),
(198, 'OTPPAR', 'OTP Parameter', 'OTP Parameter', 10, 'M', 'T', 'admin', 'admin', '2022-10-06 00:00:00', '2022-10-06 00:00:00'),
(199, 'PHNPRE', 'Phone Prefix', 'Phone Prefix', 10, 'M', 'B', 'admin', 'admin', '2022-10-11 00:00:00', '2022-10-11 00:00:00'),
(200, 'ITEMGRP', 'Item Group', '', 10, 'M', 'T', 'vincent', NULL, '2022-10-11 09:15:59', '2022-10-11 09:15:59'),
(201, 'ITEMTYP', 'Item Type', '', 10, 'M', 'T', 'vincent', NULL, '2022-10-11 09:17:29', '2022-10-11 09:17:29'),
(202, 'RECTYP', 'Chef Recommended', '', 10, 'M', 'T', 'vincent', 'janice', '2022-10-11 09:20:31', '2022-11-15 07:02:08'),
(203, 'DSCTYP', 'Voucher Type', '', 3, 'M', 'T', 'vincent', NULL, '2022-10-13 05:34:10', '2022-10-13 05:34:10'),
(204, 'ENTTYPE', 'Entitlement Type', 'Entitlement Type', 10, 'M', 'B', 'quintonpyx', NULL, '2022-10-04 06:29:48', '2022-10-04 06:29:48'),
(208, 'VCHSTS', 'Voucher Status', 'Voucher Status', 10, 'M', 'T', 'admin', 'admin', '2022-10-19 00:00:00', '2022-10-19 00:00:00'),
(209, 'AFTCDE', 'Affect Code', '', 6, 'O', 'B', 'janice', 'admin', '2022-10-19 07:58:06', '2022-11-07 08:53:21'),
(210, 'DRCRCDE', 'Debit/Credit Code', '', 1, 'M', 'B', 'janice', NULL, '2022-10-19 07:58:40', '2022-10-19 07:58:40'),
(212, 'ELGTYPE', 'Eligible Type', 'Eligible Type', 10, 'M', 'T', 'admin', 'admin', '2022-10-25 00:00:00', '2022-10-25 00:00:00'),
(215, 'PRITYPE', 'Privilege Type', '', 1, 'M', 'B', 'janice', NULL, '2022-10-26 04:12:09', '2022-10-26 04:12:09'),
(216, 'RETYPE', 'Rewards Type', 'Rewards Type', 10, 'M', 'B', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(229, 'VCHIST', 'Voucher Issuing Status', 'Voucher Issuing Status', 10, 'M', 'T', 'cwq', NULL, '2022-11-08 06:44:45', '2022-11-08 06:44:45'),
(233, 'UNIT', 'Measurement Unit', '', 10, 'M', 'B', 'cwq', NULL, '2022-11-11 08:19:14', '2022-11-11 08:19:14'),
(234, 'DSCTYPE', 'Discount Type', NULL, NULL, NULL, NULL, NULL, NULL, '2022-11-12 09:14:05', '2022-11-12 09:14:05'),
(235, 'OTPTYPE', 'OTP Type', NULL, NULL, NULL, NULL, NULL, NULL, '2022-11-12 09:35:32', '2022-11-12 09:35:32'),
(236, 'TIEIND', 'Tier Adjustment Indicator', '', 10, 'M', 'B', 'cwq', NULL, '2022-11-14 04:41:22', '2022-11-14 04:41:22'),
(237, 'VOUSTS', 'Voucher Status', 'Voucher Status', 10, 'M', 'B', 'admin', 'admin', '2022-11-17 00:00:00', '2022-11-17 00:00:00'),
(238, 'APRV', 'Purge Status', 'Purge Status', 3, 'O', 'B', 'admin1', NULL, '2022-12-27 04:39:03', '2022-12-27 04:39:03'),
(239, 'DELRSN', 'Delete Reason Code', 'Delete Reason Code', 10, 'M', 'B', NULL, NULL, '2022-12-02 16:10:39', '2022-12-02 16:10:39'),
(240, 'ODRSTS', 'Order Status', 'Order Status', 10, 'M', 'B', 'chiawq', NULL, '2022-12-30 10:01:23', '2022-12-30 10:01:23'),
(241, 'MAXFS', 'Maximum FIle Size', '文件大小上限', 10, 'M', 'T', 'admin', 'admin', '2023-01-19 09:09:23', '2023-01-19 09:13:42'),
(250, 'TAGTYPE', 'Tagging Type', 'Tagging Type', 10, 'M', 'B', 'admin', 'admin', '2023-05-11 00:00:00', '2023-05-11 00:00:00'),
(251, 'LANG', 'Language', '', 10, 'M', 'T', 'cwq', 'cwq', '2023-08-03 07:44:55', '2023-08-03 07:53:31'),
(252, 'PLNTYPE', 'Pricing Plan Type', '', 10, 'M', 'B', 'leeck', NULL, '2023-08-07 02:48:16', '2023-08-07 02:48:16'),
(253, 'PLANTYPE', 'Plan Type', '', 10, 'M', 'T', 'leeck', NULL, '2023-08-07 02:48:55', '2023-08-07 02:48:55'),
(254, 'CONTYPE', 'Content Type', '', 10, 'M', 'T', 'leeck', NULL, '2023-08-07 04:10:00', '2023-08-07 04:10:00'),
(256, 'NOTLANG', 'Notification Language', '', 10, 'M', 'B', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(257, 'NOTCATG', 'Notification Category', '', 10, 'M', 'B', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(261, 'FREQ', 'Frequency Code', '', 10, 'M', 'B', 'admin', 'admin', '2023-08-18 00:00:00', '2023-08-18 00:00:00'),
(262, 'TRCTYPE', 'Test Receiver Type', 'Test Receiver Type', 10, 'M', 'T', 'leeck', NULL, '2023-09-18 06:40:34', '2023-09-18 06:40:34'),
(263, 'SCHSTS', 'Scheduled Status', '', 10, 'M', 'T', 'leeck', NULL, '2023-09-21 09:43:02', '2023-09-21 09:43:02'),
(264, 'MDAGRP', 'Metadata Group', '', 10, 'M', 'T', 'leeck', NULL, '2023-09-26 04:48:31', '2023-09-26 04:48:31'),
(265, 'MDASRC', 'Metadata Source	', '', 10, 'M', 'T', 'leeck', NULL, '2023-09-26 04:49:25', '2023-09-26 04:49:25'),
(266, 'OPRD', 'Operator', 'Operator', 10, 'M', 'T', 'leeck', 'admin', '2023-10-10 04:51:22', '2023-11-14 09:41:36'),
(267, 'BDYTYPE', 'Body Type', '', 10, 'M', 'T', 'quintonpyx', NULL, '2023-11-07 10:05:21', '2023-11-07 10:05:21'),
(268, 'BDYCLR', 'Body Color', '', 10, 'M', 'T', 'quintonpyx', NULL, '2023-11-07 10:05:37', '2023-11-07 10:05:37'),
(269, 'AUD', 'Audience', '', 10, 'M', 'T', 'cwq', NULL, '2023-11-08 08:47:26', '2023-11-08 08:47:26');

-- --------------------------------------------------------

--
-- Table structure for table `prnotdev`
--

CREATE TABLE `prnotdev` (
  `id` int(11) NOT NULL,
  `prnotref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotprf` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prnottyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotmsg` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotchn` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotist` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'PEN',
  `prnotdat` datetime DEFAULT '2023-09-21 08:00:50',
  `prnotdvd` datetime DEFAULT NULL,
  `prnotcmd` datetime DEFAULT NULL,
  `prnotaud` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotrcv` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotrcc` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotcif` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotdevh`
--

CREATE TABLE `prnotdevh` (
  `id` int(11) NOT NULL,
  `prnotref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnottyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotmsg` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotchn` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotist` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'PEN',
  `prnotdat` datetime DEFAULT '2023-09-21 08:00:50',
  `prnotdvd` datetime DEFAULT NULL,
  `prnotcmd` datetime DEFAULT NULL,
  `prnotaud` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotrcv` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotrcc` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotcif` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotdvh`
--

CREATE TABLE `prnotdvh` (
  `id` int(11) NOT NULL,
  `prnotprf` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnottyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnottmp` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotchn` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotist` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'PEN',
  `prnotdat` datetime DEFAULT '2023-11-10 12:17:32',
  `prnotdvd` datetime DEFAULT NULL,
  `prnotcmd` datetime DEFAULT NULL,
  `psnotext` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotscn` int(11) DEFAULT '0',
  `psnotfcn` int(11) DEFAULT '0',
  `psnotpic` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotsrf` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotfhs`
--

CREATE TABLE `prnotfhs` (
  `id` int(11) NOT NULL,
  `prnotref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotfmg` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotiat`
--

CREATE TABLE `prnotiat` (
  `id` int(11) NOT NULL,
  `prnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotsnm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotonm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotast` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotihs`
--

CREATE TABLE `prnotihs` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnothdr` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotbdy` text COLLATE utf8mb4_unicode_ci,
  `psnotpsr` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotdat` datetime DEFAULT '2023-02-07 03:38:40',
  `psnotred` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnottyp` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotdvt` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotsch` datetime DEFAULT NULL,
  `psnotkey` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotimg`
--

CREATE TABLE `prnotimg` (
  `id` int(11) NOT NULL,
  `prnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotlng` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotttl` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotmsg` mediumtext COLLATE utf8mb4_unicode_ci,
  `prnotchn` varchar(4) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotist` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prnotimg`
--

INSERT INTO `prnotimg` (`id`, `prnotcde`, `prnotlng`, `prnotttl`, `prnotmsg`, `prnotchn`, `prnotist`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'ADMRSTPWD', 'EN', 'Reset Password', 'Hi {0}, <br>\r\n<br>\r\nYour new password is {0} <br>\r\nPlease login now and change your password. <br>\r\n<br>\r\nThank You', 'EML', 'Y', NULL, NULL, '2023-04-04 10:39:54', '2023-04-04 10:39:54');

-- --------------------------------------------------------

--
-- Table structure for table `prnotipf`
--

CREATE TABLE `prnotipf` (
  `id` int(11) NOT NULL,
  `prnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotcat` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotlds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prnotist` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prnotipf`
--

INSERT INTO `prnotipf` (`id`, `prnotcde`, `prnotcat`, `prnotdsc`, `prnotlds`, `prnotist`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'ADMRSTPWD', NULL, 'Admin Reset Password', 'Admin Reset Password', 'Y', NULL, NULL, '2023-04-04 10:38:53', '2023-04-04 10:38:53');

-- --------------------------------------------------------

--
-- Table structure for table `prnotmda`
--

CREATE TABLE `prnotmda` (
  `id` int(11) NOT NULL,
  `prnotfie` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotfil` varchar(8) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotfds` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prnotdsp` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotdlm` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotist` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnotsch`
--

CREATE TABLE `prnotsch` (
  `id` int(11) NOT NULL,
  `prnottyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prnotmsg` text COLLATE utf8mb4_unicode_ci,
  `prnotchn` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prnotrcv` text COLLATE utf8mb4_unicode_ci,
  `prnotrcc` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prnottrc`
--

CREATE TABLE `prnottrc` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrctyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrcphm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psrsvsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psapptkn` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prnottrc`
--

INSERT INTO `prnottrc` (`id`, `psusrunm`, `pstrctyp`, `pstrcphm`, `psrsvsts`, `psapptkn`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(7, 'vincent', 'PSH', 'ABC', 'Y', 'Test vincent', 'admin', 'admin', '2023-10-04 05:48:00', '2023-10-23 09:47:16'),
(8, 'leeck', 'PSH', '', 'Y', '', 'admin', 'admin', '2023-10-04 05:52:54', '2023-10-04 05:52:54'),
(10, 'leeck', 'EML', '', 'Y', '', 'leeck', 'leeck', '2023-10-18 08:00:02', '2023-10-18 08:00:02'),
(11, 'vincent', 'EML', '', 'Y', '', 'admin', 'admin', '2023-10-18 09:50:49', '2023-10-18 09:50:49'),
(12, 'awh', 'EML', '', 'Y', '', 'admin', 'admin', '2023-10-26 09:17:41', '2023-10-26 09:17:41');

-- --------------------------------------------------------

--
-- Table structure for table `prpwdpol`
--

CREATE TABLE `prpwdpol` (
  `id` int(11) NOT NULL,
  `prpwdatm` int(11) NOT NULL,
  `pratmmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdlen` int(11) NOT NULL,
  `prlenmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdfrq` int(11) NOT NULL,
  `prfrqmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdupc` tinyint(1) NOT NULL,
  `prupcmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdlwc` tinyint(1) NOT NULL,
  `prlwcmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdspc` tinyint(1) NOT NULL,
  `prspcmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prspcchr` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prscrmsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prpwdnum` tinyint(1) DEFAULT '0',
  `prnummsg` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `prcrtusr` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prmntusr` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `prpwdpol`
--

INSERT INTO `prpwdpol` (`id`, `prpwdatm`, `pratmmsg`, `prpwdlen`, `prlenmsg`, `prpwdfrq`, `prfrqmsg`, `prpwdupc`, `prupcmsg`, `prpwdlwc`, `prlwcmsg`, `prpwdspc`, `prspcmsg`, `prspcchr`, `prscrmsg`, `prpwdnum`, `prnummsg`, `prcrtusr`, `prmntusr`, `createdAt`, `updatedAt`) VALUES
(1, 10, 'Invalid Password Attempts &prpwdatm1', 5, 'Password required Minimum &prpwdlen Characters', 5, 'Password Change Interval - &prpwdfrq Days', 0, 'Please Enter At Least 1 Uppercase Character', 0, 'Please Enter At Least 1 Lowercase Character', 0, 'Please Enter At Least 1 Special Character', '@', 'Allowed Special Characters are &prspcchr', 0, 'Please Enter At Least 1 Numeric Character', 'admin', 'leeck', '2022-12-28 16:21:51', '2023-08-11 11:08:53');

-- --------------------------------------------------------

--
-- Table structure for table `prrpthis`
--

CREATE TABLE `prrpthis` (
  `id` int(11) NOT NULL,
  `prrptnme` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prrpttyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prrptgdt` datetime DEFAULT '2023-02-07 03:38:40',
  `prrptsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prrptusr` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prcrtusr` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prmntusr` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `prrpttmp`
--

CREATE TABLE `prrpttmp` (
  `id` int(11) NOT NULL,
  `prrptcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prrptttl` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prrptscd` mediumtext COLLATE utf8mb4_unicode_ci,
  `prrpttyp` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `prrptsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psbnrimg`
--

CREATE TABLE `psbnrimg` (
  `id` int(11) NOT NULL,
  `psbnrsqn` int(11) DEFAULT '1',
  `psbnrdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psbnrimg` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psbnrrdr` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psbnrsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pscifmas`
--

CREATE TABLE `pscifmas` (
  `id` int(11) NOT NULL,
  `pscifuid` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psciftyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'P',
  `pscifnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifext` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifidt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pscifidn` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pscifeml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pscommas`
--

CREATE TABLE `pscommas` (
  `id` int(11) NOT NULL,
  `pscomuid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomrmk` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pscomidt` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomidn` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscompic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pscomphn` varchar(35) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomeml` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscompln` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'FREE',
  `pscomnpl` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'FREE',
  `pscomptp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pscompsd` datetime DEFAULT '2023-08-03 04:09:09',
  `pscomped` datetime DEFAULT NULL,
  `pscomsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `pscomstd` datetime DEFAULT '2023-08-03 04:09:09',
  `pscomad1` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomad2` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pscomcty` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomsta` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscomzip` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscommas`
--

INSERT INTO `pscommas` (`id`, `pscomuid`, `pscomnme`, `pscomrmk`, `pscomidt`, `pscomidn`, `pscompic`, `pscomphn`, `pscomeml`, `pscompln`, `pscomnpl`, `pscomptp`, `pscompsd`, `pscomped`, `pscomsts`, `pscomstd`, `pscomad1`, `pscomad2`, `pscomcty`, `pscomsta`, `pscomzip`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'C001', 'TEST Company', 'Test', 'NRIC', '800405112222', 'Tester 1', '0122221234', 'leeck@33digitec.com', 'FREE', 'FREE', '', '2023-08-07 00:00:00', '2023-09-07 00:00:00', 'Y', '2023-08-07 02:53:28', 'Test Address 1', 'Test Address 2', 'Test City', 'KUL', '12345', 'leeck', 'admin', '2023-08-07 02:53:28', '2023-10-04 05:22:52'),
(2, 'C002', 'ABC', '', 'NRIC', '800405112222', 'Janice WL SOO', '0122221234', 'test123@gmail.com', 'FREE', 'FREE', '', '2023-10-18 00:00:00', '2023-11-18 00:00:00', 'N', '2023-10-18 10:34:23', '9 BUKIT UTAMA', 'PERSIARAN BUKIT UTAMA, BANDAR UTAMA', 'PETALING JAYA', 'SGR', '47800', 'admin', 'admin', '2023-10-18 10:34:23', '2023-10-18 10:37:17');

-- --------------------------------------------------------

--
-- Table structure for table `pscondpf`
--

CREATE TABLE `pscondpf` (
  `id` int(11) NOT NULL,
  `psconref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconsqn` int(11) NOT NULL,
  `psdoctyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdocfnm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdocstd` datetime NOT NULL,
  `psdocetd` datetime DEFAULT NULL,
  `psdocsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscondpf`
--

INSERT INTO `pscondpf` (`id`, `psconref`, `psconsqn`, `psdoctyp`, `psdocfnm`, `psdocstd`, `psdocetd`, `psdocsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'c0841f30-aca8-4cdd-9fb2-4dc46189a795', 1, 'IMG', '9fe2fa66-c8d8-4274-b24e-e0bd5a4efd8b.png', '2023-08-07 04:11:00', '2023-08-29 04:11:02', 'Y', NULL, NULL, '2023-08-07 04:19:02', '2023-08-07 04:19:02');

-- --------------------------------------------------------

--
-- Table structure for table `pscontpf`
--

CREATE TABLE `pscontpf` (
  `id` int(11) NOT NULL,
  `pswebuid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconuid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscontyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconsqn` int(11) NOT NULL,
  `psconttl` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psconltl` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psconcnt` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconlcn` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `psconstd` datetime NOT NULL,
  `psconetd` datetime DEFAULT NULL,
  `psconsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psconaut` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscontpf`
--

INSERT INTO `pscontpf` (`id`, `pswebuid`, `psconuid`, `pscontyp`, `psconref`, `psconsqn`, `psconttl`, `psconltl`, `psconcnt`, `psconlcn`, `psconstd`, `psconetd`, `psconsts`, `psconaut`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'W001', 'CN001', 'ANN', 'c0841f30-aca8-4cdd-9fb2-4dc46189a795', 1, 'Test Title', 'Test', 'Test Body', 'Test', '2023-08-07 04:11:00', '2023-08-29 04:11:02', 'Y', 'Test 1', 'leeck', 'leeck', '2023-08-07 04:19:02', '2023-08-07 04:19:02');

-- --------------------------------------------------------

--
-- Table structure for table `psdocmas`
--

CREATE TABLE `psdocmas` (
  `id` int(11) NOT NULL,
  `psdocfnm` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdoconm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdocudt` datetime DEFAULT '2023-08-18 08:23:58',
  `psdoctyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '1',
  `psdocext` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psdocmas`
--

INSERT INTO `psdocmas` (`id`, `psdocfnm`, `psdoconm`, `psdocudt`, `psdoctyp`, `psdocext`, `createdAt`, `updatedAt`) VALUES
(2, '9287b3ee-668a-45fc-bc86-2927be46d360.png', '1mb.png', '2023-09-18 07:15:59', '4', '.png', '2023-09-18 08:45:57', '2023-09-18 08:45:58'),
(3, '9302c274-4b10-4637-be2d-9fcd826b4a40.png', '10.png', '2023-09-18 07:15:59', '4', '.png', '2023-09-18 08:45:57', '2023-09-18 08:45:58'),
(4, '19c2e054-01d0-4abc-b225-08d5299fdf7f.json', 'test.json', '2023-09-25 10:37:20', '1', '.json', '2023-09-26 04:52:30', '2023-09-26 04:52:30'),
(5, '06e12a82-783f-4f7e-b183-1ee351df550b.png', 'ui-arrest.png', '2023-10-23 09:12:47', '5', '.png', '2023-10-23 09:16:29', '2023-10-23 09:28:57'),
(6, 'f78507ca-152b-4e07-ae7e-d00d18e75ac9.jpg', 'profile-picture-1698127184015.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 05:59:44', '2023-10-24 05:59:44'),
(7, 'b94801d9-c21b-4c50-9149-2d7f98aee2b5.jpg', 'profile-picture-1698127248381.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:00:49', '2023-10-24 06:00:49'),
(8, 'a22f50ae-bba8-4892-8fd8-284b1aa807af.jpg', 'profile-picture-1698127262251.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:01:03', '2023-10-24 06:01:03'),
(9, '31635db6-a1a8-4f85-890b-c3fec8aaac3b.jpg', 'profile-picture-1698127454906.jpeg', '2023-10-23 10:20:25', '5', '.jpg', '2023-10-24 06:04:15', '2023-10-24 06:04:15'),
(10, 'eaef244a-6b0a-442d-a478-92db22d2a3f8.jpg', 'profile-picture-1698127663350.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:07:44', '2023-10-24 06:07:44'),
(11, 'fd881e5f-2bcd-4d94-8242-80ee1e010292.jpg', 'profile-picture-1698127669382.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:07:50', '2023-10-24 06:07:50'),
(12, 'c8335453-608c-4d71-a661-dac801bfaba5.jpg', 'profile-picture-1698127678982.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:07:59', '2023-10-24 06:07:59'),
(13, '5c7a6401-1248-4809-9883-c097fe1f4a54.jpg', 'profile-picture-1698127772532.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:09:33', '2023-10-24 06:09:33'),
(14, 'ec4e6394-2235-46a9-ac2e-2f1e97e05bc8.jpg', 'profile-picture-1698127799751.jpeg', '2023-10-23 10:20:25', '1', '.jpg', '2023-10-24 06:10:00', '2023-10-24 06:10:00'),
(15, 'c6e42040-3d3f-4f39-a466-9cabeef6b675.jpg', 'profile-picture-1698127856249.jpeg', '2023-10-23 10:20:25', '5', '.jpg', '2023-10-24 06:10:57', '2023-10-24 06:10:57'),
(16, 'cfb680d2-48ef-4a63-b528-094663062e77.jpg', 'profile-picture-1698127879316.jpeg', '2023-10-23 10:20:25', '5', '.jpg', '2023-10-24 06:11:20', '2023-10-24 06:11:20'),
(17, '8560ad19-fea5-424c-81bb-0ccc03a985e9.jpg', 'profile-picture-1698127881766.jpeg', '2023-10-23 10:20:25', '5', '.jpg', '2023-10-24 06:11:22', '2023-10-24 06:11:22'),
(18, '013cfa45-c218-480c-ab76-d7e609a56883.csv', 'SampleTemplate.csv', '2023-09-18 07:15:59', '6', '.csv', '2023-09-18 08:45:57', '2023-09-18 08:45:58'),
(19, '1c1ff961-b212-4ac2-87c7-f7accdb5796b.jpg', 'H5.jpg', '2023-10-26 07:39:39', '1', '.jpg', '2023-10-26 08:38:48', '2023-10-26 08:38:48'),
(20, 'f3d3b285-50c3-43d5-a328-029f4df42d57.jpg', 'download.jpeg', '2023-10-26 07:39:39', '1', '.jpg', '2023-10-26 09:18:50', '2023-10-26 09:18:50'),
(21, 'e8b7de31-e07e-4381-8184-dc580d441c3a.jpg', 'profile-picture-1698916135088.jpeg', '2023-11-02 08:57:42', '1', '.jpg', '2023-11-02 09:08:55', '2023-11-02 09:08:55'),
(22, '0ba61672-ad42-4b54-b925-cb98346d549b.jpg', 'profile-picture-1698916151297.jpeg', '2023-11-02 08:57:42', '1', '.jpg', '2023-11-02 09:09:11', '2023-11-02 09:09:11'),
(23, '9bc2fb40-e366-4c4f-b0e8-ac5a2a4fbabe.jpg', 'karl.jpg', '2023-11-07 04:23:39', '1', '.jpg', '2023-11-07 04:38:29', '2023-11-07 04:38:29'),
(24, '4196d8ac-8abf-4eb9-9c42-996c84d2b2fe.png', '33.png', '2023-11-07 04:23:39', '1', '.png', '2023-11-07 04:41:09', '2023-11-07 04:41:09'),
(25, '6f70b548-c168-4dc8-b978-952cf495a354.png', '33.png', '2023-11-07 04:23:39', '1', '.png', '2023-11-07 04:42:23', '2023-11-07 04:42:23'),
(26, '80b41b20-6a0b-4e73-b541-ffbf8351a595.png', '33.png', '2023-11-07 04:49:41', '1', '.png', '2023-11-07 04:49:54', '2023-11-07 04:49:54'),
(27, 'd0a7fb02-2872-4aa7-b6ec-a0cb6b9376bb.jpg', 'karl.jpg', '2023-11-07 06:11:59', '4', '.jpg', '2023-11-07 06:41:27', '2023-11-07 06:41:28'),
(28, '5539899b-571d-4c89-93a5-cb7f395b822b.png', 'alloy.png', '2023-11-07 10:11:52', '1', '.png', '2023-11-07 10:12:09', '2023-11-07 10:12:09'),
(29, '15cc75a5-d65b-400d-a440-d2ebc56c674f.png', 'alloy.png', '2023-11-07 10:11:52', '1', '.png', '2023-11-07 10:12:43', '2023-11-07 10:12:43'),
(30, '21f94e0b-ebce-4c17-8bbc-a2267db240c4.png', 'alloy.png', '2023-11-07 10:11:52', '1', '.png', '2023-11-07 10:12:45', '2023-11-07 10:12:45'),
(31, '0be6c1a6-c45d-4f8b-9c8f-582ce3019b42.png', 'alloy.png', '2023-11-07 10:11:52', '1', '.png', '2023-11-07 10:13:00', '2023-11-07 10:13:00'),
(33, '6bb9a33e-8bfa-4117-b04c-8320ecfcf1ee.png', 'alloy.png', '2023-11-07 10:11:52', '8', '', '2023-11-07 10:14:10', '2023-11-07 10:14:10'),
(34, '3ec917b6-378d-4dd2-b83c-603e00268732.png', 'database relation image.png', '2023-11-07 10:25:29', '1', '.png', '2023-11-07 10:28:12', '2023-11-07 10:28:12'),
(35, '3ec917b6-378d-4dd2-b83c-603e00268732.png', 'database relation image.png', '2023-11-07 10:25:29', '8', '', '2023-11-07 10:28:12', '2023-11-07 10:28:12'),
(36, 'a0af3f84-ecde-4f9f-87ef-38edac55c4fd.jpg', 'WhatsApp Image 2023-11-08 at 15.44.05.jpeg', '2023-11-08 07:51:57', '8', '.jpg', '2023-11-08 07:53:09', '2023-11-08 07:53:10'),
(37, '41039641-864b-402f-a989-7a6c77aacb36.jpg', 'WhatsApp Image 2023-11-08 at 15.44.03.jpeg', '2023-11-08 07:51:57', '8', '.jpg', '2023-11-08 07:53:19', '2023-11-08 07:53:19'),
(38, 'c7ef80a5-1b51-4e1c-83b5-6f310391f476.jpg', 'WhatsApp Image 2023-11-08 at 15.44.03 (1).jpeg', '2023-11-08 07:51:57', '8', '.jpg', '2023-11-08 07:53:31', '2023-11-08 07:53:31'),
(39, '61422b3f-2b30-48b1-a221-fbaa79e06477.jpg', 'WhatsApp Image 2023-11-08 at 15.44.05.jpeg', '2023-11-08 07:51:57', '8', '.jpg', '2023-11-08 07:53:41', '2023-11-08 07:53:41'),
(40, '48b933a0-1ef1-4401-b582-f2889fe08011.png', 'brown.png', '2023-11-09 06:48:21', '1', '.png', '2023-11-09 07:30:36', '2023-11-09 07:30:36'),
(41, '6e0ce83a-7fbf-497b-9493-985524da5fed.png', 'brown.png', '2023-11-09 06:48:21', '1', '.png', '2023-11-09 07:33:15', '2023-11-09 07:33:15'),
(42, '9b6eb878-dfe8-448f-b15b-e8ac3f939f84.png', 'brown.png', '2023-11-09 06:48:21', '1', '.png', '2023-11-09 07:33:39', '2023-11-09 07:33:39'),
(43, 'c0507d89-4c47-4d7e-abfe-830670130ff4.png', 'brown.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:34:24', '2023-11-09 07:34:24'),
(44, 'd25d86e4-b9d3-4f9f-aa9d-5e9e91d24654.png', 'blue.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:35:18', '2023-11-09 07:35:18'),
(45, '2aaeba4c-9258-4f6a-9cf6-086316427541.png', 'gold.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:35:40', '2023-11-09 07:35:40'),
(46, 'babf9421-0c80-4bbc-a032-733029c2e444.png', 'grey.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:36:15', '2023-11-09 07:36:15'),
(47, '075532d2-92a8-402e-810d-ce043f8456b9.png', 'green.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:36:43', '2023-11-09 07:36:43'),
(48, 'b25ebbf6-ccfe-4181-ac78-7519f8da52bd.png', 'orange.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:37:21', '2023-11-09 07:37:21'),
(49, '248b6ec2-d00f-4388-9aa6-7870a0824237.png', 'purple.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:37:47', '2023-11-09 07:37:48'),
(50, 'ad61bad0-bf4c-47b1-8548-c5dae2e57723.png', 'purple.png', '2023-11-09 07:34:13', '1', '.png', '2023-11-09 07:38:19', '2023-11-09 07:38:19'),
(51, '16c89522-7875-481f-9ad2-3215057526e4.png', 'red.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:38:41', '2023-11-09 07:38:42'),
(52, '224b10b5-e1d7-49ad-8c12-05f915866162.png', 'silver.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:39:07', '2023-11-09 07:39:07'),
(53, '75a8d689-bd8d-4c27-88b3-dc3ab2f86f0d.png', 'tan.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:39:30', '2023-11-09 07:39:30'),
(54, 'a36672ff-f2cc-4512-a61b-f875bbe45ccd.png', 'white.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:39:59', '2023-11-09 07:40:00'),
(55, '5aaac77f-b7e6-4d00-933e-a23bd248cd10.png', 'black.png', '2023-11-09 07:34:13', '8', '.png', '2023-11-09 07:41:51', '2023-11-09 07:41:51'),
(56, '4e6ebdd5-4c82-4296-b043-e27256804e15.png', 'purple.png', '2023-11-09 10:30:14', '8', '.png', '2023-11-09 10:43:07', '2023-11-09 10:43:08'),
(57, '3b37d779-50c8-462a-9486-b5dbe2e33588.png', 'gold.png', '2023-11-09 10:30:14', '8', '.png', '2023-11-09 10:44:02', '2023-11-09 10:44:02'),
(58, 'a97e9f58-97c2-413d-a321-1bc073cf99d1.png', '33.png', '2023-11-09 10:49:47', '8', '.png', '2023-11-10 03:33:29', '2023-11-10 03:33:30'),
(59, 'b28fd291-4883-4f43-8a2a-d04d571eef51.jpg', 'victor-he-uAcg4PZ_f-o-unsplash.jpg', '2023-11-09 10:49:47', '8', '.jpg', '2023-11-10 03:38:04', '2023-11-10 03:38:04'),
(60, 'a2e89d56-193d-4a5b-8f87-ebd0a75c3b79.png', 'brown.png', '2023-11-09 10:49:47', '8', '.png', '2023-11-10 03:47:51', '2023-11-10 03:47:51'),
(61, 'f516f826-5a7a-490a-bb13-c3f7a8c4ccb4.png', '33.png', '2023-11-09 10:49:47', '8', '.png', '2023-11-10 03:54:28', '2023-11-10 03:54:28'),
(62, 'ce897d4c-b42d-433b-947c-40934ecd8a3b.png', 'purple.png', '2023-11-09 10:49:47', '1', '.png', '2023-11-10 03:55:14', '2023-11-10 03:55:14'),
(63, '8c87bef2-1623-4596-8b5d-cc2f7b153ef3.png', 'purple.png', '2023-11-09 10:49:47', '8', '.png', '2023-11-10 03:55:20', '2023-11-10 03:55:20'),
(64, 'ec40b4e6-f695-4d2f-80c5-41f9de68fe2d.png', 'gold.png', '2023-11-09 10:49:47', '8', '.png', '2023-11-10 03:56:30', '2023-11-10 03:56:30'),
(65, '9025bd39-65cc-4dd6-ba5d-1fdfe7779bd1.csv', 'SampleTemplate.csv', '2023-11-09 10:49:47', '1', '.csv', '2023-11-10 03:57:05', '2023-11-10 03:57:05'),
(66, 'd77f5076-2288-418a-a68c-3d3566c386d9.csv', 'SampleTemplate.csv', '2023-11-09 10:49:47', '8', '.csv', '2023-11-10 03:57:53', '2023-11-10 03:57:53'),
(67, '6639c7f5-7500-4882-81d6-cc63fda6109c.jpg', 'victor-he-uAcg4PZ_f-o-unsplash.jpg', '2023-11-09 10:49:47', '8', '.jpg', '2023-11-10 04:17:07', '2023-11-10 04:17:07'),
(68, '616644c2-85ca-43ee-aa41-1d68f57c4c4b.jpg', '448c5aedf059bbb4dda55f979be4f1db (2).jfif', '2023-11-14 02:30:13', '8', '.jpg', '2023-11-14 03:09:44', '2023-11-14 03:09:44');

-- --------------------------------------------------------

--
-- Table structure for table `psitmpar`
--

CREATE TABLE `psitmpar` (
  `id` int(11) NOT NULL,
  `pspricde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psitmsqn` int(11) NOT NULL,
  `psitmcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psitmdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psitmlds` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psitmrmk` mediumtext COLLATE utf8mb4_unicode_ci,
  `psitmlrm` mediumtext COLLATE utf8mb4_unicode_ci,
  `psitmsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psitmpar`
--

INSERT INTO `psitmpar` (`id`, `pspricde`, `psitmsqn`, `psitmcde`, `psitmdsc`, `psitmlds`, `psitmrmk`, `psitmlrm`, `psitmsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'FREE', 0, 'TEST 1', 'Test 1', '', '', '', 'Y', 'leeck', 'leeck', '2023-08-07 03:49:02', '2023-08-07 03:49:08');

-- --------------------------------------------------------

--
-- Table structure for table `psjobpar`
--

CREATE TABLE `psjobpar` (
  `id` int(11) NOT NULL,
  `psjobcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psjobdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psjobsth` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psjobstm` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '*',
  `psnotist` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pslogpar`
--

CREATE TABLE `pslogpar` (
  `id` int(11) NOT NULL,
  `pslogcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pslogdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pslogmax` int(11) DEFAULT '10',
  `pslogcpy` int(11) DEFAULT '10',
  `pslogpth` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pslogfnm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pslogpar`
--

INSERT INTO `pslogpar` (`id`, `pslogcde`, `pslogdsc`, `pslogmax`, `pslogcpy`, `pslogpth`, `pslogfnm`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'ERROR', 'Error Logging', 10, 5, '/logs/', 'error', '', '', '2023-04-17 00:00:00', '2023-04-17 00:00:00');

-- --------------------------------------------------------

--
-- Table structure for table `psmbrhbt`
--

CREATE TABLE `psmbrhbt` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pshbtdat` datetime DEFAULT '2023-11-07 02:50:34',
  `pshbtbdy` json DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrnot`
--

CREATE TABLE `psmbrnot` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotttl` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotbdy` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psnotstd` datetime DEFAULT NULL,
  `psnottyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'SYS',
  `psnotann` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrnts`
--

CREATE TABLE `psmbrnts` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotgrp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrprf`
--

CREATE TABLE `psmbrprf` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrpnm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrphn` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbreml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrsts` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT 'A',
  `psmbrstd` datetime DEFAULT NULL,
  `psmbrdob` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrref` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrrfd` datetime DEFAULT NULL,
  `psmbrpid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrdid` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrpic` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrpln` varchar(2) COLLATE utf8mb4_unicode_ci DEFAULT 'EN',
  `psmbrptk` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrpke` int(11) DEFAULT '0',
  `psmbrprt` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrttk` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrtke` int(11) DEFAULT '0',
  `psmbrtrt` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrtri` datetime DEFAULT NULL,
  `psmbrrfc` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrreg`
--

CREATE TABLE `psmbrreg` (
  `id` int(11) NOT NULL,
  `psmbrrgf` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrphn` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbreml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrvrf` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psmbrvrd` datetime DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrstp`
--

CREATE TABLE `psmbrstp` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrsdt` datetime NOT NULL,
  `psmbrstp` int(11) DEFAULT NULL,
  `psmbrlsd` datetime NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrveh`
--

CREATE TABLE `psmbrveh` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrpid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrvid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbriid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvehvrf` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psvehrat` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psvehchn` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvehfav` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psvehact` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psvehbtp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'SDN',
  `psvehclr` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'DFT',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psmbrvsc`
--

CREATE TABLE `psmbrvsc` (
  `id` int(11) NOT NULL,
  `psmbrvid` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvscfrd` datetime DEFAULT '2023-11-07 02:50:34',
  `psvsctrd` datetime DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psnotatt`
--

CREATE TABLE `psnotatt` (
  `id` int(11) NOT NULL,
  `psnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotchn` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmsglng` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmsgatt` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotatt`
--

INSERT INTO `psnotatt` (`id`, `psnotcde`, `psnotchn`, `psmsglng`, `psmsgatt`, `createdAt`, `updatedAt`) VALUES
(2, 'WSPONB', 'EML', '1', '9287b3ee-668a-45fc-bc86-2927be46d360.png', '2023-09-18 08:45:58', '2023-09-18 08:45:58'),
(3, 'WSPONB', 'EML', '1', '9302c274-4b10-4637-be2d-9fcd826b4a40.png', '2023-09-18 08:45:58', '2023-09-18 08:45:58'),
(4, 'TEST', 'EML', '1', 'd0a7fb02-2872-4aa7-b6ec-a0cb6b9376bb.jpg', '2023-11-07 06:41:28', '2023-11-07 06:41:28');

-- --------------------------------------------------------

--
-- Table structure for table `psnotdev`
--

CREATE TABLE `psnotdev` (
  `id` int(11) NOT NULL,
  `psnotref` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnothrf` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotext` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnottyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotmsg` mediumtext COLLATE utf8mb4_unicode_ci,
  `psnotobj` json DEFAULT NULL,
  `psnotchn` varchar(5) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotist` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'PEN',
  `psnotdat` datetime DEFAULT '2023-11-14 03:47:49',
  `psnotdvd` datetime DEFAULT NULL,
  `psnotcmd` datetime DEFAULT NULL,
  `psnotrcv` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psnotcif` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psnotdvh`
--

CREATE TABLE `psnotdvh` (
  `id` int(11) NOT NULL,
  `psnothrf` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotcde` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotchn` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmsglng` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotist` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'PEN',
  `psnotdat` datetime DEFAULT '2023-11-10 12:17:32',
  `psnotdvd` datetime DEFAULT NULL,
  `psnotcmd` datetime DEFAULT NULL,
  `psnotext` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotscn` int(11) DEFAULT '0',
  `psnotfcn` int(11) DEFAULT '0',
  `psnotpic` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotsrf` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psnotgrd`
--

CREATE TABLE `psnotgrd` (
  `id` int(11) NOT NULL,
  `psnotgrp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psngddsc` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotchn` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psgrdsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psgrdstd` datetime DEFAULT '2023-11-10 09:19:45',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotgrd`
--

INSERT INTO `psnotgrd` (`id`, `psnotgrp`, `psnotcde`, `psngddsc`, `psnotchn`, `psgrdsts`, `psgrdstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'MKT', 'MKT', 'Marketing', 'EML', 'Y', '2023-11-14 10:34:02', 'admin1', 'admin', '2023-11-10 09:20:13', '2023-11-14 10:34:02'),
(2, 'MKT', 'MKTDATA', 'Marketing Data HEHE', 'EML', 'N', '2023-11-15 02:54:19', 'quintonpyx', 'quintonpyx', '2023-11-15 02:54:03', '2023-11-15 02:54:53');

-- --------------------------------------------------------

--
-- Table structure for table `psnotgrp`
--

CREATE TABLE `psnotgrp` (
  `id` int(11) NOT NULL,
  `psngpcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psngpdsc` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psngplds` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psngpsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psngpstd` datetime DEFAULT '2023-11-08 08:22:00',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotgrp`
--

INSERT INTO `psnotgrp` (`id`, `psngpcde`, `psngpdsc`, `psngplds`, `psngpsts`, `psngpstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'MKT', 'Marketing', 'test1234567890', 'N', '2023-11-15 02:33:02', 'quintonpyx', 'quintonpyx', '2023-11-08 08:25:47', '2023-11-15 02:33:02'),
(7, 'PMT', 'Payment', '', 'Y', '2023-11-09 10:14:39', 'admin1', 'admin', '2023-11-09 10:14:39', '2023-11-10 07:06:48'),
(8, 'SYS', 'System', '', 'Y', '2023-11-10 05:47:30', 'admin', 'admin', '2023-11-10 05:47:30', '2023-11-10 07:06:39'),
(10, 'TLM', 'Telematics', '', 'Y', '2023-11-10 08:36:36', 'admin1', NULL, '2023-11-10 08:36:36', '2023-11-10 08:36:36');

-- --------------------------------------------------------

--
-- Table structure for table `psnotimg`
--

CREATE TABLE `psnotimg` (
  `id` int(11) NOT NULL,
  `psnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotchn` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmsglng` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmsgttl` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmsgbdy` text COLLATE utf8mb4_unicode_ci,
  `psmsgobj` json DEFAULT NULL,
  `psmsglst` datetime DEFAULT NULL,
  `psmsgurl` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmsgmta` json DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotimg`
--

INSERT INTO `psnotimg` (`id`, `psnotcde`, `psnotchn`, `psmsglng`, `psmsgttl`, `psmsgbdy`, `psmsgobj`, `psmsglst`, `psmsgurl`, `psmsgmta`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, '123123', 'PSH', '2', 'asd', 'asd', NULL, NULL, 'asd', NULL, NULL, NULL, '2023-09-06 09:11:46', '2023-09-06 09:11:46'),
(2, '123123', 'PSH', '1', '123{{abc}}😁😁', '123😃😄', '\"\"', NULL, '123', '[]', NULL, NULL, '2023-09-06 09:12:13', '2023-11-08 03:07:56'),
(3, 'WSPONB', 'EML', '1', 'Workshop Onboarding Process', '<p>Hi {{pswrspnm}}, your activation url is {{pswrsurl}}, activation code is {{pswrsacc}}</p>\n', '\"\"', NULL, '', '[{\"field\": \"pswrspnm\"}, {\"field\": \"pswrsurl\"}, {\"field\": \"pswrsacc\"}]', 'admin', 'admin', '2023-09-12 00:00:00', '2023-11-08 03:07:26'),
(4, 'TESTONLY', 'EML', '1', 'Test', '<p>Test: {{Activation Code}}</p>\n', '\"\"', NULL, '', '[{\"field\": \"Activation Code\"}]', NULL, NULL, '2023-09-18 09:16:02', '2023-09-18 09:16:02'),
(5, 'ADMRSTPWD', 'EML', '1', 'Admin Reset Password', 'Hi {{psusrnam}}, <br>\r\n<br>\r\nYour new password is {{psusrpwd}}<br>\r\nPlease login now and change your password. <br>\r\n<br>\r\nThank You', '\"\"', NULL, '', '[{\"field\": \"psusrnam\"}, {\"field\": \"psusrpwd\"}]', 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-18 08:45:58'),
(6, 'HTML', 'EMLE', '1', 'Test 123', '<!DOCTYPE HTML PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional //EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\">\n<head>\n<!--[if gte mso 9]>\n<xml>\n  <o:OfficeDocumentSettings>\n    <o:AllowPNG/>\n    <o:PixelsPerInch>96</o:PixelsPerInch>\n  </o:OfficeDocumentSettings>\n</xml>\n<![endif]-->\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"x-apple-disable-message-reformatting\">\n  <!--[if !mso]><!--><meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\"><!--<![endif]-->\n  <title></title>\n  \n    <style type=\"text/css\">\n      @media only screen and (min-width: 520px) {\n  .u-row {\n    width: 500px !important;\n  }\n  .u-row .u-col {\n    vertical-align: top;\n  }\n\n  .u-row .u-col-100 {\n    width: 500px !important;\n  }\n\n}\n\n@media (max-width: 520px) {\n  .u-row-container {\n    max-width: 100% !important;\n    padding-left: 0px !important;\n    padding-right: 0px !important;\n  }\n  .u-row .u-col {\n    min-width: 320px !important;\n    max-width: 100% !important;\n    display: block !important;\n  }\n  .u-row {\n    width: 100% !important;\n  }\n  .u-col {\n    width: 100% !important;\n  }\n  .u-col > div {\n    margin: 0 auto;\n  }\n}\nbody {\n  margin: 0;\n  padding: 0;\n}\n\ntable,\ntr,\ntd {\n  vertical-align: top;\n  border-collapse: collapse;\n}\n\n.ie-container table,\n.mso-container table {\n  table-layout: fixed;\n}\n\n* {\n  line-height: inherit;\n}\n\na[x-apple-data-detectors=\'true\'] {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n\ntable, td { color: #000000; } </style>\n  \n  \n\n</head>\n\n<body class=\"clean-body u_body\" style=\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\">\n  <!--[if IE]><div class=\"ie-container\"><![endif]-->\n  <!--[if mso]><div class=\"mso-container\"><![endif]-->\n  <table style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\" cellpadding=\"0\" cellspacing=\"0\">\n  <tbody>\n  <tr style=\"vertical-align: top\">\n    <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\">\n    <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td align=\"center\" style=\"background-color: #e7e7e7;\"><![endif]-->\n    \n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:500px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"500\" style=\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <h1 style=\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\">Heading</h1>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates/1699979939432-1mb.png\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\" width=\"480\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\n    </td>\n  </tr>\n  </tbody>\n  </table>\n  <!--[if mso]></div><![endif]-->\n  <!--[if IE]></div><![endif]-->\n</body>\n\n</html>\n', '\"{\\\"design\\\":{\\\"counters\\\":{\\\"u_column\\\":1,\\\"u_row\\\":1,\\\"u_content_heading\\\":1,\\\"u_content_image\\\":1},\\\"body\\\":{\\\"id\\\":\\\"GBXAXAvidS\\\",\\\"rows\\\":[{\\\"id\\\":\\\"eFWgPnfy4i\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"cRGab26XRI\\\",\\\"contents\\\":[{\\\"id\\\":\\\"v-IrjmJq4P\\\",\\\"type\\\":\\\"heading\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"headingType\\\":\\\"h1\\\",\\\"fontSize\\\":\\\"22px\\\",\\\"textAlign\\\":\\\"left\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_heading_1\\\",\\\"htmlClassNames\\\":\\\"u_content_heading\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"Heading\\\"}},{\\\"id\\\":\\\"-IjXyVZdIK\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates/1699979939432-1mb.png\\\",\\\"width\\\":2025,\\\"height\\\":1265},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_1\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_1\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\",\\\"customPosition\\\":[\\\"50%\\\",\\\"50%\\\"]},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_1\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"headers\\\":[],\\\"footers\\\":[],\\\"values\\\":{\\\"popupPosition\\\":\\\"center\\\",\\\"popupWidth\\\":\\\"600px\\\",\\\"popupHeight\\\":\\\"auto\\\",\\\"borderRadius\\\":\\\"10px\\\",\\\"contentAlign\\\":\\\"center\\\",\\\"contentVerticalAlign\\\":\\\"center\\\",\\\"contentWidth\\\":\\\"500px\\\",\\\"fontFamily\\\":{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\"},\\\"textColor\\\":\\\"#000000\\\",\\\"popupBackgroundColor\\\":\\\"#FFFFFF\\\",\\\"popupBackgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"cover\\\",\\\"position\\\":\\\"center\\\"},\\\"popupOverlay_backgroundColor\\\":\\\"rgba(0, 0, 0, 0.1)\\\",\\\"popupCloseButton_position\\\":\\\"top-right\\\",\\\"popupCloseButton_backgroundColor\\\":\\\"#DDDDDD\\\",\\\"popupCloseButton_iconColor\\\":\\\"#000000\\\",\\\"popupCloseButton_borderRadius\\\":\\\"0px\\\",\\\"popupCloseButton_margin\\\":\\\"0px\\\",\\\"popupCloseButton_action\\\":{\\\"name\\\":\\\"close_popup\\\",\\\"attrs\\\":{\\\"onClick\\\":\\\"document.querySelector(\'.u-popup-container\').style.display = \'none\';\\\"}},\\\"backgroundColor\\\":\\\"#e7e7e7\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"preheaderText\\\":\\\"\\\",\\\"linkStyle\\\":{\\\"body\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_body\\\",\\\"htmlClassNames\\\":\\\"u_body\\\"}}},\\\"schemaVersion\\\":16},\\\"chunks\\\":{\\\"css\\\":\\\"@media only screen and (min-width: 520px) {\\\\n  .u-row {\\\\n    width: 500px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 500px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 520px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n  .no-stack .u-col {\\\\n    min-width: 0 !important;\\\\n    display: table-cell !important;\\\\n  }\\\\n\\\\n  .no-stack .u-col-100 {\\\\n    width: 100% !important;\\\\n  }\\\\n\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\np {\\\\n  margin: 0;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\n@media (min-width: 0px) {\\\\n  .hide-default__display-block {\\\\n    display: block !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n\\\\n  .hide-default__display-table {\\\\n    display: table !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n}\\\\n\\\\n@media (max-width: 480px) {\\\\n  .hide-mobile {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) and (max-width: 768px) {\\\\n  .hide-tablet {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) {\\\\n  .hide-desktop {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\ntable, td { color: #000000; } #u_body a { color: #0000ee; text-decoration: underline; }\\\",\\\"js\\\":\\\"\\\",\\\"tags\\\":[],\\\"fonts\\\":[{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\"}],\\\"body\\\":\\\"\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table id=\\\\\\\"u_body\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #e7e7e7;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_1\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:500px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"500\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_1\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_heading_1\\\\\\\" class=\\\\\\\"u_content_heading\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <h1 class=\\\\\\\"v-color v-text-align v-line-height v-font-size v-font-weight\\\\\\\" style=\\\\\\\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\\\\\\\">Heading</h1>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_image_1\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates/1699979939432-1mb.png\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\\\\\\\" width=\\\\\\\"480\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\"},\\\"html\\\":\\\"<!DOCTYPE HTML PUBLIC \\\\\\\"-//W3C//DTD XHTML 1.0 Transitional //EN\\\\\\\" \\\\\\\"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\\\\\\\">\\\\n<html xmlns=\\\\\\\"http://www.w3.org/1999/xhtml\\\\\\\" xmlns:v=\\\\\\\"urn:schemas-microsoft-com:vml\\\\\\\" xmlns:o=\\\\\\\"urn:schemas-microsoft-com:office:office\\\\\\\">\\\\n<head>\\\\n<!--[if gte mso 9]>\\\\n<xml>\\\\n  <o:OfficeDocumentSettings>\\\\n    <o:AllowPNG/>\\\\n    <o:PixelsPerInch>96</o:PixelsPerInch>\\\\n  </o:OfficeDocumentSettings>\\\\n</xml>\\\\n<![endif]-->\\\\n  <meta http-equiv=\\\\\\\"Content-Type\\\\\\\" content=\\\\\\\"text/html; charset=UTF-8\\\\\\\">\\\\n  <meta name=\\\\\\\"viewport\\\\\\\" content=\\\\\\\"width=device-width, initial-scale=1.0\\\\\\\">\\\\n  <meta name=\\\\\\\"x-apple-disable-message-reformatting\\\\\\\">\\\\n  <!--[if !mso]><!--><meta http-equiv=\\\\\\\"X-UA-Compatible\\\\\\\" content=\\\\\\\"IE=edge\\\\\\\"><!--<![endif]-->\\\\n  <title></title>\\\\n  \\\\n    <style type=\\\\\\\"text/css\\\\\\\">\\\\n      @media only screen and (min-width: 520px) {\\\\n  .u-row {\\\\n    width: 500px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 500px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 520px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\ntable, td { color: #000000; } </style>\\\\n  \\\\n  \\\\n\\\\n</head>\\\\n\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #e7e7e7;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:500px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"500\\\\\\\" style=\\\\\\\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <h1 style=\\\\\\\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\\\\\\\">Heading</h1>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates/1699979939432-1mb.png\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\\\\\\\" width=\\\\\\\"480\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\\n</html>\\\\n\\\",\\\"amp\\\":{\\\"enabled\\\":false,\\\"format\\\":\\\"AMP4EMAIL\\\",\\\"validation\\\":{\\\"status\\\":\\\"UNKNOWN\\\",\\\"errors\\\":[]}}}\"', NULL, '', '[]', NULL, NULL, '2023-09-27 09:38:55', '2023-11-14 16:39:10');
INSERT INTO `psnotimg` (`id`, `psnotcde`, `psnotchn`, `psmsglng`, `psmsgttl`, `psmsgbdy`, `psmsgobj`, `psmsglst`, `psmsgurl`, `psmsgmta`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(7, 'TESTHTML', 'EMLE', '1', 'DigitecPromotion', '<!DOCTYPE HTML PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional //EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\">\n<head>\n<!--[if gte mso 9]>\n<xml>\n  <o:OfficeDocumentSettings>\n    <o:AllowPNG/>\n    <o:PixelsPerInch>96</o:PixelsPerInch>\n  </o:OfficeDocumentSettings>\n</xml>\n<![endif]-->\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"x-apple-disable-message-reformatting\">\n  <!--[if !mso]><!--><meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\"><!--<![endif]-->\n  <title></title>\n  \n    <style type=\"text/css\">\n      @media only screen and (min-width: 520px) {\n  .u-row {\n    width: 500px !important;\n  }\n  .u-row .u-col {\n    vertical-align: top;\n  }\n\n  .u-row .u-col-100 {\n    width: 500px !important;\n  }\n\n}\n\n@media (max-width: 520px) {\n  .u-row-container {\n    max-width: 100% !important;\n    padding-left: 0px !important;\n    padding-right: 0px !important;\n  }\n  .u-row .u-col {\n    min-width: 320px !important;\n    max-width: 100% !important;\n    display: block !important;\n  }\n  .u-row {\n    width: 100% !important;\n  }\n  .u-col {\n    width: 100% !important;\n  }\n  .u-col > div {\n    margin: 0 auto;\n  }\n}\nbody {\n  margin: 0;\n  padding: 0;\n}\n\ntable,\ntr,\ntd {\n  vertical-align: top;\n  border-collapse: collapse;\n}\n\n.ie-container table,\n.mso-container table {\n  table-layout: fixed;\n}\n\n* {\n  line-height: inherit;\n}\n\na[x-apple-data-detectors=\'true\'] {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n\ntable, td { color: #000000; } </style>\n  \n  \n\n</head>\n\n<body class=\"clean-body u_body\" style=\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\">\n  <!--[if IE]><div class=\"ie-container\"><![endif]-->\n  <!--[if mso]><div class=\"mso-container\"><![endif]-->\n  <table style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\" cellpadding=\"0\" cellspacing=\"0\">\n  <tbody>\n  <tr style=\"vertical-align: top\">\n    <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\">\n    <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td align=\"center\" style=\"background-color: #e7e7e7;\"><![endif]-->\n    \n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:500px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"500\" style=\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <h1 style=\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\">Test:{{pswrsacc}}</h1>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695807737388-SSM.png\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\" width=\"480\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\n    </td>\n  </tr>\n  </tbody>\n  </table>\n  <!--[if mso]></div><![endif]-->\n  <!--[if IE]></div><![endif]-->\n</body>\n\n</html>\n', '\"{\\\"design\\\":{\\\"counters\\\":{\\\"u_column\\\":1,\\\"u_row\\\":1,\\\"u_content_heading\\\":1,\\\"u_content_image\\\":1},\\\"body\\\":{\\\"id\\\":\\\"DeB-8JHnH6\\\",\\\"rows\\\":[{\\\"id\\\":\\\"qVIfUbYfqC\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"6UKQwWHIsr\\\",\\\"contents\\\":[{\\\"id\\\":\\\"mnZVRfl522\\\",\\\"type\\\":\\\"heading\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"headingType\\\":\\\"h1\\\",\\\"fontSize\\\":\\\"22px\\\",\\\"textAlign\\\":\\\"left\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_heading_1\\\",\\\"htmlClassNames\\\":\\\"u_content_heading\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"Test:{{pswrsacc}}\\\"}},{\\\"id\\\":\\\"cqMfl2V4rZ\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695807737388-SSM.png\\\",\\\"width\\\":1003,\\\"height\\\":706},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_1\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_1\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_1\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"headers\\\":[],\\\"footers\\\":[],\\\"values\\\":{\\\"popupPosition\\\":\\\"center\\\",\\\"popupWidth\\\":\\\"600px\\\",\\\"popupHeight\\\":\\\"auto\\\",\\\"borderRadius\\\":\\\"10px\\\",\\\"contentAlign\\\":\\\"center\\\",\\\"contentVerticalAlign\\\":\\\"center\\\",\\\"contentWidth\\\":\\\"500px\\\",\\\"fontFamily\\\":{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\"},\\\"textColor\\\":\\\"#000000\\\",\\\"popupBackgroundColor\\\":\\\"#FFFFFF\\\",\\\"popupBackgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"cover\\\",\\\"position\\\":\\\"center\\\"},\\\"popupOverlay_backgroundColor\\\":\\\"rgba(0, 0, 0, 0.1)\\\",\\\"popupCloseButton_position\\\":\\\"top-right\\\",\\\"popupCloseButton_backgroundColor\\\":\\\"#DDDDDD\\\",\\\"popupCloseButton_iconColor\\\":\\\"#000000\\\",\\\"popupCloseButton_borderRadius\\\":\\\"0px\\\",\\\"popupCloseButton_margin\\\":\\\"0px\\\",\\\"popupCloseButton_action\\\":{\\\"name\\\":\\\"close_popup\\\",\\\"attrs\\\":{\\\"onClick\\\":\\\"document.querySelector(\'.u-popup-container\').style.display = \'none\';\\\"}},\\\"backgroundColor\\\":\\\"#e7e7e7\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"preheaderText\\\":\\\"\\\",\\\"linkStyle\\\":{\\\"body\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_body\\\",\\\"htmlClassNames\\\":\\\"u_body\\\"}}},\\\"schemaVersion\\\":16},\\\"chunks\\\":{\\\"css\\\":\\\"@media only screen and (min-width: 520px) {\\\\n  .u-row {\\\\n    width: 500px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 500px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 520px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n  .no-stack .u-col {\\\\n    min-width: 0 !important;\\\\n    display: table-cell !important;\\\\n  }\\\\n\\\\n  .no-stack .u-col-100 {\\\\n    width: 100% !important;\\\\n  }\\\\n\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\np {\\\\n  margin: 0;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\n@media (min-width: 0px) {\\\\n  .hide-default__display-block {\\\\n    display: block !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n\\\\n  .hide-default__display-table {\\\\n    display: table !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n}\\\\n\\\\n@media (max-width: 480px) {\\\\n  .hide-mobile {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) and (max-width: 768px) {\\\\n  .hide-tablet {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) {\\\\n  .hide-desktop {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\ntable, td { color: #000000; } #u_body a { color: #0000ee; text-decoration: underline; }\\\",\\\"js\\\":\\\"\\\",\\\"tags\\\":[],\\\"fonts\\\":[{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\",\\\"url\\\":\\\"\\\",\\\"defaultFont\\\":true}],\\\"body\\\":\\\"\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table id=\\\\\\\"u_body\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #e7e7e7;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_1\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:500px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"500\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_1\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_heading_1\\\\\\\" class=\\\\\\\"u_content_heading\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <h1 class=\\\\\\\"v-color v-text-align v-line-height v-font-size v-font-weight\\\\\\\" style=\\\\\\\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\\\\\\\">Test:{{pswrsacc}}</h1>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_image_1\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695807737388-SSM.png\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\\\\\\\" width=\\\\\\\"480\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\"},\\\"html\\\":\\\"<!DOCTYPE HTML PUBLIC \\\\\\\"-//W3C//DTD XHTML 1.0 Transitional //EN\\\\\\\" \\\\\\\"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\\\\\\\">\\\\n<html xmlns=\\\\\\\"http://www.w3.org/1999/xhtml\\\\\\\" xmlns:v=\\\\\\\"urn:schemas-microsoft-com:vml\\\\\\\" xmlns:o=\\\\\\\"urn:schemas-microsoft-com:office:office\\\\\\\">\\\\n<head>\\\\n<!--[if gte mso 9]>\\\\n<xml>\\\\n  <o:OfficeDocumentSettings>\\\\n    <o:AllowPNG/>\\\\n    <o:PixelsPerInch>96</o:PixelsPerInch>\\\\n  </o:OfficeDocumentSettings>\\\\n</xml>\\\\n<![endif]-->\\\\n  <meta http-equiv=\\\\\\\"Content-Type\\\\\\\" content=\\\\\\\"text/html; charset=UTF-8\\\\\\\">\\\\n  <meta name=\\\\\\\"viewport\\\\\\\" content=\\\\\\\"width=device-width, initial-scale=1.0\\\\\\\">\\\\n  <meta name=\\\\\\\"x-apple-disable-message-reformatting\\\\\\\">\\\\n  <!--[if !mso]><!--><meta http-equiv=\\\\\\\"X-UA-Compatible\\\\\\\" content=\\\\\\\"IE=edge\\\\\\\"><!--<![endif]-->\\\\n  <title></title>\\\\n  \\\\n    <style type=\\\\\\\"text/css\\\\\\\">\\\\n      @media only screen and (min-width: 520px) {\\\\n  .u-row {\\\\n    width: 500px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 500px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 520px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\ntable, td { color: #000000; } </style>\\\\n  \\\\n  \\\\n\\\\n</head>\\\\n\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #e7e7e7;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #e7e7e7;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #e7e7e7;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 500px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:500px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"500\\\\\\\" style=\\\\\\\"width: 500px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 500px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <h1 style=\\\\\\\"margin: 0px; line-height: 140%; text-align: left; word-wrap: break-word; font-size: 22px; font-weight: 400;\\\\\\\">Test:{{pswrsacc}}</h1>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695807737388-SSM.png\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 480px;\\\\\\\" width=\\\\\\\"480\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\\n</html>\\\\n\\\",\\\"amp\\\":{\\\"enabled\\\":false,\\\"format\\\":\\\"AMP4EMAIL\\\",\\\"validation\\\":{\\\"status\\\":\\\"UNKNOWN\\\",\\\"errors\\\":[]}}}\"', NULL, '', '[{\"field\": \"pswrsacc\"}]', NULL, NULL, '2023-09-27 09:42:34', '2023-09-27 09:42:34');
INSERT INTO `psnotimg` (`id`, `psnotcde`, `psnotchn`, `psmsglng`, `psmsgttl`, `psmsgbdy`, `psmsgobj`, `psmsglst`, `psmsgurl`, `psmsgmta`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(8, 'AIRASIA', 'EMLE', '1', 'It\'s BUY 1 FREE 1', '<!DOCTYPE HTML PUBLIC \"-//W3C//DTD XHTML 1.0 Transitional //EN\" \"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\">\n<html xmlns=\"http://www.w3.org/1999/xhtml\" xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:o=\"urn:schemas-microsoft-com:office:office\">\n<head>\n<!--[if gte mso 9]>\n<xml>\n  <o:OfficeDocumentSettings>\n    <o:AllowPNG/>\n    <o:PixelsPerInch>96</o:PixelsPerInch>\n  </o:OfficeDocumentSettings>\n</xml>\n<![endif]-->\n  <meta http-equiv=\"Content-Type\" content=\"text/html; charset=UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"x-apple-disable-message-reformatting\">\n  <!--[if !mso]><!--><meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\"><!--<![endif]-->\n  <title></title>\n  \n    <style type=\"text/css\">\n      @media only screen and (min-width: 530px) {\n  .u-row {\n    width: 510px !important;\n  }\n  .u-row .u-col {\n    vertical-align: top;\n  }\n\n  .u-row .u-col-50 {\n    width: 255px !important;\n  }\n\n  .u-row .u-col-100 {\n    width: 510px !important;\n  }\n\n}\n\n@media (max-width: 530px) {\n  .u-row-container {\n    max-width: 100% !important;\n    padding-left: 0px !important;\n    padding-right: 0px !important;\n  }\n  .u-row .u-col {\n    min-width: 320px !important;\n    max-width: 100% !important;\n    display: block !important;\n  }\n  .u-row {\n    width: 100% !important;\n  }\n  .u-col {\n    width: 100% !important;\n  }\n  .u-col > div {\n    margin: 0 auto;\n  }\n}\nbody {\n  margin: 0;\n  padding: 0;\n}\n\ntable,\ntr,\ntd {\n  vertical-align: top;\n  border-collapse: collapse;\n}\n\np {\n  margin: 0;\n}\n\n.ie-container table,\n.mso-container table {\n  table-layout: fixed;\n}\n\n* {\n  line-height: inherit;\n}\n\na[x-apple-data-detectors=\'true\'] {\n  color: inherit !important;\n  text-decoration: none !important;\n}\n\ntable, td { color: #000000; } #u_body a { color: #b96ad9; text-decoration: underline; }\n    </style>\n  \n  \n\n<!--[if !mso]><!--><link href=\"https://fonts.googleapis.com/css?family=Lato:400,700\" rel=\"stylesheet\" type=\"text/css\"><!--<![endif]-->\n\n</head>\n\n<body class=\"clean-body u_body\" style=\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #ffffff;color: #000000\">\n  <!--[if IE]><div class=\"ie-container\"><![endif]-->\n  <!--[if mso]><div class=\"mso-container\"><![endif]-->\n  <table id=\"u_body\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #ffffff;width:100%\" cellpadding=\"0\" cellspacing=\"0\">\n  <tbody>\n  <tr style=\"vertical-align: top\">\n    <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\">\n    <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td align=\"center\" style=\"background-color: #ffffff;\"><![endif]-->\n    \n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 140%;\">Hi {{custName}}, this is your sign for a vacation!</p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      <a href=\"https://www.33digitec.com/\" target=\"_blank\">\n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695812985531-H6.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\" width=\"490\"/>\n      </a>\n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"506\" style=\"width: 506px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:2px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816096885-H5.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 506px;\" width=\"506\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"background-color: #f3efef;width: 510px;padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"background-color: #f3efef;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 140%;\">Get the second night FREE when you book</p>\n<p style=\"line-height: 140%;\">a two-night stay at these best selling hotels in</p>\n<p style=\"line-height: 140%;\"><strong>Kuala Lumpur, Phuket &amp; Jakarta.</strong></p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"background-color: #f6f1f0;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"background-color: #f6f1f0;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-size: 14px; line-height: 130%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 130%;\">Promo lasts for 72 hours only so get booking!</p>\n<p style=\"line-height: 130%;\"> </p>\n<p style=\"line-height: 130%;\">Enjoy an extra RM20 OFF with code</p>\n<p style=\"line-height: 130%;\">[<strong>DIGITECB1F1]</strong></p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"background-color: #e9dede;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"background-color: #e9dede;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:8px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-size: 14px; font-weight: 700; color: #ba372a; line-height: 190%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 190%;\"><strong>Booking Period: 28 - 30 Sep 2023</strong></p>\n<p style=\"line-height: 190%;\"><strong>Travel Period: 28 Sep - 31 Dec 2023</strong></p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <!--[if mso]><style>.v-button {background: transparent !important;}</style><![endif]-->\n<div align=\"center\">\n  <!--[if mso]><v:roundrect xmlns:v=\"urn:schemas-microsoft-com:vml\" xmlns:w=\"urn:schemas-microsoft-com:office:word\" href=\"https://www.33digitec.com/\" style=\"height:36px; v-text-anchor:middle; width:112px;\" arcsize=\"47%\"  stroke=\"f\" fillcolor=\"#e03e2d\"><w:anchorlock/><center style=\"color:#FFFFFF;font-family: arial black,AvenirNext-Heavy,avant garde,arial; \"><![endif]-->\n    <a href=\"https://www.33digitec.com/\" target=\"_blank\" class=\"v-button\" style=\"box-sizing: border-box;display: inline-block;text-decoration: none;-webkit-text-size-adjust: none;text-align: center;color: #FFFFFF; background-color: #e03e2d; border-radius: 17px;-webkit-border-radius: 17px; -moz-border-radius: 17px; width:auto; max-width:100%; overflow-wrap: break-word; word-break: break-word; word-wrap:break-word; mso-border-alt: none;border-top-width: 0px; border-top-style: solid; border-top-color: #CCC; border-left-width: 0px; border-left-style: solid; border-left-color: #CCC; border-right-width: 0px; border-right-style: solid; border-right-color: #CCC; border-bottom-width: 0px; border-bottom-style: solid; border-bottom-color: #CCC;font-family: arial black,AvenirNext-Heavy,avant garde,arial; font-size: 13px;\">\n      <span style=\"display:block;padding:10px 20px;line-height:120%;\"><span style=\"line-height: 15.6px;\">Book Now</span></span>\n    </a>\n    <!--[if mso]></center></v:roundrect><![endif]-->\n</div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-size: 26px; line-height: 140%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 140%;\"><strong>FEATURED HOTELS</strong></p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"251\" style=\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-50\" style=\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:14px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816527134-H4.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 227px;\" width=\"227\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n<!--[if (mso)|(IE)]><td align=\"center\" width=\"251\" style=\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-50\" style=\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816237069-H3.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\" width=\"231\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"251\" style=\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-50\" style=\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816246476-H2.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\" width=\"231\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n<!--[if (mso)|(IE)]><td align=\"center\" width=\"251\" style=\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-50\" style=\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816256490-H1.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\" width=\"231\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: transparent\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: transparent;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n<table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\">\n  <tr>\n    <td style=\"padding-right: 0px;padding-left: 0px;\" align=\"center\">\n      \n      <img align=\"center\" border=\"0\" src=\"https://assets.unlayer.com/stock-templates1695816342099-WhatsApp%20Image%202023-09-27%20at%2019.04.34.jpg\" alt=\"\" title=\"\" style=\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\" width=\"490\"/>\n      \n    </td>\n  </tr>\n</table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-family: \'Lato\',sans-serif; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 140%;\">@2023 Thirty Three Digitec Solution Sdn Bhd</p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n  \n  \n<div class=\"u-row-container\" style=\"padding: 0px;background-color: #ffffff\">\n  <div class=\"u-row\" style=\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\">\n    <div style=\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\">\n      <!--[if (mso)|(IE)]><table width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr><td style=\"padding: 0px;background-color: #ffffff;\" align=\"center\"><table cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"width:510px;\"><tr style=\"background-color: transparent;\"><![endif]-->\n      \n<!--[if (mso)|(IE)]><td align=\"center\" width=\"510\" style=\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\" valign=\"top\"><![endif]-->\n<div class=\"u-col u-col-100\" style=\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\">\n  <div style=\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\">\n  <!--[if (!mso)&(!IE)]><!--><div style=\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\"><!--<![endif]-->\n  \n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <div style=\"font-family: inherit; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\">\n    <p style=\"line-height: 140%;\">Click <a rel=\"noopener\" href=\"https://trk.nc.rewards.airasia.com/vtrack?clientid=132273&ul=BAAIAwMBAlxMAEtGWl9DA11eWlxPB0IBdlAJUg9bFwALXE5dVQFRCFIHBwVTSQ==&ml=AA0KAUgJSVYFBgUBSQ==&sl=d0lrTGFqSTd9ZUtBR1saDFccQVwWBUMGRRkFWhRWSgoFH1ELCE1R&pp=0&fl=XUFNQA4WGhBCWhlbVh5GB0NTQV0SSlALRFYXWgcZWgwJHlMNF1ASUQNWW1AMVF1aFlUXSg==&ext=cD11bnN1YnNjcmliZSZtaWQ9NTgzMQ==\" target=\"_blank\">here</a> to unsubscribe from this newsletter.</p>\n  </div>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n<table style=\"font-family:arial,helvetica,sans-serif;\" role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" border=\"0\">\n  <tbody>\n    <tr>\n      <td style=\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\" align=\"left\">\n        \n  <table height=\"0px\" align=\"center\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n    <tbody>\n      <tr style=\"vertical-align: top\">\n        <td style=\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\">\n          <span>&#160;</span>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n      </td>\n    </tr>\n  </tbody>\n</table>\n\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\n  </div>\n</div>\n<!--[if (mso)|(IE)]></td><![endif]-->\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\n    </div>\n  </div>\n  </div>\n  \n\n\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\n    </td>\n  </tr>\n  </tbody>\n  </table>\n  <!--[if mso]></div><![endif]-->\n  <!--[if IE]></div><![endif]-->\n</body>\n\n</html>\n', '\"{\\\"design\\\":{\\\"counters\\\":{\\\"u_column\\\":25,\\\"u_row\\\":17,\\\"u_content_text\\\":8,\\\"u_content_image\\\":18,\\\"u_content_divider\\\":11,\\\"u_content_button\\\":1},\\\"body\\\":{\\\"id\\\":\\\"uFXxgVESqf\\\",\\\"rows\\\":[{\\\"id\\\":\\\"QzhoC-6gIU\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"iYctCpjZRP\\\",\\\"contents\\\":[{\\\"id\\\":\\\"sZMvsKtAAG\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontSize\\\":\\\"14px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_2\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 140%;\\\\\\\">Hi {{custName}}, this is your sign for a vacation!</p>\\\"}},{\\\"id\\\":\\\"P2RYEQbtmC\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695812985531-H6.jpg\\\",\\\"width\\\":1080,\\\"height\\\":149},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"https://www.33digitec.com/\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_1\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_1\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_1\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"6oxNQnNH6Y\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"BoDroDTYk0\\\",\\\"contents\\\":[{\\\"id\\\":\\\"pnt33gtOV3\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"2px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816096885-H5.jpg\\\",\\\"width\\\":996,\\\"height\\\":996},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_12\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"2px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"2px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"2px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"2px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_18\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_13\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"gRxpmm9MGb\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"JURzHL59Jd\\\",\\\"contents\\\":[{\\\"id\\\":\\\"e5Wkh45lHZ\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontSize\\\":\\\"14px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_3\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 140%;\\\\\\\">Get the second night FREE when you book</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\">a two-night stay at these best selling hotels in</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>Kuala Lumpur, Phuket &amp; Jakarta.</strong></p>\\\"}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"#f3efef\\\",\\\"padding\\\":\\\"3px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"0px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"0px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"0px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"0px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_3\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_3\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"MKz1D4JD84\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"UmZrndjm9w\\\",\\\"contents\\\":[{\\\"id\\\":\\\"DRqe7qWLSU\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_6\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"2AzJHD39_c\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontSize\\\":\\\"14px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"130%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true,\\\"body\\\":false},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_4\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 130%;\\\\\\\">Promo lasts for 72 hours only so get booking!</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\"> </p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">Enjoy an extra RM20 OFF with code</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">[<strong>DIGITECB1F1]</strong></p>\\\"}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"#f6f1f0\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_4\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_4\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"GvSE_NAYRF\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"rdP5Uz0mga\\\",\\\"contents\\\":[{\\\"id\\\":\\\"DyBc6wjz0N\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"8px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontWeight\\\":700,\\\"fontSize\\\":\\\"14px\\\",\\\"color\\\":\\\"#ba372a\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"190%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#ba372a\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true,\\\"body\\\":false},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_5\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Booking Period: 28 - 30 Sep 2023</strong></p>\\\\n<p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Travel Period: 28 Sep - 31 Dec 2023</strong></p>\\\"}},{\\\"id\\\":\\\"s4gnXJMGDq\\\",\\\"type\\\":\\\"button\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"href\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"https://www.33digitec.com/\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"buttonColors\\\":{\\\"color\\\":\\\"#FFFFFF\\\",\\\"backgroundColor\\\":\\\"#e03e2d\\\",\\\"hoverColor\\\":\\\"#FFFFFF\\\",\\\"hoverBackgroundColor\\\":\\\"#3AAEE0\\\"},\\\"size\\\":{\\\"autoWidth\\\":true,\\\"width\\\":\\\"100%\\\"},\\\"fontFamily\\\":{\\\"label\\\":\\\"Arial Black\\\",\\\"value\\\":\\\"arial black,AvenirNext-Heavy,avant garde,arial\\\",\\\"url\\\":\\\"\\\",\\\"defaultFont\\\":true},\\\"fontSize\\\":\\\"13px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"120%\\\",\\\"padding\\\":\\\"10px 20px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"0px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"0px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"0px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"0px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"17px\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_button_1\\\",\\\"htmlClassNames\\\":\\\"u_content_button\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<span style=\\\\\\\"line-height: 15.6px;\\\\\\\">Book Now</span>\\\",\\\"calculatedWidth\\\":112,\\\"calculatedHeight\\\":36}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"#e9dede\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_5\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_5\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"Esx6WxpU6v\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"QS_ODKdYv0\\\",\\\"contents\\\":[{\\\"id\\\":\\\"inLMcfoZuC\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_1\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"sEvC9bfWiH\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontSize\\\":\\\"26px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_6\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>FEATURED HOTELS</strong></p>\\\"}},{\\\"id\\\":\\\"d6Nx-fYIQU\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_10\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_6\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_6\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"OX7lt_aJgq\\\",\\\"cells\\\":[1,1],\\\"columns\\\":[{\\\"id\\\":\\\"lcZnGNYWvQ\\\",\\\"contents\\\":[{\\\"id\\\":\\\"mQCtgAhxiF\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"14px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816527134-H4.jpg\\\",\\\"width\\\":466,\\\"height\\\":756,\\\"autoWidth\\\":true,\\\"maxWidth\\\":\\\"100%\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_13\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"2px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"2px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"2px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"2px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_21\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}},{\\\"id\\\":\\\"fg3IOPSUKF\\\",\\\"contents\\\":[{\\\"id\\\":\\\"C6kJu0kawK\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"12px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816237069-H3.jpg\\\",\\\"width\\\":481,\\\"height\\\":766},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_14\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"2px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"2px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"2px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"2px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_22\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_15\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"DUEzwDc8qH\\\",\\\"cells\\\":[1,1],\\\"columns\\\":[{\\\"id\\\":\\\"oYmSSMVFQD\\\",\\\"contents\\\":[{\\\"id\\\":\\\"o2rvNr-t3U\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"12px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816246476-H2.jpg\\\",\\\"width\\\":475,\\\"height\\\":760},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_15\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"2px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"2px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"2px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"2px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_23\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}},{\\\"id\\\":\\\"uIg3aKR9TQ\\\",\\\"contents\\\":[{\\\"id\\\":\\\"MDzblXUeI7\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"12px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816256490-H1.jpg\\\",\\\"width\\\":467,\\\"height\\\":738},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_16\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"2px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#CCC\\\",\\\"borderLeftWidth\\\":\\\"2px\\\",\\\"borderLeftStyle\\\":\\\"solid\\\",\\\"borderLeftColor\\\":\\\"#CCC\\\",\\\"borderRightWidth\\\":\\\"2px\\\",\\\"borderRightStyle\\\":\\\"solid\\\",\\\"borderRightColor\\\":\\\"#CCC\\\",\\\"borderBottomWidth\\\":\\\"2px\\\",\\\"borderBottomStyle\\\":\\\"solid\\\",\\\"borderBottomColor\\\":\\\"#CCC\\\"},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_24\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_16\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"eEsBB-eyII\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"qSGvVKnVCO\\\",\\\"contents\\\":[{\\\"id\\\":\\\"DXOtxSvxpw\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_9\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"WF-c1FaUJ4\\\",\\\"type\\\":\\\"image\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"src\\\":{\\\"url\\\":\\\"https://assets.unlayer.com/stock-templates1695816342099-WhatsApp%20Image%202023-09-27%20at%2019.04.34.jpg\\\",\\\"width\\\":992,\\\"height\\\":325},\\\"textAlign\\\":\\\"center\\\",\\\"altText\\\":\\\"\\\",\\\"action\\\":{\\\"name\\\":\\\"web\\\",\\\"attrs\\\":{\\\"href\\\":\\\"{{href}}\\\",\\\"target\\\":\\\"{{target}}\\\"},\\\"values\\\":{\\\"href\\\":\\\"\\\",\\\"target\\\":\\\"_blank\\\"}},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_image_17\\\",\\\"htmlClassNames\\\":\\\"u_content_image\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"0ZzVdhGsLC\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_11\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_25\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_17\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"y4K84SXVbF\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"BeC7kXcolE\\\",\\\"contents\\\":[{\\\"id\\\":\\\"b-VcSqH_rG\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontFamily\\\":{\\\"label\\\":\\\"Lato\\\",\\\"value\\\":\\\"\'Lato\',sans-serif\\\",\\\"url\\\":\\\"https://fonts.googleapis.com/css?family=Lato:400,700\\\",\\\"defaultFont\\\":true,\\\"weights\\\":[400,700]},\\\"fontSize\\\":\\\"11px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_7\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 140%;\\\\\\\">@2023 Thirty Three Digitec Solution Sdn Bhd</p>\\\"}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_12\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_10\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}},{\\\"id\\\":\\\"HmOAqsGzUi\\\",\\\"cells\\\":[1],\\\"columns\\\":[{\\\"id\\\":\\\"vvaLEBLuHj\\\",\\\"contents\\\":[{\\\"id\\\":\\\"mw-WGpwsAO\\\",\\\"type\\\":\\\"text\\\",\\\"values\\\":{\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"fontFamily\\\":{\\\"label\\\":\\\"Global Font\\\",\\\"value\\\":\\\"inherit\\\"},\\\"fontSize\\\":\\\"11px\\\",\\\"textAlign\\\":\\\"center\\\",\\\"lineHeight\\\":\\\"140%\\\",\\\"linkStyle\\\":{\\\"inherit\\\":true,\\\"linkColor\\\":\\\"#0000ee\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true},\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_text_8\\\",\\\"htmlClassNames\\\":\\\"u_content_text\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true,\\\"text\\\":\\\"<p style=\\\\\\\"line-height: 140%;\\\\\\\">Click <a rel=\\\\\\\"noopener\\\\\\\" href=\\\\\\\"https://trk.nc.rewards.airasia.com/vtrack?clientid=132273&ul=BAAIAwMBAlxMAEtGWl9DA11eWlxPB0IBdlAJUg9bFwALXE5dVQFRCFIHBwVTSQ==&ml=AA0KAUgJSVYFBgUBSQ==&sl=d0lrTGFqSTd9ZUtBR1saDFccQVwWBUMGRRkFWhRWSgoFH1ELCE1R&pp=0&fl=XUFNQA4WGhBCWhlbVh5GB0NTQV0SSlALRFYXWgcZWgwJHlMNF1ASUQNWW1AMVF1aFlUXSg==&ext=cD11bnN1YnNjcmliZSZtaWQ9NTgzMQ==\\\\\\\" target=\\\\\\\"_blank\\\\\\\" data-u-link-value=\\\\\\\"eyJuYW1lIjoid2ViIiwiYXR0cnMiOnsiaHJlZiI6Int7aHJlZn19IiwidGFyZ2V0Ijoie3t0YXJnZXR9fSJ9LCJ2YWx1ZXMiOnsiaHJlZiI6Imh0dHBzOi8vdHJrLm5jLnJld2FyZHMuYWlyYXNpYS5jb20vdnRyYWNrP2NsaWVudGlkPTEzMjI3MyZ1bD1CQUFJQXdNQkFseE1BRXRHV2w5REExMWVXbHhQQjBJQmRsQUpVZzliRndBTFhFNWRWUUZSQ0ZJSEJ3VlRTUT09Jm1sPUFBMEtBVWdKU1ZZRkJnVUJTUT09JnNsPWQwbHJUR0ZxU1RkOVpVdEJSMXNhREZjY1FWd1dCVU1HUlJrRldoUldTZ29GSDFFTENFMVImcHA9MCZmbD1YVUZOUUE0V0doQkNXaGxiVmg1R0IwTlRRVjBTU2xBTFJGWVhXZ2NaV2d3SkhsTU5GMUFTVVFOV1cxQU1WRjFhRmxVWFNnPT0mZXh0PWNEMTFibk4xWW5OamNtbGlaU1p0YVdROU5UZ3pNUT09IiwidGFyZ2V0IjoiX2JsYW5rIn19\\\\\\\">here</a> to unsubscribe from this newsletter.</p>\\\"}},{\\\"id\\\":\\\"8dsha-ZniH\\\",\\\"type\\\":\\\"divider\\\",\\\"values\\\":{\\\"width\\\":\\\"100%\\\",\\\"border\\\":{\\\"borderTopWidth\\\":\\\"1px\\\",\\\"borderTopStyle\\\":\\\"solid\\\",\\\"borderTopColor\\\":\\\"#BBBBBB\\\"},\\\"textAlign\\\":\\\"center\\\",\\\"containerPadding\\\":\\\"10px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"displayCondition\\\":null,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_content_divider_8\\\",\\\"htmlClassNames\\\":\\\"u_content_divider\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"values\\\":{\\\"backgroundColor\\\":\\\"\\\",\\\"padding\\\":\\\"0px\\\",\\\"border\\\":{},\\\"borderRadius\\\":\\\"0px\\\",\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_column_13\\\",\\\"htmlClassNames\\\":\\\"u_column\\\"}}}],\\\"values\\\":{\\\"displayCondition\\\":null,\\\"columns\\\":false,\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"columnsBackgroundColor\\\":\\\"\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"padding\\\":\\\"0px\\\",\\\"anchor\\\":\\\"\\\",\\\"hideDesktop\\\":false,\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_row_11\\\",\\\"htmlClassNames\\\":\\\"u_row\\\"},\\\"selectable\\\":true,\\\"draggable\\\":true,\\\"duplicatable\\\":true,\\\"deletable\\\":true,\\\"hideable\\\":true}}],\\\"headers\\\":[],\\\"footers\\\":[],\\\"values\\\":{\\\"popupPosition\\\":\\\"center\\\",\\\"popupWidth\\\":\\\"600px\\\",\\\"popupHeight\\\":\\\"auto\\\",\\\"borderRadius\\\":\\\"10px\\\",\\\"contentAlign\\\":\\\"center\\\",\\\"contentVerticalAlign\\\":\\\"center\\\",\\\"contentWidth\\\":510,\\\"fontFamily\\\":{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\"},\\\"textColor\\\":\\\"#000000\\\",\\\"popupBackgroundColor\\\":\\\"#FFFFFF\\\",\\\"popupBackgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"cover\\\",\\\"position\\\":\\\"center\\\"},\\\"popupOverlay_backgroundColor\\\":\\\"rgba(0, 0, 0, 0.1)\\\",\\\"popupCloseButton_position\\\":\\\"top-right\\\",\\\"popupCloseButton_backgroundColor\\\":\\\"#DDDDDD\\\",\\\"popupCloseButton_iconColor\\\":\\\"#000000\\\",\\\"popupCloseButton_borderRadius\\\":\\\"0px\\\",\\\"popupCloseButton_margin\\\":\\\"0px\\\",\\\"popupCloseButton_action\\\":{\\\"name\\\":\\\"close_popup\\\",\\\"attrs\\\":{\\\"onClick\\\":\\\"document.querySelector(\'.u-popup-container\').style.display = \'none\';\\\"}},\\\"backgroundColor\\\":\\\"#ffffff\\\",\\\"backgroundImage\\\":{\\\"url\\\":\\\"\\\",\\\"fullWidth\\\":true,\\\"repeat\\\":\\\"no-repeat\\\",\\\"size\\\":\\\"custom\\\",\\\"position\\\":\\\"center\\\"},\\\"preheaderText\\\":\\\"\\\",\\\"linkStyle\\\":{\\\"body\\\":true,\\\"linkColor\\\":\\\"#b96ad9\\\",\\\"linkHoverColor\\\":\\\"#0000ee\\\",\\\"linkUnderline\\\":true,\\\"linkHoverUnderline\\\":true,\\\"inherit\\\":false},\\\"_meta\\\":{\\\"htmlID\\\":\\\"u_body\\\",\\\"htmlClassNames\\\":\\\"u_body\\\"}}},\\\"schemaVersion\\\":16},\\\"chunks\\\":{\\\"css\\\":\\\"@media only screen and (min-width: 530px) {\\\\n  .u-row {\\\\n    width: 510px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-50 {\\\\n    width: 255px !important;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 510px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 530px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n  .no-stack .u-col {\\\\n    min-width: 0 !important;\\\\n    display: table-cell !important;\\\\n  }\\\\n\\\\n  .no-stack .u-col-50 {\\\\n    width: 50% !important;\\\\n  }\\\\n\\\\n  .no-stack .u-col-100 {\\\\n    width: 100% !important;\\\\n  }\\\\n\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\np {\\\\n  margin: 0;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\n@media (min-width: 0px) {\\\\n  .hide-default__display-block {\\\\n    display: block !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n\\\\n  .hide-default__display-table {\\\\n    display: table !important;\\\\n    mso-hide: unset !important;\\\\n  }\\\\n}\\\\n\\\\n@media (max-width: 480px) {\\\\n  .hide-mobile {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) and (max-width: 768px) {\\\\n  .hide-tablet {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\n\\\\n@media (min-width: 481px) {\\\\n  .hide-desktop {\\\\n    max-height: 0px;\\\\n    overflow: hidden;\\\\n    display: none !important;\\\\n  }\\\\n}\\\\ntable, td { color: #000000; } #u_body a { color: #b96ad9; text-decoration: underline; }\\\",\\\"js\\\":\\\"\\\",\\\"tags\\\":[],\\\"fonts\\\":[{\\\"label\\\":\\\"Arial\\\",\\\"value\\\":\\\"arial,helvetica,sans-serif\\\",\\\"url\\\":\\\"\\\",\\\"defaultFont\\\":true},{\\\"label\\\":\\\"Arial Black\\\",\\\"value\\\":\\\"arial black,AvenirNext-Heavy,avant garde,arial\\\",\\\"url\\\":\\\"\\\",\\\"defaultFont\\\":true},{\\\"label\\\":\\\"Lato\\\",\\\"value\\\":\\\"\'Lato\',sans-serif\\\",\\\"url\\\":\\\"https://fonts.googleapis.com/css?family=Lato:400,700\\\",\\\"defaultFont\\\":true,\\\"weights\\\":[400,700]},{\\\"label\\\":\\\"Global Font\\\",\\\"value\\\":\\\"inherit\\\"}],\\\"body\\\":\\\"\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #ffffff;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table id=\\\\\\\"u_body\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #ffffff;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #ffffff;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_1\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_1\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_text_2\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Hi {{custName}}, this is your sign for a vacation!</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_image_1\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      <a href=\\\\\\\"https://www.33digitec.com/\\\\\\\" target=\\\\\\\"_blank\\\\\\\">\\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695812985531-H6.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\\\\\\\" width=\\\\\\\"490\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      </a>\\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_13\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"506\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 506px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_18\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_image_12\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:2px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816096885-H5.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 506px;\\\\\\\" width=\\\\\\\"506\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_3\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #f3efef;width: 510px;padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_3\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #f3efef;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_text_3\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Get the second night FREE when you book</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\">a two-night stay at these best selling hotels in</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>Kuala Lumpur, Phuket &amp; Jakarta.</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_4\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #f6f1f0;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_4\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #f6f1f0;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_divider_6\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_text_4\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-size: 14px; line-height: 130%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 130%;\\\\\\\">Promo lasts for 72 hours only so get booking!</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\"> </p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">Enjoy an extra RM20 OFF with code</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">[<strong>DIGITECB1F1]</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_5\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #e9dede;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_5\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"background-color: #e9dede;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_text_5\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:8px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-size: 14px; font-weight: 700; color: #ba372a; line-height: 190%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Booking Period: 28 - 30 Sep 2023</strong></p>\\\\n<p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Travel Period: 28 Sep - 31 Dec 2023</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_button_1\\\\\\\" class=\\\\\\\"u_content_button\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <!--[if mso]><style>.v-button {background: transparent !important;}</style><![endif]-->\\\\n<div class=\\\\\\\"v-text-align\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n  <!--[if mso]><v:roundrect xmlns:v=\\\\\\\"urn:schemas-microsoft-com:vml\\\\\\\" xmlns:w=\\\\\\\"urn:schemas-microsoft-com:office:word\\\\\\\" href=\\\\\\\"https://www.33digitec.com/\\\\\\\" style=\\\\\\\"height:36px; v-text-anchor:middle; width:112px;\\\\\\\" arcsize=\\\\\\\"47%\\\\\\\"  stroke=\\\\\\\"f\\\\\\\" fillcolor=\\\\\\\"#e03e2d\\\\\\\"><w:anchorlock/><center style=\\\\\\\"color:#FFFFFF;font-family: arial black,AvenirNext-Heavy,avant garde,arial; \\\\\\\"><![endif]-->\\\\n    <a href=\\\\\\\"https://www.33digitec.com/\\\\\\\" target=\\\\\\\"_blank\\\\\\\" class=\\\\\\\"v-button v-size-width v-button-colors v-border v-border-radius v-font-family v-font-size v-font-weight\\\\\\\" style=\\\\\\\"box-sizing: border-box;display: inline-block;text-decoration: none;-webkit-text-size-adjust: none;text-align: center;color: #FFFFFF; background-color: #e03e2d; border-radius: 17px;-webkit-border-radius: 17px; -moz-border-radius: 17px; width:auto; max-width:100%; overflow-wrap: break-word; word-break: break-word; word-wrap:break-word; mso-border-alt: none;border-top-width: 0px; border-top-style: solid; border-top-color: #CCC; border-left-width: 0px; border-left-style: solid; border-left-color: #CCC; border-right-width: 0px; border-right-style: solid; border-right-color: #CCC; border-bottom-width: 0px; border-bottom-style: solid; border-bottom-color: #CCC;font-family: arial black,AvenirNext-Heavy,avant garde,arial; font-size: 13px;\\\\\\\">\\\\n      <span class=\\\\\\\"v-line-height v-padding\\\\\\\" style=\\\\\\\"display:block;padding:10px 20px;line-height:120%;\\\\\\\"><span style=\\\\\\\"line-height: 15.6px;\\\\\\\">Book Now</span></span>\\\\n    </a>\\\\n    <!--[if mso]></center></v:roundrect><![endif]-->\\\\n</div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_6\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_6\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_divider_1\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_text_6\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-size: 26px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>FEATURED HOTELS</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_divider_10\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_15\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_21\\\\\\\" class=\\\\\\\"u-col u-col-50 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_image_13\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:14px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816527134-H4.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 227px;\\\\\\\" width=\\\\\\\"227\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_22\\\\\\\" class=\\\\\\\"u-col u-col-50 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_image_14\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816237069-H3.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_16\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_23\\\\\\\" class=\\\\\\\"u-col u-col-50 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_image_15\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816246476-H2.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_24\\\\\\\" class=\\\\\\\"u-col u-col-50 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_image_16\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816256490-H1.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_17\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_25\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_divider_9\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_image_17\\\\\\\" class=\\\\\\\"u_content_image\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td class=\\\\\\\"v-text-align\\\\\\\" style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816342099-WhatsApp%20Image%202023-09-27%20at%2019.04.34.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\\\\\\\" width=\\\\\\\"490\\\\\\\" class=\\\\\\\"v-src-width v-src-max-width\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_divider_11\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_10\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_12\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_text_7\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-family: \'Lato\',sans-serif; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">@2023 Thirty Three Digitec Solution Sdn Bhd</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div id=\\\\\\\"u_row_11\\\\\\\" class=\\\\\\\"u-row-container u_row v-row-padding--vertical v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div class=\\\\\\\"v-row-background-image--inner\\\\\\\" style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td class=\\\\\\\"v-row-padding v-row-background-image--outer v-row-background-color\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr class=\\\\\\\"v-row-background-image--inner v-row-columns-background-color-background-color\\\\\\\" style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" class=\\\\\\\"v-col-padding v-col-background-color v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div id=\\\\\\\"u_column_13\\\\\\\" class=\\\\\\\"u-col u-col-100 u_column\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div class=\\\\\\\"v-col-background-color v-col-border-radius\\\\\\\" style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div class=\\\\\\\"v-col-padding v-col-border v-col-border-radius\\\\\\\" style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table id=\\\\\\\"u_content_text_8\\\\\\\" class=\\\\\\\"u_content_text\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div class=\\\\\\\"v-color v-text-align v-line-height v-font-weight v-font-family v-font-size\\\\\\\" style=\\\\\\\"font-family: inherit; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Click <a rel=\\\\\\\"noopener\\\\\\\" href=\\\\\\\"https://trk.nc.rewards.airasia.com/vtrack?clientid=132273&ul=BAAIAwMBAlxMAEtGWl9DA11eWlxPB0IBdlAJUg9bFwALXE5dVQFRCFIHBwVTSQ==&ml=AA0KAUgJSVYFBgUBSQ==&sl=d0lrTGFqSTd9ZUtBR1saDFccQVwWBUMGRRkFWhRWSgoFH1ELCE1R&pp=0&fl=XUFNQA4WGhBCWhlbVh5GB0NTQV0SSlALRFYXWgcZWgwJHlMNF1ASUQNWW1AMVF1aFlUXSg==&ext=cD11bnN1YnNjcmliZSZtaWQ9NTgzMQ==\\\\\\\" target=\\\\\\\"_blank\\\\\\\" data-u-link-value=\\\\\\\"eyJuYW1lIjoid2ViIiwiYXR0cnMiOnsiaHJlZiI6Int7aHJlZn19IiwidGFyZ2V0Ijoie3t0YXJnZXR9fSJ9LCJ2YWx1ZXMiOnsiaHJlZiI6Imh0dHBzOi8vdHJrLm5jLnJld2FyZHMuYWlyYXNpYS5jb20vdnRyYWNrP2NsaWVudGlkPTEzMjI3MyZ1bD1CQUFJQXdNQkFseE1BRXRHV2w5REExMWVXbHhQQjBJQmRsQUpVZzliRndBTFhFNWRWUUZSQ0ZJSEJ3VlRTUT09Jm1sPUFBMEtBVWdKU1ZZRkJnVUJTUT09JnNsPWQwbHJUR0ZxU1RkOVpVdEJSMXNhREZjY1FWd1dCVU1HUlJrRldoUldTZ29GSDFFTENFMVImcHA9MCZmbD1YVUZOUUE0V0doQkNXaGxiVmg1R0IwTlRRVjBTU2xBTFJGWVhXZ2NaV2d3SkhsTU5GMUFTVVFOV1cxQU1WRjFhRmxVWFNnPT0mZXh0PWNEMTFibk4xWW5OamNtbGlaU1p0YVdROU5UZ3pNUT09IiwidGFyZ2V0IjoiX2JsYW5rIn19\\\\\\\">here</a> to unsubscribe from this newsletter.</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table id=\\\\\\\"u_content_divider_8\\\\\\\" class=\\\\\\\"u_content_divider\\\\\\\" style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td class=\\\\\\\"v-container-padding-padding\\\\\\\" style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\"},\\\"html\\\":\\\"<!DOCTYPE HTML PUBLIC \\\\\\\"-//W3C//DTD XHTML 1.0 Transitional //EN\\\\\\\" \\\\\\\"http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd\\\\\\\">\\\\n<html xmlns=\\\\\\\"http://www.w3.org/1999/xhtml\\\\\\\" xmlns:v=\\\\\\\"urn:schemas-microsoft-com:vml\\\\\\\" xmlns:o=\\\\\\\"urn:schemas-microsoft-com:office:office\\\\\\\">\\\\n<head>\\\\n<!--[if gte mso 9]>\\\\n<xml>\\\\n  <o:OfficeDocumentSettings>\\\\n    <o:AllowPNG/>\\\\n    <o:PixelsPerInch>96</o:PixelsPerInch>\\\\n  </o:OfficeDocumentSettings>\\\\n</xml>\\\\n<![endif]-->\\\\n  <meta http-equiv=\\\\\\\"Content-Type\\\\\\\" content=\\\\\\\"text/html; charset=UTF-8\\\\\\\">\\\\n  <meta name=\\\\\\\"viewport\\\\\\\" content=\\\\\\\"width=device-width, initial-scale=1.0\\\\\\\">\\\\n  <meta name=\\\\\\\"x-apple-disable-message-reformatting\\\\\\\">\\\\n  <!--[if !mso]><!--><meta http-equiv=\\\\\\\"X-UA-Compatible\\\\\\\" content=\\\\\\\"IE=edge\\\\\\\"><!--<![endif]-->\\\\n  <title></title>\\\\n  \\\\n    <style type=\\\\\\\"text/css\\\\\\\">\\\\n      @media only screen and (min-width: 530px) {\\\\n  .u-row {\\\\n    width: 510px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    vertical-align: top;\\\\n  }\\\\n\\\\n  .u-row .u-col-50 {\\\\n    width: 255px !important;\\\\n  }\\\\n\\\\n  .u-row .u-col-100 {\\\\n    width: 510px !important;\\\\n  }\\\\n\\\\n}\\\\n\\\\n@media (max-width: 530px) {\\\\n  .u-row-container {\\\\n    max-width: 100% !important;\\\\n    padding-left: 0px !important;\\\\n    padding-right: 0px !important;\\\\n  }\\\\n  .u-row .u-col {\\\\n    min-width: 320px !important;\\\\n    max-width: 100% !important;\\\\n    display: block !important;\\\\n  }\\\\n  .u-row {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col {\\\\n    width: 100% !important;\\\\n  }\\\\n  .u-col > div {\\\\n    margin: 0 auto;\\\\n  }\\\\n}\\\\nbody {\\\\n  margin: 0;\\\\n  padding: 0;\\\\n}\\\\n\\\\ntable,\\\\ntr,\\\\ntd {\\\\n  vertical-align: top;\\\\n  border-collapse: collapse;\\\\n}\\\\n\\\\np {\\\\n  margin: 0;\\\\n}\\\\n\\\\n.ie-container table,\\\\n.mso-container table {\\\\n  table-layout: fixed;\\\\n}\\\\n\\\\n* {\\\\n  line-height: inherit;\\\\n}\\\\n\\\\na[x-apple-data-detectors=\'true\'] {\\\\n  color: inherit !important;\\\\n  text-decoration: none !important;\\\\n}\\\\n\\\\ntable, td { color: #000000; } #u_body a { color: #b96ad9; text-decoration: underline; }\\\\n    </style>\\\\n  \\\\n  \\\\n\\\\n<!--[if !mso]><!--><link href=\\\\\\\"https://fonts.googleapis.com/css?family=Lato:400,700\\\\\\\" rel=\\\\\\\"stylesheet\\\\\\\" type=\\\\\\\"text/css\\\\\\\"><!--<![endif]-->\\\\n\\\\n</head>\\\\n\\\\n<body class=\\\\\\\"clean-body u_body\\\\\\\" style=\\\\\\\"margin: 0;padding: 0;-webkit-text-size-adjust: 100%;background-color: #ffffff;color: #000000\\\\\\\">\\\\n  <!--[if IE]><div class=\\\\\\\"ie-container\\\\\\\"><![endif]-->\\\\n  <!--[if mso]><div class=\\\\\\\"mso-container\\\\\\\"><![endif]-->\\\\n  <table id=\\\\\\\"u_body\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;min-width: 320px;Margin: 0 auto;background-color: #ffffff;width:100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n  <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n    <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top\\\\\\\">\\\\n    <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td align=\\\\\\\"center\\\\\\\" style=\\\\\\\"background-color: #ffffff;\\\\\\\"><![endif]-->\\\\n    \\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Hi {{custName}}, this is your sign for a vacation!</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      <a href=\\\\\\\"https://www.33digitec.com/\\\\\\\" target=\\\\\\\"_blank\\\\\\\">\\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695812985531-H6.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\\\\\\\" width=\\\\\\\"490\\\\\\\"/>\\\\n      </a>\\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"506\\\\\\\" style=\\\\\\\"width: 506px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:2px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816096885-H5.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 506px;\\\\\\\" width=\\\\\\\"506\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"background-color: #f3efef;width: 510px;padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"background-color: #f3efef;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 3px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-size: 14px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Get the second night FREE when you book</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\">a two-night stay at these best selling hotels in</p>\\\\n<p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>Kuala Lumpur, Phuket &amp; Jakarta.</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"background-color: #f6f1f0;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"background-color: #f6f1f0;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-size: 14px; line-height: 130%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 130%;\\\\\\\">Promo lasts for 72 hours only so get booking!</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\"> </p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">Enjoy an extra RM20 OFF with code</p>\\\\n<p style=\\\\\\\"line-height: 130%;\\\\\\\">[<strong>DIGITECB1F1]</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"background-color: #e9dede;width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"background-color: #e9dede;height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:8px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-size: 14px; font-weight: 700; color: #ba372a; line-height: 190%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Booking Period: 28 - 30 Sep 2023</strong></p>\\\\n<p style=\\\\\\\"line-height: 190%;\\\\\\\"><strong>Travel Period: 28 Sep - 31 Dec 2023</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <!--[if mso]><style>.v-button {background: transparent !important;}</style><![endif]-->\\\\n<div align=\\\\\\\"center\\\\\\\">\\\\n  <!--[if mso]><v:roundrect xmlns:v=\\\\\\\"urn:schemas-microsoft-com:vml\\\\\\\" xmlns:w=\\\\\\\"urn:schemas-microsoft-com:office:word\\\\\\\" href=\\\\\\\"https://www.33digitec.com/\\\\\\\" style=\\\\\\\"height:36px; v-text-anchor:middle; width:112px;\\\\\\\" arcsize=\\\\\\\"47%\\\\\\\"  stroke=\\\\\\\"f\\\\\\\" fillcolor=\\\\\\\"#e03e2d\\\\\\\"><w:anchorlock/><center style=\\\\\\\"color:#FFFFFF;font-family: arial black,AvenirNext-Heavy,avant garde,arial; \\\\\\\"><![endif]-->\\\\n    <a href=\\\\\\\"https://www.33digitec.com/\\\\\\\" target=\\\\\\\"_blank\\\\\\\" class=\\\\\\\"v-button\\\\\\\" style=\\\\\\\"box-sizing: border-box;display: inline-block;text-decoration: none;-webkit-text-size-adjust: none;text-align: center;color: #FFFFFF; background-color: #e03e2d; border-radius: 17px;-webkit-border-radius: 17px; -moz-border-radius: 17px; width:auto; max-width:100%; overflow-wrap: break-word; word-break: break-word; word-wrap:break-word; mso-border-alt: none;border-top-width: 0px; border-top-style: solid; border-top-color: #CCC; border-left-width: 0px; border-left-style: solid; border-left-color: #CCC; border-right-width: 0px; border-right-style: solid; border-right-color: #CCC; border-bottom-width: 0px; border-bottom-style: solid; border-bottom-color: #CCC;font-family: arial black,AvenirNext-Heavy,avant garde,arial; font-size: 13px;\\\\\\\">\\\\n      <span style=\\\\\\\"display:block;padding:10px 20px;line-height:120%;\\\\\\\"><span style=\\\\\\\"line-height: 15.6px;\\\\\\\">Book Now</span></span>\\\\n    </a>\\\\n    <!--[if mso]></center></v:roundrect><![endif]-->\\\\n</div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-size: 26px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\"><strong>FEATURED HOTELS</strong></p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-50\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:14px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816527134-H4.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 227px;\\\\\\\" width=\\\\\\\"227\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-50\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816237069-H3.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-50\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816246476-H2.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"251\\\\\\\" style=\\\\\\\"width: 251px;padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-50\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 255px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 2px solid #CCC;border-left: 2px solid #CCC;border-right: 2px solid #CCC;border-bottom: 2px solid #CCC;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:12px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816256490-H1.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 231px;\\\\\\\" width=\\\\\\\"231\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: transparent\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: transparent;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n<table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tr>\\\\n    <td style=\\\\\\\"padding-right: 0px;padding-left: 0px;\\\\\\\" align=\\\\\\\"center\\\\\\\">\\\\n      \\\\n      <img align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" src=\\\\\\\"https://assets.unlayer.com/stock-templates1695816342099-WhatsApp%20Image%202023-09-27%20at%2019.04.34.jpg\\\\\\\" alt=\\\\\\\"\\\\\\\" title=\\\\\\\"\\\\\\\" style=\\\\\\\"outline: none;text-decoration: none;-ms-interpolation-mode: bicubic;clear: both;display: inline-block !important;border: none;height: auto;float: none;width: 100%;max-width: 490px;\\\\\\\" width=\\\\\\\"490\\\\\\\"/>\\\\n      \\\\n    </td>\\\\n  </tr>\\\\n</table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-family: \'Lato\',sans-serif; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">@2023 Thirty Three Digitec Solution Sdn Bhd</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n  \\\\n  \\\\n<div class=\\\\\\\"u-row-container\\\\\\\" style=\\\\\\\"padding: 0px;background-color: #ffffff\\\\\\\">\\\\n  <div class=\\\\\\\"u-row\\\\\\\" style=\\\\\\\"margin: 0 auto;min-width: 320px;max-width: 510px;overflow-wrap: break-word;word-wrap: break-word;word-break: break-word;background-color: transparent;\\\\\\\">\\\\n    <div style=\\\\\\\"border-collapse: collapse;display: table;width: 100%;height: 100%;background-color: transparent;\\\\\\\">\\\\n      <!--[if (mso)|(IE)]><table width=\\\\\\\"100%\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\"><tr><td style=\\\\\\\"padding: 0px;background-color: #ffffff;\\\\\\\" align=\\\\\\\"center\\\\\\\"><table cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" border=\\\\\\\"0\\\\\\\" style=\\\\\\\"width:510px;\\\\\\\"><tr style=\\\\\\\"background-color: transparent;\\\\\\\"><![endif]-->\\\\n      \\\\n<!--[if (mso)|(IE)]><td align=\\\\\\\"center\\\\\\\" width=\\\\\\\"510\\\\\\\" style=\\\\\\\"width: 510px;padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\" valign=\\\\\\\"top\\\\\\\"><![endif]-->\\\\n<div class=\\\\\\\"u-col u-col-100\\\\\\\" style=\\\\\\\"max-width: 320px;min-width: 510px;display: table-cell;vertical-align: top;\\\\\\\">\\\\n  <div style=\\\\\\\"height: 100%;width: 100% !important;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\">\\\\n  <!--[if (!mso)&(!IE)]><!--><div style=\\\\\\\"box-sizing: border-box; height: 100%; padding: 0px;border-top: 0px solid transparent;border-left: 0px solid transparent;border-right: 0px solid transparent;border-bottom: 0px solid transparent;border-radius: 0px;-webkit-border-radius: 0px; -moz-border-radius: 0px;\\\\\\\"><!--<![endif]-->\\\\n  \\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <div style=\\\\\\\"font-family: inherit; font-size: 11px; line-height: 140%; text-align: center; word-wrap: break-word;\\\\\\\">\\\\n    <p style=\\\\\\\"line-height: 140%;\\\\\\\">Click <a rel=\\\\\\\"noopener\\\\\\\" href=\\\\\\\"https://trk.nc.rewards.airasia.com/vtrack?clientid=132273&ul=BAAIAwMBAlxMAEtGWl9DA11eWlxPB0IBdlAJUg9bFwALXE5dVQFRCFIHBwVTSQ==&ml=AA0KAUgJSVYFBgUBSQ==&sl=d0lrTGFqSTd9ZUtBR1saDFccQVwWBUMGRRkFWhRWSgoFH1ELCE1R&pp=0&fl=XUFNQA4WGhBCWhlbVh5GB0NTQV0SSlALRFYXWgcZWgwJHlMNF1ASUQNWW1AMVF1aFlUXSg==&ext=cD11bnN1YnNjcmliZSZtaWQ9NTgzMQ==\\\\\\\" target=\\\\\\\"_blank\\\\\\\">here</a> to unsubscribe from this newsletter.</p>\\\\n  </div>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n<table style=\\\\\\\"font-family:arial,helvetica,sans-serif;\\\\\\\" role=\\\\\\\"presentation\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" border=\\\\\\\"0\\\\\\\">\\\\n  <tbody>\\\\n    <tr>\\\\n      <td style=\\\\\\\"overflow-wrap:break-word;word-break:break-word;padding:10px;font-family:arial,helvetica,sans-serif;\\\\\\\" align=\\\\\\\"left\\\\\\\">\\\\n        \\\\n  <table height=\\\\\\\"0px\\\\\\\" align=\\\\\\\"center\\\\\\\" border=\\\\\\\"0\\\\\\\" cellpadding=\\\\\\\"0\\\\\\\" cellspacing=\\\\\\\"0\\\\\\\" width=\\\\\\\"100%\\\\\\\" style=\\\\\\\"border-collapse: collapse;table-layout: fixed;border-spacing: 0;mso-table-lspace: 0pt;mso-table-rspace: 0pt;vertical-align: top;border-top: 1px solid #BBBBBB;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n    <tbody>\\\\n      <tr style=\\\\\\\"vertical-align: top\\\\\\\">\\\\n        <td style=\\\\\\\"word-break: break-word;border-collapse: collapse !important;vertical-align: top;font-size: 0px;line-height: 0px;mso-line-height-rule: exactly;-ms-text-size-adjust: 100%;-webkit-text-size-adjust: 100%\\\\\\\">\\\\n          <span>&#160;</span>\\\\n        </td>\\\\n      </tr>\\\\n    </tbody>\\\\n  </table>\\\\n\\\\n      </td>\\\\n    </tr>\\\\n  </tbody>\\\\n</table>\\\\n\\\\n  <!--[if (!mso)&(!IE)]><!--></div><!--<![endif]-->\\\\n  </div>\\\\n</div>\\\\n<!--[if (mso)|(IE)]></td><![endif]-->\\\\n      <!--[if (mso)|(IE)]></tr></table></td></tr></table><![endif]-->\\\\n    </div>\\\\n  </div>\\\\n  </div>\\\\n  \\\\n\\\\n\\\\n    <!--[if (mso)|(IE)]></td></tr></table><![endif]-->\\\\n    </td>\\\\n  </tr>\\\\n  </tbody>\\\\n  </table>\\\\n  <!--[if mso]></div><![endif]-->\\\\n  <!--[if IE]></div><![endif]-->\\\\n</body>\\\\n\\\\n</html>\\\\n\\\",\\\"amp\\\":{\\\"enabled\\\":false,\\\"format\\\":\\\"AMP4EMAIL\\\",\\\"validation\\\":{\\\"status\\\":\\\"UNKNOWN\\\",\\\"errors\\\":[]}}}\"', NULL, '', '[{\"field\": \"custName\"}]', NULL, NULL, '2023-09-27 12:21:26', '2023-09-27 12:55:28');
INSERT INTO `psnotimg` (`id`, `psnotcde`, `psnotchn`, `psmsglng`, `psmsgttl`, `psmsgbdy`, `psmsgobj`, `psmsglst`, `psmsgurl`, `psmsgmta`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(9, 'TEST', 'EML', '1', 'Janice Testing', '<p>Hi I am doing testing</p>\n', '\"\"', NULL, '', '[]', NULL, NULL, '2023-10-04 05:42:38', '2023-11-07 06:41:28'),
(10, 'TEST', 'EML', '2', 'cuba cuba', '<p></p>\n', '\"\"', NULL, '', '[]', NULL, NULL, '2023-10-04 05:43:40', '2023-10-04 05:43:40'),
(11, 'WSPONB', 'EML', '3', '测试', '<p>测试</p>\n', '\"\"', NULL, '', '[]', NULL, NULL, '2023-10-11 09:20:51', '2023-10-18 07:07:39'),
(12, 'MEMREG', 'EML', '1', 'Member Registration', 'Hi {{psmbrnme}},\r\n\r\nYour OTP for registration is: {{otp}}', NULL, NULL, '', NULL, NULL, NULL, '2023-10-12 09:47:26', '2023-10-12 09:47:26'),
(13, 'MEMLOG', 'EML', '1', 'Login OTP', 'Hi {{psmbrnme}}, \r\n\r\nThis is your login OTP:\r\n{{otp}}\r\n', NULL, NULL, '', NULL, NULL, NULL, '2023-10-16 15:34:03', '2023-10-16 15:34:03'),
(14, 'TESTONLY', 'EML', '3', '欢迎加入', '<p>{{abc}}{{abc}} 你好，<br></p>\n<p></p>\n<p><br><br></p>\n', '\"\"', NULL, '', '[{\"field\": \"abc\"}]', NULL, NULL, '2023-10-18 07:07:17', '2023-10-18 07:08:06');

-- --------------------------------------------------------

--
-- Table structure for table `psnotipf`
--

CREATE TABLE `psnotipf` (
  `id` int(11) NOT NULL,
  `psnotcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotchn` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotcat` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psnotlds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotist` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psnotisd` datetime DEFAULT CURRENT_TIMESTAMP,
  `psnotlst` datetime DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotipf`
--

INSERT INTO `psnotipf` (`id`, `psnotcde`, `psnotchn`, `psnotcat`, `psnotdsc`, `psnotlds`, `psnotist`, `psnotisd`, `psnotlst`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, '123123', 'PSH', 'TLM', '123123', '', 'Y', '2023-09-12 17:51:30', NULL, NULL, NULL, '2023-09-06 09:11:46', '2023-11-08 03:07:56'),
(2, 'WSPONB', 'EML', 'MKT', 'Workshop Onboarding', '', 'Y', '2023-09-12 17:51:30', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-11-08 03:07:26'),
(3, 'TESTONLY', 'EML', 'MKT', 'Test Only', '', 'Y', '2023-09-18 07:15:59', NULL, NULL, NULL, '2023-09-18 09:16:02', '2023-10-18 07:08:06'),
(4, 'ADMRSTPWD', 'EML', 'MKT', 'Admin Reset Password', '', 'Y', '2023-09-12 17:51:30', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-18 08:45:58'),
(5, 'HTML', 'EMLE', 'MKT', 'Digitec Promotion HTML', '', 'Y', '2023-09-27 03:03:01', NULL, NULL, NULL, '2023-09-27 09:38:55', '2023-11-14 16:39:10'),
(6, 'TESTHTML', 'EMLE', 'MKT', 'TestOnly', '', 'Y', '2023-09-27 03:03:01', NULL, NULL, NULL, '2023-09-27 09:42:34', '2023-09-27 09:42:34'),
(7, 'AIRASIA', 'EMLE', 'MKT', 'AirAsia', '', 'Y', '2023-09-27 12:21:21', NULL, NULL, NULL, '2023-09-27 12:21:26', '2023-09-27 12:55:28'),
(8, 'TEST', 'EML', 'PMT', 'Janice Testing', '', 'Y', '2023-10-03 08:53:22', NULL, NULL, NULL, '2023-10-04 05:42:38', '2023-11-07 06:41:28'),
(9, 'MEMREG', 'EML', 'ONB', 'Member Registration OTP', '', 'Y', '2023-10-16 15:21:32', NULL, NULL, NULL, '2023-10-16 15:21:10', '2023-10-16 15:21:10'),
(10, 'MEMLOG', 'EML', 'SYS', 'Member Login Email OTP', '', 'Y', '2023-10-16 15:33:54', NULL, NULL, NULL, '2023-10-16 15:33:40', '2023-10-16 15:33:40');

-- --------------------------------------------------------

--
-- Table structure for table `psnotmda`
--

CREATE TABLE `psnotmda` (
  `id` int(11) NOT NULL,
  `psmdagrp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'OMS',
  `psmdafld` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmdafle` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmdadsc` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmdadsp` varchar(40) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmdasts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psmdastd` datetime DEFAULT NULL,
  `psmdasrc` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'LIMAU',
  `psmdalrc` datetime DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotmda`
--

INSERT INTO `psnotmda` (`id`, `psmdagrp`, `psmdafld`, `psmdafle`, `psmdadsc`, `psmdadsp`, `psmdasts`, `psmdastd`, `psmdasrc`, `psmdalrc`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'WORKSHOP', 'pswrspnm', 'workshop', 'Workshop PIC Name', 'Workshop PIC Name', 'Y', NULL, 'LIMAU', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-12 00:00:00'),
(2, 'WORKSHOP', 'pswrsacc', 'workshop', 'Activation Code', 'Activation Code', 'Y', NULL, 'LIMAU', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-12 00:00:00'),
(3, 'WORKSHOP', 'pswrsurl', 'workshop', 'Activation URL', 'Activation URL', 'Y', NULL, 'LIMAU', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-12 00:00:00'),
(4, 'WORKSHOP', 'pswrsuid', 'workshop', 'Workshop UID', 'Workshop UID', 'Y', NULL, 'LIMAU', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-12 00:00:00'),
(5, 'WORKSHOP', 'pswrsnme', 'workshop', 'Workshop Name', 'Workshop Name', 'Y', NULL, 'LIMAU', NULL, 'admin', 'admin', '2023-09-12 00:00:00', '2023-09-12 00:00:00'),
(6, 'LIMAU', 'custName', 'customer', 'Customer Name', 'Customer Name', 'Y', '2023-09-25 10:37:20', 'LIMAU', NULL, 'leeck', 'leeck', '2023-09-26 04:52:30', '2023-09-26 04:52:30'),
(7, 'LIMAU', 'custPolNo', 'customer', 'Customer Policy Number', 'Customer Policy Number', 'Y', '2023-09-25 10:37:20', 'LIMAU', NULL, 'leeck', 'leeck', '2023-09-26 04:52:30', '2023-09-26 04:52:30'),
(8, 'LIMAU', 'claimRef', 'claims', 'Claim Reference Number', 'Claim Reference Number', 'Y', '2023-09-25 10:37:20', 'LIMAU', NULL, 'leeck', 'leeck', '2023-09-26 04:52:30', '2023-09-26 04:52:30'),
(9, 'LIMAU', 'claimSubDate', 'claims', 'Claim Submission Date', 'Claim Submission Date', 'Y', '2023-09-25 10:37:20', 'LIMAU', NULL, 'leeck', 'leeck', '2023-09-26 04:52:30', '2023-09-26 04:52:30'),
(11, 'CUS', 'abc', 'prsent', 'Test only', 'Tesrt', 'N', '2023-10-24 06:35:14', 'LIMAU', NULL, 'admin', 'admin', '2023-10-04 07:24:08', '2023-10-24 06:35:14'),
(12, 'OBS', 'psmbrnme', 'psmbrreg', 'Full Name', 'psmbrreg', 'Y', NULL, 'LIMAU', NULL, NULL, NULL, '2023-10-16 15:22:11', '2023-10-16 15:22:11'),
(13, 'OBS', 'otp', 'psmbrreg', 'OTP', 'otp', 'Y', NULL, 'LIMAU', NULL, NULL, NULL, '2023-10-16 15:22:11', '2023-10-16 15:22:11'),
(15, 'CUS', 'pscifnme', 'Customer', 'Customer Name', 'Name', 'Y', '2023-10-25 06:12:29', 'LIMAU', NULL, 'leeck', 'leeck', '2023-10-25 06:25:40', '2023-10-25 06:25:40'),
(16, 'CUS', 'pscifeml', 'Customer', 'Email Address', 'Email', 'N', '2023-10-27 09:27:06', 'LIMAU', NULL, 'leeck', 'admin', '2023-10-25 06:26:10', '2023-10-27 09:27:06');

-- --------------------------------------------------------

--
-- Table structure for table `psnotsch`
--

CREATE TABLE `psnotsch` (
  `id` int(11) NOT NULL,
  `psnotcde` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotsrf` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psnotchn` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psschstd` datetime NOT NULL,
  `psschfrq` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psschfrv` varchar(15) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psschndt` datetime DEFAULT NULL,
  `psschexp` datetime DEFAULT NULL,
  `psschsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psschsdt` datetime DEFAULT NULL,
  `psschlst` datetime DEFAULT NULL,
  `psschind` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'S',
  `psschlsr` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmsgttl` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmsgbdy` mediumtext COLLATE utf8mb4_unicode_ci,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotsch`
--

INSERT INTO `psnotsch` (`id`, `psnotcde`, `psnotsrf`, `psnotchn`, `psschstd`, `psschfrq`, `psschfrv`, `psschndt`, `psschexp`, `psschsts`, `psschsdt`, `psschlst`, `psschind`, `psschlsr`, `psmsgttl`, `psmsgbdy`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, '', '619113f0-a219-4286-8eac-d6e50255c3db', 'EML', '2023-11-15 03:20:59', '', '', '2023-11-15 03:20:59', '2023-11-16 03:16:53', 'Y', NULL, NULL, 'S', '', 'Welcome Onboard', '<p>Hi Janice</p>\n<p>Welcome to LIMAU!</p>\n', '-', '-', '2023-11-15 03:19:16', '2023-11-15 03:19:16');

-- --------------------------------------------------------

--
-- Table structure for table `psnotsgh`
--

CREATE TABLE `psnotsgh` (
  `id` int(11) NOT NULL,
  `pssegcde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssghcde` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssghgrp` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssghncd` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotsgh`
--

INSERT INTO `psnotsgh` (`id`, `pssegcde`, `pssghcde`, `pssghgrp`, `pssghncd`, `createdAt`, `updatedAt`) VALUES
(1, 'ABC', 'b74b0a3a-c710-42b7-8fdb-f8fc5ac92f2b', 'CUS', '', '2023-11-14 03:42:58', '2023-11-14 03:48:30');

-- --------------------------------------------------------

--
-- Table structure for table `psnotsgp`
--

CREATE TABLE `psnotsgp` (
  `id` int(11) NOT NULL,
  `pssegcde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssegdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psseglds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pssegsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotsgp`
--

INSERT INTO `psnotsgp` (`id`, `pssegcde`, `pssegdsc`, `psseglds`, `pssegsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'ABC', 'ABC Testing', 'Janice Testing', 'Y', 'admin', 'admin', '2023-11-14 03:42:58', '2023-11-14 03:48:30');

-- --------------------------------------------------------

--
-- Table structure for table `psnotsgr`
--

CREATE TABLE `psnotsgr` (
  `id` int(11) NOT NULL,
  `pssghcde` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssgrsqn` int(11) NOT NULL,
  `pssgrfld` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssgropr` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssgrval` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pssgrncd` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psnotsgr`
--

INSERT INTO `psnotsgr` (`id`, `pssghcde`, `pssgrsqn`, `pssgrfld`, `pssgropr`, `pssgrval`, `pssgrncd`, `createdAt`, `updatedAt`) VALUES
(1, 'b74b0a3a-c710-42b7-8fdb-f8fc5ac92f2b', 1, 'pscifnme', 'EQ', 'Janice', '', '2023-11-14 03:42:58', '2023-11-14 03:48:30'),
(2, 'b74b0a3a-c710-42b7-8fdb-f8fc5ac92f2b', 2, 'pscifnme', 'EQ', 'Anson', 'OR', '2023-11-14 03:42:58', '2023-11-14 03:48:30');

-- --------------------------------------------------------

--
-- Table structure for table `psntspar`
--

CREATE TABLE `psntspar` (
  `id` int(11) NOT NULL,
  `psnotgrp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psntsman` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psntssts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psntsstd` datetime DEFAULT '2023-11-03 06:31:21',
  `psntsaud` varchar(5) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psntspar`
--

INSERT INTO `psntspar` (`id`, `psnotgrp`, `psntsman`, `psntssts`, `psntsstd`, `psntsaud`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'MKT', 'N', 'Y', '2023-11-03 06:31:21', 'ALL', NULL, 'quintonpyx', '2023-11-16 11:25:07', '2023-11-15 03:19:32'),
(2, 'PMT', 'Y', 'N', '2023-11-14 03:17:44', 'ALL', NULL, 'admin', '2023-11-16 11:25:07', '2023-11-14 03:18:25'),
(3, 'SYS', 'Y', 'N', '2023-11-10 08:31:57', 'MEM', 'admin1', 'admin1', '2023-11-08 08:49:02', '2023-11-10 08:31:57'),
(7, 'TLM', 'N', 'N', '2023-11-15 03:19:47', 'ADM', 'quintonpyx', 'quintonpyx', '2023-11-15 02:59:46', '2023-11-15 03:19:47');

-- --------------------------------------------------------

--
-- Table structure for table `psotppar`
--

CREATE TABLE `psotppar` (
  `id` int(11) NOT NULL,
  `psotptyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psotpdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psotplds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psotpmrq` int(11) DEFAULT '0',
  `psotpint` int(11) NOT NULL DEFAULT '2',
  `psotpsti` int(11) NOT NULL DEFAULT '1',
  `psotpsts` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psotppar`
--

INSERT INTO `psotppar` (`id`, `psotptyp`, `psotpdsc`, `psotplds`, `psotpmrq`, `psotpint`, `psotpsti`, `psotpsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'SMS', 'SMS OTP', '', 10, 2, 1, 'N', 'admin', 'admin', '2022-11-10 00:00:00', '2022-12-07 04:39:37'),
(7, 'EML', 'EMAIL OTP', ' 你好你好你好', 99, 0, 1, 'Y', 'admin', 'admin', '2023-01-09 02:57:07', '2023-01-09 02:58:13');

-- --------------------------------------------------------

--
-- Table structure for table `pspripar`
--

CREATE TABLE `pspripar` (
  `id` int(11) NOT NULL,
  `pspricde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pspridsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psprilds` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pspriamt` decimal(25,5) DEFAULT '0.00000',
  `pspripmt` decimal(25,5) DEFAULT '0.00000',
  `psprists` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psprityp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pspritya` int(11) NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pspripar`
--

INSERT INTO `pspripar` (`id`, `pspricde`, `pspridsc`, `psprilds`, `pspriamt`, `pspripmt`, `psprists`, `psprityp`, `pspritya`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'FREE', 'Free Plan', 'Free Plan', '1.00000', '1.00000', 'Y', 'M', 1, 'leeck', 'admin', '2023-08-07 02:52:53', '2023-11-10 03:37:44');

-- --------------------------------------------------------

--
-- Table structure for table `psrstpwd`
--

CREATE TABLE `psrstpwd` (
  `id` int(11) NOT NULL,
  `psrstuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psrstusr` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psrstgdt` datetime DEFAULT NULL,
  `psrstudt` datetime DEFAULT NULL,
  `psrststs` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pssysann`
--

CREATE TABLE `pssysann` (
  `id` int(11) NOT NULL,
  `psanncde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psannttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psannmsg` text COLLATE utf8mb4_unicode_ci,
  `psanntyp` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psannsts` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psannnot` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psanndat` datetime DEFAULT '2023-02-07 03:38:40',
  `crtuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pssysjob`
--

CREATE TABLE `pssysjob` (
  `id` int(11) NOT NULL,
  `psjobcde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psjobsts` varchar(5) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psjobmsg` text COLLATE utf8mb4_unicode_ci,
  `psjobstd` datetime NOT NULL,
  `psjobend` datetime NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pssysotp`
--

CREATE TABLE `pssysotp` (
  `id` int(11) NOT NULL,
  `psotpreq` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psotpkey` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psotpsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psotprip` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psotpstd` datetime DEFAULT NULL,
  `psotpref` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psotpsid` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pssysvrf`
--

CREATE TABLE `pssysvrf` (
  `id` int(11) NOT NULL,
  `psvrfreq` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvrfind` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psotpstd` datetime DEFAULT NULL,
  `psotpref` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psotptyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'REG',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pssysvrfh`
--

CREATE TABLE `pssysvrfh` (
  `id` int(11) NOT NULL,
  `psvrfreq` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvrfind` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psotpstd` datetime DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pstblmas`
--

CREATE TABLE `pstblmas` (
  `id` int(11) NOT NULL,
  `pstblnme` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbltyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstblkey` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbldsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbllds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstblpnt` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psusrprf`
--

CREATE TABLE `psusrprf` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrnam` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusreml` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrpwd` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psusrphn` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrstd` datetime DEFAULT NULL,
  `pspwdatm` int(11) DEFAULT '0',
  `pschgpwd` tinyint(1) DEFAULT '1',
  `pstfacde` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstfarec` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstfaact` tinyint(1) DEFAULT '0',
  `psfstlgn` tinyint(1) DEFAULT '1',
  `psusrals` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psusrrol` varchar(3) COLLATE utf8mb4_unicode_ci DEFAULT 'MBR',
  `psusrsck` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psapptkn` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmsgurd` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psmbrpid` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psredind` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `pscurrom` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psusrprf`
--

INSERT INTO `psusrprf` (`id`, `psusrunm`, `psusrnam`, `psusreml`, `psusrpwd`, `psusrsts`, `psusrtyp`, `psusrphn`, `psusrstd`, `pspwdatm`, `pschgpwd`, `pstfacde`, `pstfarec`, `pstfaact`, `psfstlgn`, `psusrals`, `psusrrol`, `psusrsck`, `psapptkn`, `psmsgurd`, `psmbrpid`, `psmbruid`, `psredind`, `pscurrom`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'admin', 'Admin', 'chiawq@33digitec.com', '$2a$10$VO74y2TxUuMkApXoc3514e3srtYImDBlXMQbWkTv6QuivVJuSm9cC', 'A', 'ADM', '0123456789', '2022-11-30 00:00:00', 0, 0, '', '', 0, 0, 'admin', 'ADM', '', '', '0', '', '', 'Y', '', 'admin', 'admin', '2022-11-30 00:00:00', '2023-11-10 05:33:43');

-- --------------------------------------------------------

--
-- Table structure for table `psusrscb`
--

CREATE TABLE `psusrscb` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `endpoint` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `expirationTime` bigint(20) DEFAULT NULL,
  `auth_key` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `auth_p256dh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psvchtag`
--

CREATE TABLE `psvchtag` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pspolnum` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstagtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstagdat` datetime NOT NULL,
  `pstagrmk` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstagsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `pstagssd` datetime DEFAULT '2023-05-11 08:07:41',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `psvehpar`
--

CREATE TABLE `psvehpar` (
  `id` int(11) NOT NULL,
  `psbdytyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psbdyclr` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psclrcde` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdocfnm` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psvehpar`
--

INSERT INTO `psvehpar` (`id`, `psbdytyp`, `psbdyclr`, `psclrcde`, `psdocfnm`, `createdAt`, `updatedAt`) VALUES
(1, 'SDN', 'BRO', '#4E3030,#A37171', 'c0507d89-4c47-4d7e-abfe-830670130ff4.png', '2023-11-09 07:34:24', '2023-11-09 09:41:47'),
(2, 'SDN', 'BLU', '#17335D,#375074', 'd25d86e4-b9d3-4f9f-aa9d-5e9e91d24654.png', '2023-11-09 07:35:18', '2023-11-09 09:41:40'),
(3, 'SDN', 'GLD', '#A88A20,#F5E5AE,#EAD897', '2aaeba4c-9258-4f6a-9cf6-086316427541.png', '2023-11-09 07:35:40', '2023-11-09 09:41:52'),
(4, 'SDN', 'GRE', '#424242,#858080', 'babf9421-0c80-4bbc-a032-733029c2e444.png', '2023-11-09 07:36:15', '2023-11-09 09:41:58'),
(5, 'SDN', 'GRN', '#288050,#86DF9F', '075532d2-92a8-402e-810d-ce043f8456b9.png', '2023-11-09 07:36:43', '2023-11-09 09:42:05'),
(6, 'SDN', 'ORG', '#E8750A,#FFB286', 'b25ebbf6-ccfe-4181-ac78-7519f8da52bd.png', '2023-11-09 07:37:21', '2023-11-09 09:42:10'),
(7, 'SDN', 'PRP', '#5D30BC,#BB86FF', '248b6ec2-d00f-4388-9aa6-7870a0824237.png', '2023-11-09 07:37:48', '2023-11-09 09:42:17'),
(8, 'SDN', 'RED', '#C60A0A,#FE5959', '16c89522-7875-481f-9ad2-3215057526e4.png', '2023-11-09 07:38:42', '2023-11-09 09:42:24'),
(9, 'SDN', 'SVR', '#8D8B8B,#D0D0D0,#C6C6C6', '224b10b5-e1d7-49ad-8c12-05f915866162.png', '2023-11-09 07:39:07', '2023-11-09 09:42:30'),
(10, 'SDN', 'TAN', '#B99D72,#EDDACF', '75a8d689-bd8d-4c27-88b3-dc3ab2f86f0d.png', '2023-11-09 07:39:30', '2023-11-09 09:42:51'),
(11, 'SDN', 'WHT', '#F3F5F6,#FBFBFB', 'a36672ff-f2cc-4512-a61b-f875bbe45ccd.png', '2023-11-09 07:40:00', '2023-11-09 09:42:58'),
(12, 'SDN', 'BLK', '#000000,#4D4D4D', '5aaac77f-b7e6-4d00-933e-a23bd248cd10.png', '2023-11-09 07:41:51', '2023-11-10 08:49:53'),
(22, 'MPV', 'RED', '#000000,#4D4D4D', '616644c2-85ca-43ee-aa41-1d68f57c4c4b.jpg', '2023-11-14 03:09:44', '2023-11-14 03:10:15');

-- --------------------------------------------------------

--
-- Table structure for table `pswebmas`
--

CREATE TABLE `pswebmas` (
  `id` int(11) NOT NULL,
  `pscomuid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswebuid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswebkey` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswebnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psweblnm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pswebdsc` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psweblds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pswebsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `pswebstd` datetime DEFAULT '2023-08-03 04:09:09',
  `psweburl` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswebrqd` datetime NOT NULL,
  `psweblvd` datetime NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswebmas`
--

INSERT INTO `pswebmas` (`id`, `pscomuid`, `pswebuid`, `pswebkey`, `pswebnme`, `psweblnm`, `pswebdsc`, `psweblds`, `pswebsts`, `pswebstd`, `psweburl`, `pswebrqd`, `psweblvd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'C001', 'W001', '2b79d14a-569f-4c86-bad9-38ce0f8629fc', 'Test Website', 'Test Website', 'Test ', '', 'Y', '2023-08-07 04:09:00', 'www.test.com', '2023-08-07 04:08:51', '2023-08-21 04:08:53', 'leeck', 'leeck', '2023-08-07 04:09:00', '2023-08-07 04:09:00');

-- --------------------------------------------------------

--
-- Table structure for table `routelog`
--

CREATE TABLE `routelog` (
  `id` int(11) NOT NULL,
  `logrefnm` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logapiou` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logapinm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logerrcd` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logerrds` mediumtext COLLATE utf8mb4_unicode_ci,
  `logincom` longtext COLLATE utf8mb4_unicode_ci,
  `logoutgg` longtext COLLATE utf8mb4_unicode_ci,
  `logcallr` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logparty` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logctype` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `logstats` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `logcdate` datetime DEFAULT '2023-03-17 02:25:43',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `syrnsqpf`
--

CREATE TABLE `syrnsqpf` (
  `id` int(11) NOT NULL,
  `type` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `current` varchar(11) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `syrnsqpf`
--

INSERT INTO `syrnsqpf` (`id`, `type`, `current`, `createdAt`, `updatedAt`) VALUES
(1, 'MEM', '1', '2023-03-17 03:22:50', '2023-11-08 09:29:58'),
(2, 'COM', '2', '2023-08-07 02:53:28', '2023-10-18 10:34:23'),
(3, 'web', '1', '2023-08-07 04:09:00', '2023-08-07 04:09:00'),
(4, 'CON', '1', '2023-08-07 04:19:02', '2023-08-07 04:19:02');

-- --------------------------------------------------------

--
-- Table structure for table `usrlgnpf`
--

CREATE TABLE `usrlgnpf` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pslgnsts` tinyint(1) DEFAULT NULL,
  `pslgidat` datetime NOT NULL,
  `pslgodat` datetime DEFAULT NULL,
  `pslgntkn` varchar(250) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `usrlgnpf`
--

INSERT INTO `usrlgnpf` (`id`, `psusrunm`, `pslgnsts`, `pslgidat`, `pslgodat`, `pslgntkn`, `createdAt`, `updatedAt`) VALUES
(1, 'leeck', 1, '2023-11-15 02:30:21', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTMsInBzdXNydW5tIjoibGVlY2siLCJpYXQiOjE3MDAwMTU0MjE4NDR9.tnDncvKeVBcuHGLMhdp58JFxblye3ET3nP7LEhiBaE0', '2023-03-16 07:07:16', '2023-11-15 02:30:21'),
(2, 'admin', 1, '2023-11-09 10:12:20', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicHN1c3J1bm0iOiJhZG1pbiIsImlhdCI6MTY5OTUyNDc0MDQ1OX0.nRxmO5dzIGSheYDiYLZo-UXfKKsfC_JI_FTPTmzGo3Q', '2023-03-16 07:15:58', '2023-11-09 10:12:20'),
(3, 'chiawq@33digitec.com10', 1, '2023-04-28 02:12:15', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjIsInBzdXNydW5tIjoiY2hpYXdxQDMzZGlnaXRlYy5jb20xMCIsImlhdCI6MTY4MjY0NzkzNTI1N30.TtRz4036gpRdBggyHNkaFEfhIWq2D89D_G1Hoq2mars', '2023-03-17 03:41:48', '2023-04-28 02:12:15'),
(4, 'cwq', 1, '2023-11-13 06:56:39', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjAsInBzdXNydW5tIjoiY3dxIiwiaWF0IjoxNjk5ODU4NTk5OTEyfQ.cfxDm0I17Pvb7IuxHQ7ZqO9-gU60gjE8L85MFY0PqKg', '2023-03-19 12:47:47', '2023-11-13 06:56:39'),
(5, 'james@gmail.com', 1, '2023-10-16 06:58:42', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjUsInBzdXNydW5tIjoiamFtZXNAZ21haWwuY29tIiwiaWF0IjoxNjk3NDM5NTIyMjc2fQ.4tAGBg52DxK3RTvUbD-UFc-C5BtFDOnoPXnVzyn7wD0', '2023-03-20 05:59:54', '2023-10-16 06:58:42'),
(6, 'james@33digitec.com10', 1, '2023-03-22 04:55:34', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjYsInBzdXNydW5tIjoiamFtZXNAMzNkaWdpdGVjLmNvbTEwIiwiaWF0IjoxNjc5NDYwOTM0OTY2fQ.cw3poISVgnx7CWBe2vmwNiEwmwYl0mLowLsFiWe-w9M', '2023-03-21 10:15:35', '2023-03-22 04:55:34'),
(7, 'james', 1, '2023-09-06 09:09:06', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTcsInBzdXNydW5tIjoiamFtZXMiLCJpYXQiOjE2OTM5OTEzNDYwMzl9.zYtL8Y5UqPdhmsfs5sk92GxbnVflS1-MNE_zkdG9O00', '2023-04-03 07:08:14', '2023-09-06 09:09:06'),
(8, 'admin1', 1, '2023-11-10 05:04:50', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEsInBzdXNydW5tIjoiYWRtaW4xIiwiaWF0IjoxNjk5NTkyNjkwODE0fQ.d5CD0wwyHMytTVqgLY_tFew3JJyX3yTXw93NL7K55Kc', '2023-04-04 09:51:21', '2023-11-10 05:04:50'),
(9, 'james2@gmail.com', 1, '2023-04-28 02:43:56', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzYsInBzdXNydW5tIjoiamFtZXMyQGdtYWlsLmNvbSIsImlhdCI6MTY4MjY0OTgzNjg2Nn0.mk_bFqtLpKXr47oCXYsJDHd413NXj2P5yFwQsF1fd7U', '2023-04-28 02:43:56', '2023-04-28 02:43:56'),
(10, 'james1@gmail.com', 1, '2023-05-10 10:02:01', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzcsInBzdXNydW5tIjoiamFtZXMxQGdtYWlsLmNvbSIsImlhdCI6MTY4MzcxMjkyMTQxN30.dQTZPiwCQJg888HGsvFlo2itpWsX5lpoyJBcdoFg5Fo', '2023-05-10 10:02:01', '2023-05-10 10:02:01'),
(11, 'soowl2020@gmail.com', 1, '2023-11-02 06:27:26', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJzb293bDIwMjBAZ21haWwuY29tIiwiaWF0IjoxNjk4OTA2NDQ2MDkxLCJ1c2VyX2lkIjoiNDM0NTI2ZGUtMGFlNC00OTYyLTk0OTAtZDVhNWYyYmIyMzE3In0.uGGEk4VasG7G2Kjsi5ceHKNjkXbLx45HDhuEY6bxxsk', '2023-07-07 02:28:01', '2023-11-02 06:27:26'),
(12, 'test', 1, '2023-09-18 09:45:12', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjEsInBzdXNydW5tIjoidGVzdCIsImlhdCI6MTY5NTAzMDMxMjE4OX0.bBAuCspsG0zCwxhfS_eX8qlfcEfzrlp5kgSzn5ysHxo', '2023-09-18 09:44:45', '2023-09-18 09:45:12'),
(13, 'soowailie.csc@gmail.com', 1, '2023-11-03 06:20:26', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJzb293YWlsaWUuY3NjQGdtYWlsLmNvbSIsImlhdCI6MTY5ODk5MjQyNjU3NiwidXNlcl9pZCI6IjRlNjA4MmQ4LWNjNzQtNGU4Zi1iYzYwLWJiMzQyNjg0MGM3OSJ9.eHXcf2_RPDL-u2ozb8LMQa9OBGi4lKlaaF3QGH55bp8', '2023-10-03 05:35:13', '2023-11-03 06:20:26'),
(14, 'angweihan@gmail.com', 1, '2023-10-09 03:25:21', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDEsInBzdXNydW5tIjoiYW5nd2VpaGFuQGdtYWlsLmNvbSIsImlhdCI6MTY5NjgyMTkyMTU2OH0.ykASwpqlpneWHm4m9xI8H3H2Ej5vZYJtAsxJ5NACQw4', '2023-10-05 03:08:29', '2023-10-09 03:25:21'),
(16, 'chiawq@33digitec.com', 1, '2023-11-14 03:37:21', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJjaGlhd3FAMzNkaWdpdGVjLmNvbSIsImlhdCI6MTY5OTkzMzA0MTQ4MCwidXNlcl9pZCI6Ijk3MmJhZDg5LTBmMDMtNDZhNi1iYTYxLTcwZjA2OTYwZDY5MiJ9.akt5ByN7soaO1CUGJcYS_Twl0qe8sF-NjzgBCZeR3uY', '2023-10-17 08:01:38', '2023-11-14 03:37:21'),
(17, 'chiawq.cwq@gmail.com', 1, '2023-10-19 06:53:57', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDYsInBzdXNydW5tIjoiY2hpYXdxLmN3cUBnbWFpbC5jb20iLCJpYXQiOjE2OTc2OTg0Mzc4NDJ9.KNtzwb6SH5vtkmzobJEh181exAPOjh624i2RVAK8A4c', '2023-10-18 08:57:48', '2023-10-19 06:53:57'),
(18, 'james_09220922@hotmail.com', 1, '2023-11-03 06:54:37', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJqYW1lc18wOTIyMDkyMkBob3RtYWlsLmNvbSIsImlhdCI6MTY5ODk5NDQ3NzkyMywidXNlcl9pZCI6IjU5ZWYwMmIyLTkwYzgtNGNmZi1hMTdiLWY0ZGQ3YjRhOTc1ZSJ9.lxYswrqNd81paHfu3PdJuxs2iNyuNs3dKCmqPmz8_38', '2023-10-23 04:04:30', '2023-11-03 06:54:37'),
(19, 'chiawenqi+5@gmail.com', 1, '2023-11-07 07:51:45', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJjaGlhd2VucWkrNUBnbWFpbC5jb20iLCJpYXQiOjE2OTkzNDM1MDUyNTIsInVzZXJfaWQiOiI2MTcyYTkxMi05NmYxLTQyNDctODZkZi1lZmUxMDk3OGRlNDIifQ.3ScBJNP4LkEILx7_G1jJfGpr8ipbni4rOsPGL61hHC4', '2023-10-31 07:50:45', '2023-11-07 07:51:45'),
(22, 'quinton.qpyx@gmail.com', 1, '2023-11-02 08:59:28', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJxdWludG9uLnFweXhAZ21haWwuY29tIiwiaWF0IjoxNjk4OTE1NTY4NjAzLCJ1c2VyX2lkIjoiIn0.ftfRnXgZOK178WSjIpgk5Ly99cfUCneKDMixi6-UqQ0', '2023-11-02 08:19:27', '2023-11-02 08:59:28'),
(23, 'leeck@33digitec.com', 1, '2023-11-07 04:16:42', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJsZWVja0AzM2RpZ2l0ZWMuY29tIiwiaWF0IjoxNjk5MzMwNjAyMDkyLCJ1c2VyX2lkIjoiMzQ5OGZkNGEtOTNmZi00OWQwLTkyY2ItMTRmZTI2MjVjZTNiIn0.aC3SDdqee1LAIW0XBQOxm4smYWyCDTjG21-Dxa09kFU', '2023-11-02 08:19:53', '2023-11-07 04:16:42'),
(24, 'quintonpyx-wp22@student.tarc.edu.my', 1, '2023-11-02 09:00:40', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJxdWludG9ucHl4LXdwMjJAc3R1ZGVudC50YXJjLmVkdS5teSIsImlhdCI6MTY5ODkxNTY0MDg3MCwidXNlcl9pZCI6IiJ9.tWeE48Em9j47a4pExf6KdAJEU4NO3doD8UK13PGKbmQ', '2023-11-02 09:00:40', '2023-11-02 09:00:40'),
(25, 'leeck+1@33digitec.com', 1, '2023-11-02 09:01:08', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJsZWVjaysxQDMzZGlnaXRlYy5jb20iLCJpYXQiOjE2OTg5MTU2Njg3NTAsInVzZXJfaWQiOiIzNDk4ZmQ0YS05M2ZmLTQ5ZDAtOTJjYi0xNGZlMjYyNWNlM2IifQ.IpkdD6lbxP7RLs2hRqmPdUB6-B252P3GH42ADVBlUls', '2023-11-02 09:01:08', '2023-11-02 09:01:08'),
(26, 'quintonpyx', 1, '2023-11-15 04:18:08', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjAsInBzdXNydW5tIjoicXVpbnRvbnB5eCIsImlhdCI6MTcwMDAyMTg4ODQ3NH0.mA8eimhVUp6Rk6od1aw05xGSCXFqM67xKpvLmfpJJrA', '2023-11-07 07:00:30', '2023-11-15 04:18:08'),
(27, 'chiawenqi+6@gmail.com', 1, '2023-11-09 09:38:19', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJjaGlhd2VucWkrNkBnbWFpbC5jb20iLCJpYXQiOjE2OTk1MjI2OTkzNzksInVzZXJfaWQiOiJiYzVjODY0ZC0xZjhhLTQ0NWItYTBhNS1iYTJlZjE5NWRhZDAifQ.T-23_PRiAayTjMAC49bd57sP2ZSPUNm0tiVHyGLnQno', '2023-11-07 07:51:52', '2023-11-09 09:38:19'),
(28, 'james_chanwj@33digitec.com', 1, '2023-11-14 14:41:05', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ik5BIiwicHN1c3J1bm0iOiJqYW1lc19jaGFud2pAMzNkaWdpdGVjLmNvbSIsImlhdCI6MTY5OTk3Mjg2NTU3NiwidXNlcl9pZCI6ImJiMjUyMGU1LThhMmEtNDljZC1iNmI3LWFkNWZjZTM3ZTE3NSJ9.PtOnUaGQEjLVp3oNLYCjtddVpimC8cbM0MLDwL40K4A', '2023-11-08 09:30:38', '2023-11-14 14:41:05'),
(29, 'yzh', 1, '2023-11-09 04:50:14', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjEsInBzdXNydW5tIjoieXpoIiwiaWF0IjoxNjk5NTA1NDE0MTM4fQ.--o3vubBHGFVUTK41IhAM4oF9Y-6G2EJh-67TnPv2Pk', '2023-11-09 04:50:14', '2023-11-09 04:50:14');

-- --------------------------------------------------------

--
-- Table structure for table `vericdpf`
--

CREATE TABLE `vericdpf` (
  `id` int(11) NOT NULL,
  `type` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `code` int(11) NOT NULL,
  `cfcifno` int(11) NOT NULL,
  `attempts` int(11) DEFAULT '1',
  `used` tinyint(1) DEFAULT '0',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `version`
--

CREATE TABLE `version` (
  `id` int(11) NOT NULL,
  `version` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '1.0.0',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `backup`
--
ALTER TABLE `backup`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `errlogpf`
--
ALTER TABLE `errlogpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `mntlogpf`
--
ALTER TABLE `mntlogpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prfunacs`
--
ALTER TABLE `prfunacs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prfuncde`
--
ALTER TABLE `prfuncde`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prgencde`
--
ALTER TABLE `prgencde`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`prgtycde`,`prgecode`);

--
-- Indexes for table `prgentyp`
--
ALTER TABLE `prgentyp`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`prgtycde`);

--
-- Indexes for table `prnotdev`
--
ALTER TABLE `prnotdev`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotdevh`
--
ALTER TABLE `prnotdevh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotdvh`
--
ALTER TABLE `prnotdvh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotfhs`
--
ALTER TABLE `prnotfhs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotiat`
--
ALTER TABLE `prnotiat`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotihs`
--
ALTER TABLE `prnotihs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotimg`
--
ALTER TABLE `prnotimg`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotipf`
--
ALTER TABLE `prnotipf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnotmda`
--
ALTER TABLE `prnotmda`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `prnotfie` (`prnotfie`);

--
-- Indexes for table `prnotsch`
--
ALTER TABLE `prnotsch`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prnottrc`
--
ALTER TABLE `prnottrc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prpwdpol`
--
ALTER TABLE `prpwdpol`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `prrpthis`
--
ALTER TABLE `prrpthis`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `prrptnme` (`prrptnme`);

--
-- Indexes for table `prrpttmp`
--
ALTER TABLE `prrpttmp`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psbnrimg`
--
ALTER TABLE `psbnrimg`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscifmas`
--
ALTER TABLE `pscifmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscommas`
--
ALTER TABLE `pscommas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscondpf`
--
ALTER TABLE `pscondpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscontpf`
--
ALTER TABLE `pscontpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psdocmas`
--
ALTER TABLE `psdocmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psitmpar`
--
ALTER TABLE `psitmpar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psjobpar`
--
ALTER TABLE `psjobpar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pslogpar`
--
ALTER TABLE `pslogpar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrhbt`
--
ALTER TABLE `psmbrhbt`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrnot`
--
ALTER TABLE `psmbrnot`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrnts`
--
ALTER TABLE `psmbrnts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrprf`
--
ALTER TABLE `psmbrprf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrreg`
--
ALTER TABLE `psmbrreg`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrstp`
--
ALTER TABLE `psmbrstp`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrveh`
--
ALTER TABLE `psmbrveh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrvsc`
--
ALTER TABLE `psmbrvsc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotatt`
--
ALTER TABLE `psnotatt`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotdev`
--
ALTER TABLE `psnotdev`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotdvh`
--
ALTER TABLE `psnotdvh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotgrd`
--
ALTER TABLE `psnotgrd`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`psnotcde`);

--
-- Indexes for table `psnotgrp`
--
ALTER TABLE `psnotgrp`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`psngpcde`);

--
-- Indexes for table `psnotimg`
--
ALTER TABLE `psnotimg`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotipf`
--
ALTER TABLE `psnotipf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotmda`
--
ALTER TABLE `psnotmda`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotsch`
--
ALTER TABLE `psnotsch`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotsgh`
--
ALTER TABLE `psnotsgh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotsgp`
--
ALTER TABLE `psnotsgp`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psnotsgr`
--
ALTER TABLE `psnotsgr`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psntspar`
--
ALTER TABLE `psntspar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psotppar`
--
ALTER TABLE `psotppar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pspripar`
--
ALTER TABLE `pspripar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psrstpwd`
--
ALTER TABLE `psrstpwd`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pssysann`
--
ALTER TABLE `pssysann`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `psanncde` (`psanncde`);

--
-- Indexes for table `pssysjob`
--
ALTER TABLE `pssysjob`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pssysotp`
--
ALTER TABLE `pssysotp`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pssysvrf`
--
ALTER TABLE `pssysvrf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pssysvrfh`
--
ALTER TABLE `pssysvrfh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pstblmas`
--
ALTER TABLE `pstblmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psusrprf`
--
ALTER TABLE `psusrprf`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `psusrunm` (`psusrunm`);

--
-- Indexes for table `psusrscb`
--
ALTER TABLE `psusrscb`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psvchtag`
--
ALTER TABLE `psvchtag`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psvehpar`
--
ALTER TABLE `psvehpar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswebmas`
--
ALTER TABLE `pswebmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `routelog`
--
ALTER TABLE `routelog`
  ADD PRIMARY KEY (`id`),
  ADD KEY `route_idx` (`logrefnm`);

--
-- Indexes for table `syrnsqpf`
--
ALTER TABLE `syrnsqpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `usrlgnpf`
--
ALTER TABLE `usrlgnpf`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `psusrunm` (`psusrunm`);

--
-- Indexes for table `vericdpf`
--
ALTER TABLE `vericdpf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `version`
--
ALTER TABLE `version`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `backup`
--
ALTER TABLE `backup`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `errlogpf`
--
ALTER TABLE `errlogpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `mntlogpf`
--
ALTER TABLE `mntlogpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prfunacs`
--
ALTER TABLE `prfunacs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `prfuncde`
--
ALTER TABLE `prfuncde`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `prgencde`
--
ALTER TABLE `prgencde`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=809;

--
-- AUTO_INCREMENT for table `prgentyp`
--
ALTER TABLE `prgentyp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=274;

--
-- AUTO_INCREMENT for table `prnotdev`
--
ALTER TABLE `prnotdev`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotdevh`
--
ALTER TABLE `prnotdevh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotdvh`
--
ALTER TABLE `prnotdvh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotfhs`
--
ALTER TABLE `prnotfhs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotiat`
--
ALTER TABLE `prnotiat`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotihs`
--
ALTER TABLE `prnotihs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotimg`
--
ALTER TABLE `prnotimg`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `prnotipf`
--
ALTER TABLE `prnotipf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `prnotmda`
--
ALTER TABLE `prnotmda`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnotsch`
--
ALTER TABLE `prnotsch`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prnottrc`
--
ALTER TABLE `prnottrc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `prpwdpol`
--
ALTER TABLE `prpwdpol`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `prrpthis`
--
ALTER TABLE `prrpthis`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `prrpttmp`
--
ALTER TABLE `prrpttmp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psbnrimg`
--
ALTER TABLE `psbnrimg`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pscifmas`
--
ALTER TABLE `pscifmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pscommas`
--
ALTER TABLE `pscommas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `pscondpf`
--
ALTER TABLE `pscondpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `pscontpf`
--
ALTER TABLE `pscontpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psdocmas`
--
ALTER TABLE `psdocmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=69;

--
-- AUTO_INCREMENT for table `psitmpar`
--
ALTER TABLE `psitmpar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psjobpar`
--
ALTER TABLE `psjobpar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pslogpar`
--
ALTER TABLE `pslogpar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psmbrhbt`
--
ALTER TABLE `psmbrhbt`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrnot`
--
ALTER TABLE `psmbrnot`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrnts`
--
ALTER TABLE `psmbrnts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrprf`
--
ALTER TABLE `psmbrprf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrreg`
--
ALTER TABLE `psmbrreg`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrstp`
--
ALTER TABLE `psmbrstp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrveh`
--
ALTER TABLE `psmbrveh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrvsc`
--
ALTER TABLE `psmbrvsc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psnotatt`
--
ALTER TABLE `psnotatt`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `psnotdev`
--
ALTER TABLE `psnotdev`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psnotdvh`
--
ALTER TABLE `psnotdvh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psnotgrd`
--
ALTER TABLE `psnotgrd`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `psnotgrp`
--
ALTER TABLE `psnotgrp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `psnotimg`
--
ALTER TABLE `psnotimg`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT for table `psnotipf`
--
ALTER TABLE `psnotipf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `psnotmda`
--
ALTER TABLE `psnotmda`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `psnotsch`
--
ALTER TABLE `psnotsch`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psnotsgh`
--
ALTER TABLE `psnotsgh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psnotsgp`
--
ALTER TABLE `psnotsgp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psnotsgr`
--
ALTER TABLE `psnotsgr`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `psntspar`
--
ALTER TABLE `psntspar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `psotppar`
--
ALTER TABLE `psotppar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `pspripar`
--
ALTER TABLE `pspripar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psrstpwd`
--
ALTER TABLE `psrstpwd`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pssysann`
--
ALTER TABLE `pssysann`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pssysjob`
--
ALTER TABLE `pssysjob`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pssysotp`
--
ALTER TABLE `pssysotp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pssysvrf`
--
ALTER TABLE `pssysvrf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pssysvrfh`
--
ALTER TABLE `pssysvrfh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pstblmas`
--
ALTER TABLE `pstblmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psusrprf`
--
ALTER TABLE `psusrprf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=68;

--
-- AUTO_INCREMENT for table `psusrscb`
--
ALTER TABLE `psusrscb`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psvchtag`
--
ALTER TABLE `psvchtag`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psvehpar`
--
ALTER TABLE `psvehpar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `pswebmas`
--
ALTER TABLE `pswebmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `routelog`
--
ALTER TABLE `routelog`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `syrnsqpf`
--
ALTER TABLE `syrnsqpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `usrlgnpf`
--
ALTER TABLE `usrlgnpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `vericdpf`
--
ALTER TABLE `vericdpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `version`
--
ALTER TABLE `version`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
