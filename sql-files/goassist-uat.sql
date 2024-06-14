-- phpMyAdmin SQL Dump
-- version 4.9.7
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Nov 15, 2023 at 11:11 AM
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
-- Database: `goassist-temp`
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

--
-- Dumping data for table `backup`
--

INSERT INTO `backup` (`id`, `filename`, `mode`, `user`, `status`, `createdAt`, `updatedAt`) VALUES
(1, 'goassistdev-20230811-111006.sql.enc', 'MANU', 'leeck', 'DOW', '2023-08-11 03:10:06', '2023-08-11 03:10:12');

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
  `prfldolddta` mediumtext COLLATE utf8mb4_unicode_ci,
  `prfldnewdta` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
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
(1, 'FUNC', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(2, 'ACES', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(3, 'GEN', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(4, 'VEND', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(5, 'TRX', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(6, 'PWPOLICY', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(7, 'REVIEW', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(8, 'WORKSHOP', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(9, 'CAR_MAKE', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(10, 'CUSTOMER', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(11, 'FILEMANAGE', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(12, 'TABLEKEY', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(13, 'UPL', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(14, 'ADMA', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(15, 'PROF', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05'),
(16, 'BACKUP', 'ADM', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, NULL, NULL, '2023-11-15 02:28:48', '2023-11-15 02:29:05');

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
(1, 'FUNC', 'Function', 'Function', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-05-24 06:07:24', '2023-05-24 06:07:24'),
(2, 'ACES', 'Accessibility', 'Accessibility', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'DEL', 'VIEW', '', '', '', '', '', '', '', '', NULL, NULL, '2023-05-24 09:29:06', '2023-09-07 04:25:34'),
(3, 'GEN', 'General Parameter', 'General Parameter', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-06-02 12:42:07', '2023-06-02 12:42:07'),
(4, 'VEND', 'Service Provider', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'DEL', 'EDIT', 'VIEW', '', '', '', '', '', '', NULL, NULL, '2023-06-11 15:52:10', '2023-08-04 07:16:59'),
(5, 'ADMA', 'Admin Accounts', 'Admin Accounts', 1, 'SET', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-06-28 08:19:24', '2023-06-28 08:19:24'),
(6, 'TRX', 'Transactions', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'DEL', 'EDIT', 'VIEW', '', '', '', '', '', '', NULL, NULL, '2023-06-28 12:29:48', '2023-06-28 12:29:48'),
(7, 'PROF', 'Profile', 'Profile', 1, 'SET', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-07-13 09:07:30', '2023-07-13 09:07:30'),
(8, 'PWPOLICY', 'Password Policy', 'Password Policy', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'EDIT', '', '', '', '', '', '', '', '', NULL, NULL, '2023-08-11 03:06:10', '2023-08-11 03:06:10'),
(9, 'BACKUP', 'Backup Database', 'Backup Database', 1, 'SET', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 'VIEW', 'ADD', 'DOWNLOAD', '', '', '', '', '', '', '', NULL, NULL, '2023-08-11 03:06:31', '2023-08-11 03:06:31'),
(10, 'REVIEW', 'Review', '', 1, 'PARAM', 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 'ADD', 'VIEW', '', '', '', '', '', '', '', '', NULL, NULL, '2023-08-24 04:35:02', '2023-08-24 04:35:02'),
(11, 'WORKSHOP', 'Workshop', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'EDIT', 'VIEW', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-24 04:35:25', '2023-08-24 04:35:25'),
(12, 'CAR_MAKE', 'Car Make', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'VIEW', 'EDIT', 'DEL', '', '', '', '', '', '', NULL, NULL, '2023-08-24 04:35:55', '2023-08-24 04:35:55'),
(13, 'CUSTOMER', 'Customer', '', 1, 'PARAM', 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'VIEW', '', '', '', '', '', '', '', '', '', NULL, NULL, '2023-09-01 09:58:18', '2023-09-01 09:58:18'),
(14, 'FILEMANAGE', 'File Management', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'DEL', 'EDIT', 'VIEW', '', '', '', '', '', '', NULL, NULL, '2023-09-19 07:45:03', '2023-09-19 07:45:03'),
(15, 'TABLEKEY', 'Table Key', '', 1, 'PARAM', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 'ADD', 'DEL', 'EDIT', 'VIEW', '', '', '', '', '', '', NULL, NULL, '2023-09-27 09:39:57', '2023-09-27 09:39:57'),
(16, 'UPL', 'Upload FIles', 'Upload FIles', 1, 'PARAM', 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 'UPLOAD', '', '', '', '', '', '', '', '', '', NULL, NULL, '2023-10-26 07:43:59', '2023-10-26 07:43:59');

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
(456, 'NOTCHNL', 'PUSH', 'Push', '', 'admin', '', '2021-12-15 09:01:43', '2021-12-15 09:01:43'),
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
(476, 'STATE', 'PNG', 'Penang', '', 'admin', 'aqilah', '2021-12-15 09:01:43', '2023-09-21 11:08:57'),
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
(530, 'FUNACT', 'DEL', 'DELETE', NULL, 'vincent', 'james', '2021-12-15 10:47:58', '2023-06-28 04:51:33'),
(531, 'FUNACT', 'EDIT', 'EDIT', NULL, 'vincent', NULL, '2021-12-15 10:48:06', '2021-12-15 10:48:06'),
(532, 'FUNACT', 'LINK', 'LINK', NULL, 'vincent', NULL, '2021-12-15 10:48:14', '2021-12-15 10:48:14'),
(533, 'FUNACT', 'UNLINK', 'UNLINK', NULL, 'vincent', NULL, '2021-12-15 10:48:22', '2021-12-15 10:48:22'),
(534, 'FUNACT', 'VIEW', 'VIEW', NULL, 'vincent', NULL, '2021-12-15 10:48:32', '2021-12-15 10:48:32'),
(535, 'NOTCHNL', 'SMS', 'Short Messages ', NULL, 'janice', NULL, '2021-12-15 10:52:02', '2021-12-15 10:52:02'),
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
(572, 'IDTYPE', 'OIC', 'Old IC Number', '', 'admin', 'admin', '2022-04-18 00:00:00', '2023-11-14 09:28:47'),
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
(616, 'GENTYPE', 'R', 'Dates', NULL, 'vincent', 'quintonpyx', '2022-07-12 05:51:10', '2023-09-26 03:56:46'),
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
(647, 'AFTCDE', 'BL', 'Balancee', '', 'janice', 'quintonpyx', '2022-10-19 07:59:15', '2023-11-14 07:44:10'),
(648, 'AFTCDE', 'FE', 'Feee', '', 'janice', 'quintonpyx', '2022-10-19 07:59:28', '2023-11-14 07:44:40'),
(650, 'DRCRCDE', 'D', 'Debit', '', 'janice', NULL, '2022-10-19 08:00:13', '2022-10-19 08:00:13'),
(651, 'DRCRCDE', 'C', 'Credit', '', 'janice', NULL, '2022-10-19 08:00:21', '2022-10-19 08:00:21'),
(656, 'ELGTYPE', 'S', 'Specific Item', 'Specific Item', 'admin', 'admin', '2022-10-25 00:00:00', '2022-10-25 00:00:00'),
(657, 'ELGTYPE', 'B', 'Bill Wide', 'Bill Wide', 'admin', 'admin', '2022-10-25 00:00:00', '2022-10-25 00:00:00'),
(660, 'ABC', 'ABC1', 'Test ABC123', '123', 'janice', 'leeck', '2022-10-25 09:47:55', '2023-10-04 04:27:11'),
(663, 'ABC', 'TEST', 'TEST', '', 'janice', NULL, '2022-10-25 09:51:54', '2022-10-25 09:51:54'),
(665, 'ABC', 'SWL', 'SWL', '', 'janice', NULL, '2022-10-25 09:52:48', '2022-10-25 09:52:48'),
(666, 'ABC', 'ASDF', 'ASDF', '', 'janice', NULL, '2022-10-25 09:53:01', '2022-10-25 09:53:01'),
(668, 'ABC', 'BNM', 'BNM', '', 'janice', NULL, '2022-10-25 09:53:30', '2022-10-25 09:53:30'),
(669, 'ABC', 'YYY', 'YYY', '', 'janice', NULL, '2022-10-25 09:54:01', '2022-10-25 09:54:01'),
(670, 'ABC', 'ZZZ', 'ZZZZ', '', 'janice', NULL, '2022-10-25 09:54:18', '2022-10-25 09:54:18'),
(671, 'PRITYPE', 'D', 'Display', '', 'janice', NULL, '2022-10-26 04:12:33', '2022-10-26 04:12:33'),
(673, 'RETYPE', 'E', 'Earning', 'Earning', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(674, 'RETYPE', 'D', 'Deals', 'Deals', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(675, 'RETYPE', 'B', 'Birthday', 'Birthday', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(676, 'RETYPE', 'M', 'Exclusive Merchandize', 'Exclusive Merchandize', 'admin', 'admin', '2022-10-26 00:00:00', '2022-10-26 00:00:00'),
(677, 'ABC', 'WQTEST', 'WQTEST', 'WQTEST', 'cwq', NULL, '2022-10-31 03:24:51', '2022-10-31 03:24:51'),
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
(738, 'BCKSTS', 'REM', 'Removed', 'Removed', 'cwq', NULL, '2023-01-09 08:55:33', '2023-01-09 08:55:33'),
(739, 'MAXFS', 'MAXFS', '5', '5', 'admin', 'admin', '2023-01-19 09:10:20', '2023-01-19 09:13:13'),
(742, '123456', 'fgfg', 'Test 123', 'Test 123', 'admin', 'leeck', '2023-03-27 05:04:13', '2023-06-21 06:24:10'),
(744, '123456', 'test1234', 'testtesttest', 'testest', 'admin', NULL, '2023-03-27 08:04:57', '2023-03-27 08:04:57'),
(745, 'test', 'test1', 'testest', '', 'admin', NULL, '2023-03-27 08:24:59', '2023-03-27 08:24:59'),
(747, '123456', 'yy', 'guyuy', '', 'admin', NULL, '2023-03-29 05:05:55', '2023-03-29 05:05:55'),
(748, 'APLSTS', 'SUB', 'Submitted', 'Submitted', 'admin', 'admin', '2023-05-05 00:00:00', '2023-05-05 00:00:00'),
(749, 'APLSTS', 'APV', 'Approve', 'Approve', 'admin', 'admin', '2023-05-05 00:00:00', '2023-05-05 00:00:00'),
(750, 'APLSTS', 'REJ', 'Reject', 'Reject', 'admin', 'admin', '2023-05-05 00:00:00', '2023-05-05 00:00:00'),
(751, 'CONTYPE', 'ANN', 'Announcement', NULL, NULL, NULL, '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(752, 'CONTYPE', 'EVT', 'Event', NULL, NULL, NULL, '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(753, 'CONTYPE', 'BNR', 'Banner', NULL, NULL, NULL, '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(754, 'PLNTYPE', 'M', 'Monthly', 'Monthly', 'admin', 'admin', '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(755, 'PLNTYPE', 'Y', 'Yearly', 'Yearly', 'admin', 'admin', '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(756, 'FUNGRP', 'MANAGE', 'Management', 'Management', 'admin', 'admin', '2023-06-02 09:18:59', '2023-06-02 09:18:59'),
(757, 'PMTSTS', 'CMP', 'Completed', 'Completed', 'leeck', NULL, '2023-06-07 04:23:39', '2023-06-07 04:23:39'),
(758, 'PMTSTS', 'FAL', 'Failed', 'Failed', 'leeck', NULL, '2023-06-07 04:23:51', '2023-06-07 04:23:51'),
(759, 'PMTSTS', 'PEN', 'Pending', 'Pending', 'leeck', NULL, '2023-06-07 04:24:02', '2023-06-07 04:24:02'),
(763, 'TRXSREF', 'SEQN', '1000001', '', 'leeck', 'leeck', '2023-06-14 04:14:28', '2023-06-14 06:52:25'),
(764, 'TRXSREF', 'PREFIX1', 'A', 'B', 'leeck', NULL, '2023-06-14 04:14:37', '2023-06-14 04:14:37'),
(765, 'TRXSREF', 'PREFIX2', 'C', 'D', 'leeck', NULL, '2023-06-14 04:14:49', '2023-06-14 04:14:49'),
(766, 'TRXSREF', 'PREFIX3', 'E', 'F', 'leeck', NULL, '2023-06-14 04:15:00', '2023-06-14 04:15:00'),
(767, 'TRXSREF', 'PREFIX4', 'G', 'H', 'leeck', NULL, '2023-06-14 04:15:29', '2023-06-14 04:15:29'),
(768, 'TRXSREF', 'PREFIX5', 'I', 'J', 'leeck', NULL, '2023-06-14 04:15:42', '2023-06-14 04:15:42'),
(769, 'TRXSREF', 'PREFIX6', 'K', 'L', 'leeck', NULL, '2023-06-14 04:16:12', '2023-06-14 04:16:12'),
(770, 'TRXSREF', 'PREFIX7', 'M', 'N', 'leeck', NULL, '2023-06-14 04:16:23', '2023-06-14 04:16:23'),
(771, 'TRXSREF', 'PREFIX8', 'O', 'P', 'leeck', NULL, '2023-06-14 04:16:43', '2023-06-14 04:16:43'),
(772, 'TRXSREF', 'PREFIX9', 'Q', 'R', 'leeck', NULL, '2023-06-14 04:17:23', '2023-06-14 04:17:23'),
(773, 'TRXSREF', 'PREFIX10', 'S', 'T', 'leeck', NULL, '2023-06-14 04:17:58', '2023-06-14 04:17:58'),
(774, 'TRXSREF', 'PREFIX11', 'U', 'V', 'leeck', NULL, '2023-06-14 04:19:25', '2023-06-14 04:19:25'),
(775, 'TRXSREF', 'PREFIX12', 'W', 'X', 'leeck', NULL, '2023-06-14 04:19:34', '2023-06-14 04:19:34'),
(776, 'TRXSREF', 'PREFIX13', 'Y', 'Z', 'leeck', NULL, '2023-06-14 04:19:45', '2023-06-14 04:19:45'),
(777, 'TRXSREF', 'CURRPRE', 'A', '', 'leeck', NULL, '2023-06-14 06:08:45', '2023-06-14 06:08:45'),
(781, 'RATTYP', 'T', 'Rate', '', 'leeck', NULL, '2023-06-16 03:22:12', '2023-06-16 03:22:12'),
(782, 'RATTYP', 'R', 'Reply', '', 'leeck', NULL, '2023-06-16 03:22:20', '2023-06-16 03:22:20'),
(783, '123456', 'TEST', 'Test 123123', '123', 'leeck', 'leeck', '2023-06-20 12:58:12', '2023-06-21 06:23:54'),
(784, '123456', 'TEST2', 'Test 2', 'Test 2', 'leeck', NULL, '2023-06-21 06:29:04', '2023-06-21 06:29:04'),
(785, 'TRXSTS', 'N', 'New', '', 'admin', NULL, '2023-06-25 12:52:54', '2023-06-25 12:52:54'),
(786, 'TRXSTS', 'I', 'In Progress', '', 'admin', NULL, '2023-06-25 12:53:13', '2023-06-25 12:53:13'),
(787, 'TRXSTS', 'V', 'Cancelled', '', 'admin', NULL, '2023-06-25 12:53:29', '2023-06-25 12:53:29'),
(788, 'TRXSTS', 'C', 'Completed', '', 'admin', NULL, '2023-06-25 12:53:57', '2023-06-25 12:53:57'),
(789, 'DSHTYPE', 'L', 'Live To Date', '', 'admin', NULL, '2023-06-27 08:53:25', '2023-06-27 08:53:25'),
(790, 'DSHTYPE', 'S', 'Past Seven Days', '', 'admin', NULL, '2023-06-27 08:53:41', '2023-06-27 08:53:41'),
(791, 'DSHTYPE', 'M', 'Month', '', 'admin', NULL, '2023-06-27 08:53:51', '2023-06-27 08:53:51'),
(792, 'DSHTYPE', 'Y', 'Year', '', 'admin', NULL, '2023-06-27 08:54:00', '2023-06-27 08:54:00'),
(793, 'RPTTYPE', 'CAT', 'Roadside Assistance Category Report', '', 'admin', 'admin', '2023-07-31 04:13:20', '2023-07-31 04:14:52'),
(794, 'RPTTYPE', 'ETA', 'Roadside Assistance Transactions SLA Report', '', 'admin', 'cwq', '2023-07-31 04:14:34', '2023-09-27 10:00:48'),
(795, 'RPTTYPE', 'TCK', 'Roadside Assistance Transactions Report', '', 'admin', 'cwq', '2023-07-31 04:15:21', '2023-09-27 10:00:24'),
(796, 'RPTTYPE', 'CRR', 'Customer Review And Ratings Report', '', 'admin', 'cwq', '2023-07-31 04:15:44', '2023-09-19 01:32:00'),
(797, 'RPTTYPE', 'TRX', 'Workshop Transactions Report', '', 'admin', 'quintonpyx', '2023-07-31 04:15:59', '2023-09-26 04:02:32'),
(798, 'AJAN', 'JANS', 'Janice SWL', 'SWL', 'admin', 'admin', '2023-07-31 08:35:20', '2023-07-31 08:35:45'),
(799, 'AJAN', 'ABC', 'ABC Test', 'Test', 'admin', NULL, '2023-07-31 08:36:58', '2023-07-31 08:36:58'),
(803, 'FUNACT', 'DOWNLOAD', 'Download', '', 'leeck', NULL, '2023-08-11 03:05:43', '2023-08-11 03:05:43'),
(804, 'ABC', 'TTT', 'TT', '', 'leeck', NULL, '2023-08-15 06:41:40', '2023-08-15 06:41:40'),
(805, 'SVCTYPE', 'TOW', 'Towing', '', 'admin', NULL, '2023-08-15 08:44:09', '2023-08-15 08:44:09'),
(807, 'SVCTYPE', 'FLAT', 'Flat Tyre', '', 'admin', NULL, '2023-08-15 08:45:15', '2023-08-15 08:45:15'),
(808, 'WRSLPC', 'L', 'Limau', '', 'cwq', NULL, '2023-08-15 09:36:31', '2023-08-15 09:36:31'),
(809, 'WRSSTS', 'A', 'Active', '', 'cwq', NULL, '2023-08-15 09:37:11', '2023-08-15 09:37:11'),
(810, 'WRSTYPE', 'LA', 'Liam Approved', '', 'cwq', NULL, '2023-08-15 09:37:53', '2023-08-15 09:37:53'),
(812, 'CITY', 'KUL', 'Kuala Lumpur', '', 'cwq', NULL, '2023-08-21 07:19:20', '2023-08-21 07:19:20'),
(817, 'SVCTYPE', 'BAT', 'Battery Replacement', '', 'admin', NULL, '2023-09-03 12:16:46', '2023-09-03 12:16:46'),
(818, 'SVCTYPE', 'PETRO', 'Fuel Delivery', '', 'admin', 'admin', '2023-09-03 12:17:09', '2023-09-13 04:44:03'),
(819, 'SVCTYPE', 'BRAKE', 'Brake Issues', '', 'admin', NULL, '2023-09-03 12:17:25', '2023-09-03 12:17:25'),
(820, 'SVCTYPE', 'ACCSVC', 'Accident Assistance', '', 'admin', 'admin', '2023-09-03 12:18:01', '2023-09-13 04:46:23'),
(821, 'WRSSVCTYPE', 'PARTS', 'Parts Replacement', '', 'admin', 'janice', '2023-09-05 03:47:42', '2023-09-26 03:00:22'),
(822, 'WRSTYPE', 'P', 'Panel Workshop', 'Panel Workshop', 'admin', 'admin', '2023-09-05 00:00:00', '2023-09-05 00:00:00'),
(824, 'WRSSTS', 'D', 'Closed', '', 'admin', 'admin', '2023-09-05 10:45:25', '2023-11-14 08:29:43'),
(825, 'WRSSTS', 'P', 'Pending', '', 'admin', NULL, '2023-09-05 10:45:34', '2023-09-05 10:45:34'),
(826, 'WRSSTS', 'V', 'Vacation Mode', '', 'admin', NULL, '2023-09-05 10:45:47', '2023-09-05 10:45:47'),
(827, 'VENSTS', 'A', 'Active', '', 'cwq', NULL, '2023-09-06 23:29:47', '2023-09-06 23:29:47'),
(828, 'VENSTS', 'C', 'Closed', '', 'cwq', NULL, '2023-09-06 23:29:54', '2023-09-06 23:29:54'),
(829, 'VENSTS', 'S', 'Suspended', '', 'cwq', NULL, '2023-09-06 23:30:03', '2023-09-06 23:30:03'),
(831, 'BANK', 'HLB', 'Hong Leong Bank', '', 'admin', NULL, '2023-09-07 09:29:56', '2023-09-07 09:29:56'),
(833, 'ABC', 'PPP', 'PPP', 'PPP', 'cwq', NULL, '2023-09-11 03:18:24', '2023-09-11 03:18:24'),
(834, 'SVCTYPE', 'JSTR', 'Jump Start', '', 'admin', NULL, '2023-09-13 04:14:08', '2023-09-13 04:14:08'),
(835, 'SVCTYPE', 'OTHER', 'Other Minor Mechanical Repairs', '', 'admin', 'admin', '2023-09-13 04:14:59', '2023-09-13 04:46:51'),
(836, 'SVCTYPE', 'WINCH', 'Winching and Recovery', '', 'admin', NULL, '2023-09-13 04:45:58', '2023-09-13 04:45:58'),
(837, 'SVCTYPE', 'LOCK', 'Lockout Service', '', 'admin', NULL, '2023-09-13 04:48:24', '2023-09-13 04:48:24'),
(839, 'SVCTYPE', 'ENGINE', 'Engine Overheating', '', 'admin', NULL, '2023-09-13 04:51:26', '2023-09-13 04:51:26'),
(859, 'MONTH', '1', 'January', '', 'admin', NULL, '2023-09-19 05:23:56', '2023-09-19 05:23:56'),
(860, 'MONTH', '2', 'February', '', 'admin', NULL, '2023-09-19 05:24:08', '2023-09-19 05:24:08'),
(861, 'MONTH', '3', 'March', '', 'admin', NULL, '2023-09-19 05:24:16', '2023-09-19 05:24:16'),
(862, 'MONTH', '4', 'April', '', 'admin', NULL, '2023-09-19 05:24:27', '2023-09-19 05:24:27'),
(863, 'MONTH', '5', 'May', '', 'admin', NULL, '2023-09-19 05:27:38', '2023-09-19 05:27:38'),
(864, 'MONTH', '6', 'June', '', 'admin', NULL, '2023-09-19 05:27:46', '2023-09-19 05:27:46'),
(865, 'MONTH', '7', 'July', '', 'admin', NULL, '2023-09-19 05:27:55', '2023-09-19 05:27:55'),
(866, 'MONTH', '8', 'August', '', 'admin', NULL, '2023-09-19 05:28:08', '2023-09-19 05:28:08'),
(867, 'MONTH', '9', 'September', '', 'admin', NULL, '2023-09-19 05:28:17', '2023-09-19 05:28:17'),
(868, 'MONTH', '10', 'October', '', 'admin', NULL, '2023-09-19 05:28:40', '2023-09-19 05:28:40'),
(869, 'MONTH', '11', 'November', '', 'admin', NULL, '2023-09-19 05:28:49', '2023-09-19 05:28:49'),
(870, 'MONTH', '12', 'December', '', 'admin', NULL, '2023-09-19 05:28:56', '2023-09-19 05:28:56'),
(871, 'YEAR', '1', '1  Year', '', 'admin', NULL, '2023-09-19 05:30:06', '2023-09-19 05:30:06'),
(872, 'YEAR', '2', '2  Years', '', 'admin', NULL, '2023-09-19 05:30:20', '2023-09-19 05:30:20'),
(873, 'YEAR', '3', '3  Years', '', 'admin', NULL, '2023-09-19 05:30:27', '2023-09-19 05:30:27'),
(874, 'YEAR', '4', '4  Years', '', 'admin', NULL, '2023-09-19 05:30:39', '2023-09-19 05:30:39'),
(875, 'YEAR', '5', '5  Years', '', 'admin', NULL, '2023-09-19 05:30:50', '2023-09-19 05:30:50'),
(876, 'YEAR', '6', '6  Years', '', 'admin', NULL, '2023-09-19 05:31:02', '2023-09-19 05:31:02'),
(877, 'YEAR', '7', '7  Years', '', 'admin', NULL, '2023-09-19 05:31:09', '2023-09-19 05:31:09'),
(878, 'YEAR', '8', '8  Years', '', 'admin', NULL, '2023-09-19 05:31:17', '2023-09-19 05:31:17'),
(879, 'YEAR', '9', '9  Years', '', 'admin', NULL, '2023-09-19 05:31:25', '2023-09-19 05:31:25'),
(880, 'YEAR', '10', '10  Years', '', 'admin', NULL, '2023-09-19 05:31:33', '2023-09-19 05:31:33'),
(881, 'YEAR', '10+', 'Above 10 Years', '', 'admin', NULL, '2023-09-19 05:31:56', '2023-09-19 05:31:56'),
(882, 'YEAR', '15+', 'Above 15  Years', '', 'admin', NULL, '2023-09-19 05:32:14', '2023-09-19 05:32:14'),
(883, 'YEAR', '20+', 'Above 20  Years', '', 'admin', NULL, '2023-09-19 05:32:31', '2023-09-19 05:32:31'),
(884, 'YEAR', '25+', 'Above 25  Years', '', 'admin', NULL, '2023-09-19 05:33:00', '2023-09-19 05:33:00'),
(885, 'YEAR', '30+', 'Above 30  Years', '', 'admin', NULL, '2023-09-19 05:33:13', '2023-09-19 05:33:13'),
(886, 'TBLTYP', 'P', 'Parameter', '', 'cwq', NULL, '2023-09-19 07:43:38', '2023-09-19 07:43:38'),
(887, 'TBLTYP', 'F', 'Functional', '', 'cwq', NULL, '2023-09-19 07:43:49', '2023-09-19 07:43:49'),
(888, 'TBLTYPE', 'F', 'Functional', '', 'aqilah', NULL, '2023-09-19 09:12:59', '2023-09-19 09:12:59'),
(889, 'TBLTYPE', 'P', 'Parameter', '', 'aqilah', NULL, '2023-09-19 09:13:09', '2023-09-19 09:13:09'),
(1221, 'DAY', 'MON', 'Monday', '', 'cwq', NULL, '2023-09-20 10:24:30', '2023-09-20 10:24:30'),
(1222, 'DAY', 'TUE', 'Tuesday', '', 'cwq', NULL, '2023-09-20 10:24:38', '2023-09-20 10:24:38'),
(1223, 'DAY', 'WED', 'Wednesday', '', 'cwq', NULL, '2023-09-20 10:24:43', '2023-09-20 10:24:43'),
(1224, 'DAY', 'THU', 'Thursdayu', '', 'cwq', NULL, '2023-09-20 10:24:49', '2023-09-20 10:24:49'),
(1225, 'DAY', 'FRI', 'Friday', '', 'cwq', NULL, '2023-09-20 10:24:55', '2023-09-20 10:24:55'),
(1226, 'DAY', 'SAT', 'Saturday', '', 'cwq', NULL, '2023-09-20 10:25:01', '2023-09-20 10:25:01'),
(1227, 'DAY', 'SUN', 'Sunday', '', 'cwq', NULL, '2023-09-20 10:25:06', '2023-09-20 10:25:06'),
(1743, 'zz', 'T10', 'T10', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1744, 'zz', 'T11', 'T11', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1745, 'zz', 'T12', 'T12', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1746, 'zz', 'T13', 'T13', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1747, 'zz', 'T14', 'T14', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1748, 'zz', 'T15', 'T15', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1749, 'zz', 'T16', 'T16', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1750, 'zz', 'T17', 'T17', '', 'leeck', NULL, '2023-09-20 09:18:37', '2023-09-20 09:18:37'),
(1756, 'VENSVCTYPE', 'TOW', 'Towing', '', 'admin', NULL, '2023-09-22 07:14:25', '2023-09-22 07:14:25'),
(1757, 'VENSVCTYPE', 'BATT', 'Battery Replacement', '', 'admin', NULL, '2023-09-22 07:14:56', '2023-09-22 07:14:56'),
(1758, 'VENSVCTYPE', 'JSTR', 'Jump Start', '', 'admin', NULL, '2023-09-22 07:15:17', '2023-09-22 07:15:17'),
(1759, 'VENSVCTYPE', 'ENQ', 'Enquiry', '', 'admin', NULL, '2023-09-22 07:15:41', '2023-09-22 07:15:41'),
(1760, 'VENSVCTYPE', 'ACC', 'Accident', '', 'admin', NULL, '2023-09-22 07:15:52', '2023-09-22 07:15:52'),
(1761, 'VENSVCTYPE', 'OTH', 'Other Services', '', 'admin', NULL, '2023-09-22 07:16:07', '2023-09-22 07:16:07'),
(1762, 'RPTYEAR', '2023', '2023', '', 'quintonpyx', NULL, '2023-09-24 12:28:50', '2023-09-24 12:28:50'),
(1763, 'TRXISS', 'ACC', 'Accident', '', 'quintonpyx', NULL, '2023-09-25 06:55:36', '2023-09-25 06:55:36'),
(1764, 'TRXISS', 'BATT', 'Battery Replacement	', '', 'quintonpyx', NULL, '2023-09-25 07:19:40', '2023-09-25 07:19:40'),
(1765, 'TRXISS', 'ENQ', 'Enquiry', '', 'quintonpyx', NULL, '2023-09-25 07:19:54', '2023-09-25 07:19:54'),
(1766, 'TRXISS', 'JSTR', 'Jump Start	', '', 'quintonpyx', NULL, '2023-09-25 07:20:02', '2023-09-25 07:20:02'),
(1767, 'TRXISS', 'OTH', 'Other Services	', '', 'quintonpyx', NULL, '2023-09-25 07:20:10', '2023-09-25 07:20:10'),
(1768, 'TRXISS', 'TOW', 'Towing', '', 'quintonpyx', NULL, '2023-09-25 07:20:19', '2023-09-25 07:20:19'),
(1769, 'WRSSVCTYPE', 'AURP', 'Automobile Repair', '', 'janice', NULL, '2023-09-26 03:06:36', '2023-09-26 03:06:36'),
(1770, 'WRSSVCTYPE', 'BRAKE', 'Brake Systems', '', 'janice', NULL, '2023-09-26 03:06:52', '2023-09-26 03:06:52'),
(1771, 'WRSSVCTYPE', 'ENGINE', 'Engine Repair', '', 'janice', NULL, '2023-09-26 03:07:12', '2023-09-26 03:07:12'),
(1772, 'WRSSVCTYPE', 'OIL', 'Oil Changes', '', 'janice', NULL, '2023-09-26 03:07:46', '2023-09-26 03:07:46'),
(1773, 'WRSSVCTYPE', 'DIAGN', 'Diagnosis', '', 'janice', NULL, '2023-09-26 03:08:13', '2023-09-26 03:08:13'),
(1774, 'WRSSVCTYPE', 'BLOW', 'Blowers', '', 'janice', NULL, '2023-09-26 03:08:30', '2023-09-26 03:08:30'),
(1775, 'WRSSVCTYPE', 'WIPER', 'Windshield Wipers', '', 'janice', NULL, '2023-09-26 03:10:36', '2023-09-26 03:10:36'),
(1776, 'WRSSVCTYPE', 'TYRE', 'Tyre Service', '', 'janice', NULL, '2023-09-26 03:31:16', '2023-09-26 03:31:16'),
(1777, 'WSCIND', 'SKL', 'Skill', '', 'quintonpyx', NULL, '2023-09-26 03:46:35', '2023-09-26 03:46:35'),
(1778, 'WSCIND', 'SVC', 'Service ', '', 'quintonpyx', NULL, '2023-09-26 03:46:44', '2023-09-26 03:46:44'),
(1779, 'WSCIND', 'CMK', 'Car Make', '', 'quintonpyx', NULL, '2023-09-26 03:46:51', '2023-09-26 03:46:51'),
(1781, 'UPLTYPE', 'CAR', 'Cars Make', '', 'admin', 'admin', '2023-10-26 07:45:18', '2023-11-14 09:23:31'),
(1784, 'UPLTYPE', 'WRS', 'Workshops', '', 'admin', 'admin', '2023-10-26 07:45:38', '2023-11-14 09:23:19'),
(1786, 'AFTCDE', 'asd', 'asd', '', 'quintonpyx', NULL, '2023-11-14 08:01:27', '2023-11-14 08:01:27'),
(1787, 'TRXSTS', 'D', 'Towing To Destination', '', 'admin', NULL, '2023-11-14 08:07:36', '2023-11-14 08:07:36'),
(1788, 'AFTCDE', 'etstea', 'ase', '', 'quintonpyx', NULL, '2023-11-14 08:08:50', '2023-11-14 08:08:50'),
(1789, 'DESTYPE', 'LA', 'LIam Approved', '', 'admin', NULL, '2023-11-14 08:20:23', '2023-11-14 08:20:23'),
(1790, 'DESTYPE', 'O', 'Other Destination', '', 'admin', NULL, '2023-11-14 08:20:36', '2023-11-14 08:20:36'),
(1791, 'DESTYPE', 'P', 'Panel Workshop', '', 'admin', NULL, '2023-11-14 08:20:54', '2023-11-14 08:20:54'),
(1792, 'WRSSTS', 'S', 'Suspended', '', 'admin', NULL, '2023-11-14 08:30:11', '2023-11-14 08:30:11'),
(1793, 'BANK', 'CIMB', 'CIMB Bank', '', 'admin', NULL, '2023-11-14 08:43:16', '2023-11-14 08:43:16'),
(1794, 'BANK', 'PBB', 'Public Bank', '', 'admin', NULL, '2023-11-14 08:43:39', '2023-11-14 08:43:39'),
(1795, 'BANK', 'MBB', 'Maybank', '', 'admin', NULL, '2023-11-14 08:43:54', '2023-11-14 08:43:54'),
(1796, 'BANK', 'RHB', 'RHB Bank', '', 'admin', NULL, '2023-11-14 08:44:11', '2023-11-14 08:44:11'),
(1797, 'BANK', 'AFB', 'Affin Bank', '', 'admin', NULL, '2023-11-14 08:44:26', '2023-11-14 08:44:26'),
(1798, 'BANK', 'ALB', 'Alliance Bank', '', 'admin', NULL, '2023-11-14 08:44:45', '2023-11-14 08:44:45'),
(1799, 'BANK', 'AGB', 'Agro Bank', '', 'admin', NULL, '2023-11-14 08:45:00', '2023-11-14 08:45:00'),
(1800, 'BANK', 'AMB', 'AmBank', '', 'admin', NULL, '2023-11-14 08:45:20', '2023-11-14 08:45:20'),
(1801, 'BANK', 'BIMB', 'Bank Islam', '', 'admin', NULL, '2023-11-14 08:45:35', '2023-11-14 08:45:35'),
(1802, 'BANK', 'BKR', 'Bank Kerjasama Rakyat', '', 'admin', NULL, '2023-11-14 08:45:57', '2023-11-14 08:45:57'),
(1803, 'BANK', 'BMB', 'Bank Muamalat', '', 'admin', NULL, '2023-11-14 08:46:20', '2023-11-14 08:46:20'),
(1804, 'BANK', 'BSN', 'BSN', '', 'admin', NULL, '2023-11-14 08:46:33', '2023-11-14 08:46:33'),
(1805, 'BANK', 'HSBC', 'HSBC Bank', '', 'admin', NULL, '2023-11-14 08:46:50', '2023-11-14 08:46:50'),
(1806, 'BANK', 'KFH', 'Kuwait Finance House', '', 'admin', NULL, '2023-11-14 08:47:25', '2023-11-14 08:47:25'),
(1807, 'BANK', 'OCBC', 'OCBC Bank', '', 'admin', NULL, '2023-11-14 08:47:41', '2023-11-14 08:47:41'),
(1808, 'BANK', 'SCB', 'Standard Chartered Bank', '', 'admin', NULL, '2023-11-14 08:48:21', '2023-11-14 08:48:21'),
(1809, 'BANK', 'UOB', 'UOB', '', 'admin', NULL, '2023-11-14 08:48:42', '2023-11-14 08:48:42'),
(1810, 'RPTYEAR', '2024', '2024', '', 'admin', NULL, '2023-11-14 08:59:17', '2023-11-14 08:59:17');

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
(184, 'ASGMTD', 'Assignment Method', 'Assignment Method', 10, NULL, NULL, NULL, NULL, '2022-06-15 06:19:18', '2022-06-15 06:19:18'),
(185, 'ACTCDE', 'Action Code', 'Action Code', 10, NULL, NULL, NULL, 'janice', '2022-06-17 05:01:48', '2022-10-25 07:04:48'),
(186, 'ACTIND', 'Activity Indicator', 'Activity Indicator', 10, NULL, NULL, NULL, NULL, '2022-06-17 05:01:48', '2022-06-17 05:01:48'),
(187, 'ACTSTS', 'Activity Status', 'Activity Status', 10, NULL, NULL, NULL, NULL, '2022-06-17 05:01:48', '2022-06-17 05:01:48'),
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
(250, 'APLSTS', 'Application Status', 'Application Status', 10, 'M', 'B', 'admin', 'admin', '2023-05-05 00:00:00', '2023-05-05 00:00:00'),
(251, 'CONTYPE', 'Content Type', NULL, 10, 'M', 'T', NULL, NULL, '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(253, 'PLNTYPE', 'Pricing Plan Type', 'Pricing Plan Type', 10, 'M', 'B', 'admin', 'admin', '2023-05-10 00:00:00', '2023-05-10 00:00:00'),
(254, 'PMTSTS', 'Payment Status', 'Payment Status', 3, 'M', 'T', 'leeck', NULL, '2023-06-07 04:23:11', '2023-06-07 04:23:11'),
(256, 'TRXSREF', 'Transaction Short Reference', 'Transaction Short Reference', 10, 'M', 'T', 'leeck', NULL, '2023-06-14 03:19:28', '2023-06-14 03:19:28'),
(257, 'TRXISS', 'Transaction issues', 'Transaction issues', 10, 'M', 'T', NULL, NULL, '2023-06-14 17:29:07', '2023-06-14 17:29:07'),
(258, 'RATTYP', 'Rating Type', '', 1, 'M', 'T', 'leeck', NULL, '2023-06-16 03:21:47', '2023-06-16 03:21:47'),
(260, 'TRXSTS', 'Transaction Status', '', 10, 'M', 'T', 'admin', NULL, '2023-06-25 12:51:42', '2023-06-25 12:51:42'),
(261, 'DSHTYPE', 'Dashboard Type', '', 1, 'M', 'T', 'admin', NULL, '2023-06-27 08:52:50', '2023-06-27 08:52:50'),
(262, 'AJAN', 'Janice Test 123', '1234', 5, 'O', 'B', 'admin', 'admin', '2023-07-31 07:42:31', '2023-07-31 07:43:11'),
(263, 'VENSTS', 'Service Provider Status', '', 3, 'M', 'B', 'admin', NULL, '2023-08-09 08:18:12', '2023-08-09 08:18:12'),
(264, 'ACT', 'Active', '', 3, 'M', 'B', 'admin', NULL, '2023-08-09 08:24:01', '2023-08-09 08:24:01'),
(265, 'SVCTYPE', 'Service Type', '', 10, 'M', 'B', 'admin', NULL, '2023-08-15 08:43:44', '2023-08-15 08:43:44'),
(266, 'WRSLPC', 'Workshop PIC', '', 10, 'M', 'T', 'cwq', NULL, '2023-08-15 09:36:14', '2023-08-15 09:36:14'),
(267, 'WRSSTS', 'Workshop Status', '', 10, 'M', 'T', 'cwq', NULL, '2023-08-15 09:37:01', '2023-08-15 09:37:01'),
(268, 'WRSTYPE', 'Workshop Type', '', 10, 'M', 'B', 'cwq', NULL, '2023-08-15 09:37:35', '2023-08-15 09:37:35'),
(269, 'SVCSKL', 'Service Skill', '', 10, 'M', 'B', 'admin', NULL, '2023-08-21 06:15:05', '2023-08-21 06:15:05'),
(270, 'CITY', 'City', '', 10, 'M', 'T', 'cwq', NULL, '2023-08-21 07:18:23', '2023-08-21 07:18:23'),
(271, 'YEAR', 'Year', '', 4, 'M', 'T', 'cwq', NULL, '2023-08-21 07:20:13', '2023-08-21 07:20:13'),
(283, 'saf', 'Language', 'asfd', 12, 'M', 'B', 'cwq', NULL, '2023-09-05 11:27:34', '2023-09-05 11:27:34'),
(288, 'BANK', 'Bank', '', 10, 'M', 'B', 'admin', NULL, '2023-09-07 09:29:23', '2023-09-07 09:29:23'),
(289, 'MONTH', 'Reporting Month', '', 10, 'M', 'T', 'cwq', 'admin', '2023-09-19 01:23:09', '2023-11-14 09:26:29'),
(291, 'TBLTYPE', 'Table Type', '', 2, 'M', 'T', 'aqilah', NULL, '2023-09-19 09:12:33', '2023-09-19 09:12:33'),
(292, 'DAY', 'Day', '', 10, 'O', 'T', 'cwq', NULL, '2023-09-20 10:24:10', '2023-09-20 10:24:10'),
(293, 'VENSVCTYPE', 'Service Provider Service Types', '', 10, 'O', 'T', 'admin', NULL, '2023-09-22 07:12:02', '2023-09-22 07:12:02'),
(294, 'RPTYEAR', 'Reporting Year', 'Reporting Year', 4, 'M', 'T', 'quintonpyx', NULL, '2023-09-24 12:28:21', '2023-09-24 12:28:21'),
(295, 'WRSSVCTYPE', 'Workshop Service Types', '', 10, 'M', 'T', 'janice', NULL, '2023-09-26 03:12:28', '2023-09-26 03:12:28'),
(296, 'WSCIND', 'Service / Skill Indicator', '', 5, 'M', 'T', 'quintonpyx', NULL, '2023-09-26 03:46:20', '2023-09-26 03:46:20'),
(297, 'UPLTYPE', 'Upload Type', 'Upload Typ', 10, 'M', 'T', 'admin', NULL, '2023-10-26 07:45:00', '2023-10-26 07:45:00'),
(298, 'quinton', 'dsafas', 'asfd', 2, 'O', 'B', 'quintonpyx', NULL, '2023-11-14 08:11:41', '2023-11-14 08:11:41'),
(299, 'DESTYPE', 'Destination Type', '', 2, 'M', 'T', 'admin', NULL, '2023-11-14 08:20:00', '2023-11-14 08:20:00');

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
(1, 10, 'Invalid Password Attempts &prpwdatm1', 5, 'Password required Minimum &prpwdlen Characters', 5, 'Password Change Interval - &prpwdfrq Days', 1, 'Please Enter At Least 1 Uppercase Character', 1, 'Please Enter At Least 1 Lowercase Character', 1, 'Please Enter At Least 1 Special Character', '@', 'Allowed Special Characters are &prspcchr', 1, 'Please Enter At Least 1 Numeric Character', 'admin', 'leeck', '2022-12-28 16:21:51', '2023-08-11 03:09:09');

-- --------------------------------------------------------

--
-- Table structure for table `prrpthis`
--

CREATE TABLE `prrpthis` (
  `id` int(11) NOT NULL,
  `prrptnme` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prrpttyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prrptgdt` datetime DEFAULT '2023-06-08 03:39:04',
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

--
-- Dumping data for table `prrpttmp`
--

INSERT INTO `prrpttmp` (`id`, `prrptcde`, `prrptttl`, `prrptscd`, `prrpttyp`, `prrptsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'TCK', 'Ticket', 'data:text/html;charset=utf-8,\n        <div style=\"display:flex;flex-direction:row;justify-content:space-between\">\n        <div style=\"margin-left:1;\"><small style=\"position:relative;top:10px;\">%23%40PRINTDATE%23%40</small><h1 style=\"font-size:15;color:%23be0404;\">RSA Ticket Report</h1></div>\n        <h1 style=\"font-size:15;margin-right:19;color:%23c1a51a;\">%23%40DATE%23%40</h1>\n        </div>\n        <table border=\"1\" style=\"text-align:center;color:%234557a1; page-break-after:always;\">\n        <tr style=\"font-size:10; color:%236ebe2d;\"><th>Transaction Date</th> <th>Ticket Number</th> <th>Car Reg Number</th> <th>Customer Name</th> <th>Car Make/Model</th> <th>Service Type</th> <th>Incident Location (City,State)</th> <th>Assigned To Workshop</th> <th>Estimate Time Arrival</th> <th>Actual Time Arrival</th> <th>Actual Duration</th> <th>Status</th></tr>\n        <tr style=\"font-size:10;text-align:center\">\n        <td>    \n        ', 'TCK', 'Y', 'admin', 'admin', '2023-09-11 05:51:19', '2023-09-11 05:51:19'),
(2, 'SLA', 'SLA', 'data:text/html;charset=utf-8,\n        <div style=\"display:flex;flex-direction:row;justify-content:space-between\">\n        <div style=\"margin-left:0;\"><small style=\"position:relative;top:10px;\">%23%40PRINTDATE%23%40</small><h1 style=\"font-size:10;color:%23000000;\">Roadside Assistance Requests SLA Report</h1></div>\n        <h1 style=\"font-size:10;margin-right:0;color:%23000000;\">%23%40DATE%23%40</h1>\n        </div>\n        <table border=\"1\" style=\"text-align:center;color:%23000000; page-break-after:always;\">\n        <tr style=\"font-size:10; color:%23000000;\"><th>Request Date</th> <th>Ticket Number</th> <th>Service Type</th> <th>Workshop Name</th> <th>Mechanic Name</th> <th>Estimated Time Arrival</th> <th>Actual Time Arrival</th> <th>SLA Duration</th> <th>Actual Duration</th> <th>Exceeded SLA?</th></tr>\n        <tr style=\"font-size:10;text-align:center\">\n        <td>    \n        ', 'ETA', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 15:41:23', '2023-09-24 15:41:23'),
(3, 'CAT', 'Cat', 'data:text/html;charset=utf-8,\n        <div style=\"display:flex;flex-direction:row;justify-content:space-between\">\n        <div style=\"margin-left:0;\"><small style=\"position:relative;top:10px;\">%23%40PRINTDATE%23%40</small><h1 style=\"font-size:10;color:%23000000;\">Roadside Assistance Category Report</h1></div>\n        <h1 style=\"font-size:10;margin-right:0;color:%23000000;\">%23%40DATE%23%40</h1>\n        </div>\n        <table border=\"1\" style=\"text-align:center;color:%23000000; page-break-after:always;\">\n        <tr style=\"font-size:10; color:%23000000;\"><th>Request Date</th> <th>Service Type</th> <th>Total Number of Request</th></tr>\n        <tr style=\"font-size:10;text-align:center\">\n        <td>    \n        ', 'CAT', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 07:23:02', '2023-09-25 07:23:02'),
(4, 'CRR', 'Reviews', 'data:text/html;charset=utf-8,\n        <div style=\"display:flex;flex-direction:row;justify-content:space-between\">\n        <div style=\"margin-left:0;\"><small style=\"position:relative;top:10px;\">%23%40PRINTDATE%23%40</small><h1 style=\"font-size:10;color:%23000000;\">Customer Review And Ratings Report</h1></div>\n        <h1 style=\"font-size:10;margin-right:0;color:%23000000;\">%23%40DATE%23%40</h1>\n        </div>\n        <table border=\"1\" style=\"text-align:center;color:%23000000; page-break-after:always;\">\n        <tr style=\"font-size:10; color:%23000000;\"><th>Request Date</th> <th>Ticket Number</th> <th>Owner Name</th> <th>Car Reg Name</th> <th>Service Type</th> <th>Workshop Name</th> <th>Mechanic Name</th> <th>Rating Date</th> <th>Star Rating</th> <th>Comment Title</th> <th>Comment Detail</th></tr>\n        <tr style=\"font-size:10;text-align:center\">\n        <td>    \n        ', 'CRR', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 07:23:13', '2023-09-25 07:23:13'),
(5, 'TRX', 'Trans', 'data:text/html;charset=utf-8,\n        <div style=\"display:flex;flex-direction:row;justify-content:space-between\">\n        <div style=\"margin-left:0;\"><small style=\"position:relative;top:10px;\">%23%40PRINTDATE%23%40</small><h1 style=\"font-size:10;color:%23000000;\">RSA Transactions Report</h1></div>\n        <h1 style=\"font-size:10;margin-right:0;color:%23000000;\">%23%40DATE%23%40</h1>\n        </div>\n        <table border=\"1\" style=\"text-align:center;color:%23000000; page-break-after:always;\">\n        <tr style=\"font-size:10; color:%23000000;\"><th>Request Date</th> <th>Workshop Name</th> <th>Total Request Received</th> <th>New</th> <th>In Progress</th> <th>Completed (Within SLA)</th> <th>Completed (Exceeded SLA)</th> <th>Cancelled</th></tr>\n        <tr style=\"font-size:10;text-align:center\">\n        <td>    \n        ', 'TRX', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 07:23:21', '2023-09-25 07:23:21');

-- --------------------------------------------------------

--
-- Table structure for table `pscarmdl`
--

CREATE TABLE `pscarmdl` (
  `id` int(11) NOT NULL,
  `psmkecde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmdlcde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmdldsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmdllds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmdlsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psmdlstd` datetime DEFAULT '2023-11-07 09:46:14',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscarmdl`
--

INSERT INTO `pscarmdl` (`id`, `psmkecde`, `psmdlcde`, `psmdldsc`, `psmdllds`, `psmdlsts`, `psmdlstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(63, 'Toyota', 'Cambry', 'Cambry', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(64, 'Toyota', 'Yaris', 'Yaris', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(65, 'Toyota', 'Avanza', 'Avanza', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(66, 'Toyota', 'Vios', 'Vios', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(67, 'Toyota', 'Rush', 'Rush', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(68, 'Toyota', 'Hilux', 'Hilux', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(69, 'Toyota', 'Altis', 'Altis', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(70, 'Toyota', 'Alphard', 'Alphard', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(71, 'Toyota', 'Vellfire', 'Vellfire', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(72, 'BWM', 'i7', 'i7', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(73, 'BWM', 'i5', 'i5', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(74, 'BWM', 'i4', 'i4', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(75, 'BWM', 'X1', 'X1', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(76, 'BWM', 'X3', 'X3', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(77, 'BWM', 'X5', 'X5', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(78, 'Chery', 'Omoda 5', 'Omoda 5', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(79, 'Chery', 'Tiggo 4 Pro', 'Tiggo 4 Pro', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(80, 'Chery', 'Tiggo 5x', 'Tiggo 5x', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(81, 'Chery', 'Tiggo 7 Pro', 'Tiggo 7 Pro', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(82, 'Chery', 'Tiggo 8 Pro', 'Tiggo 8 Pro', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(83, 'Honda', 'City', 'City', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(84, 'Honda', 'Civic', 'Civic', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(85, 'Honda', 'BRV', 'BRV', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(86, 'Honda', 'CRV', 'CRV', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(87, 'Honda', 'HRV', 'HRV', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(88, 'Honda', 'Accord', 'Accord', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(89, 'Honda', 'Odyssey', 'Odyssey', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(90, 'Honda', 'Jazz', 'Jazz', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(91, 'Chery', 'Arrizo 5', 'Arrizo 5', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(92, 'Perodua', 'Alza', 'Alza', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(93, 'Perodua', 'Myvi', 'Myvi', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(94, 'Proton', 'Saga', 'Saga', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(95, 'Proton', 'Iswara', 'Iswara', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(96, 'Proton', 'X50', 'X50', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(97, 'Proton', 'X70', 'X70', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(99, 'quinton', '123ewerffwfwafsd', 'quintonser', '', 'Y', '2023-11-14 08:51:03', 'quintonpyx', NULL, '2023-11-14 08:51:03', '2023-11-14 08:51:03'),
(100, 'Lexus', '', '', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(101, 'Maserati', '', '', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(102, 'Tesla', '', '', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48');

-- --------------------------------------------------------

--
-- Table structure for table `pscarmke`
--

CREATE TABLE `pscarmke` (
  `id` int(11) NOT NULL,
  `psmkecde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmkedsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmkelds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psmkests` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psmkestd` datetime DEFAULT '2023-11-07 09:46:14',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscarmke`
--

INSERT INTO `pscarmke` (`id`, `psmkecde`, `psmkedsc`, `psmkelds`, `psmkests`, `psmkestd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(12, 'Toyota', 'Toyota', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(13, 'BWM', 'BWM', 'aaa', 'N', '2023-11-14 11:18:02', NULL, 'quintonpyx', '2023-11-08 03:39:50', '2023-11-14 11:18:02'),
(14, 'Chery', 'Chery', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(15, 'Honda', 'Honda', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(16, 'Perodua', 'Perodua', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(17, 'Proton', 'Proton', NULL, 'Y', '2023-11-08 03:24:23', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(18, 'quinton', 'quinton', '', 'Y', '2023-11-14 08:29:11', 'quintonpyx', NULL, '2023-11-14 08:29:11', '2023-11-14 08:29:11'),
(19, 'Lexus', 'Lexus', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(20, 'Maserati', 'Maserati', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(21, 'Tesla', 'Tesla', NULL, 'Y', '2023-11-14 09:05:51', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48');

-- --------------------------------------------------------

--
-- Table structure for table `pscarsrs`
--

CREATE TABLE `pscarsrs` (
  `id` int(11) NOT NULL,
  `psmkecde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmdlcde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssrscde` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssrsdsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssrslds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pssrssts` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Y',
  `pssrsstd` datetime DEFAULT '2023-11-07 09:46:14',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscarsrs`
--

INSERT INTO `pscarsrs` (`id`, `psmkecde`, `psmdlcde`, `pssrscde`, `pssrsdsc`, `pssrslds`, `pssrssts`, `pssrsstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'quinton', '123ewerffwfwafsd', 'wreewr', 'awre', '', 'Y', '2023-11-14 09:06:55', 'quintonpyx', NULL, '2023-11-14 09:06:55', '2023-11-14 09:06:55'),
(2, 'BWM', 'i4', 'qqqq', 'sadf', '', 'Y', '2023-11-14 11:18:51', 'quintonpyx', NULL, '2023-11-14 11:18:51', '2023-11-14 11:18:51');

-- --------------------------------------------------------

--
-- Table structure for table `pscifmas`
--

CREATE TABLE `pscifmas` (
  `id` int(11) NOT NULL,
  `pscifuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifphn` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifeml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifsts` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Y',
  `pscifstd` datetime DEFAULT NULL,
  `pscifidn` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL,
  `psextuid` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pscifmas`
--

INSERT INTO `pscifmas` (`id`, `pscifuid`, `pscifnme`, `pscifphn`, `pscifeml`, `pscifsts`, `pscifstd`, `pscifidn`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`, `psextuid`) VALUES
(1, 'C100021', 'Janice Soo', '0107667933', 'soowl2020@gmail.com', 'Y', NULL, '', 'admin1', 'admin1', '2023-09-14 06:27:05', '2023-09-14 06:27:05', 'GP8'),
(2, 'C100022', 'Wen Qi Chia', '060166260792', 'chiawq@33digitec.com10', 'Y', NULL, '', 'admin1', 'admin1', '2023-09-14 06:35:23', '2023-09-14 06:35:23', 'GP1');

-- --------------------------------------------------------

--
-- Table structure for table `psdocmas`
--

CREATE TABLE `psdocmas` (
  `id` int(11) NOT NULL,
  `psdocfnm` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdoconm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdocudt` datetime DEFAULT '2023-08-16 06:44:36',
  `psdoctyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '1',
  `psdocext` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psdocmas`
--

INSERT INTO `psdocmas` (`id`, `psdocfnm`, `psdoconm`, `psdocudt`, `psdoctyp`, `psdocext`, `createdAt`, `updatedAt`) VALUES
(1, '085f15ba-ef82-4f82-b1d3-6a0e07f5e71a.png', 'GoOmnisend-Page-11.drawio.png', '2023-08-16 06:44:36', '1', '.png', '2023-08-16 06:44:41', '2023-08-16 06:44:41'),
(2, 'fb9ccfb3-1d12-4e01-8315-1de1a48306d5.jpg', 'KK.jpg', '2023-08-16 06:44:36', '1', '.jpg', '2023-08-16 07:49:10', '2023-08-16 07:49:10'),
(3, '4089c6d6-7c39-4682-8b5a-dc05203098ae.jpg', 'England_Roads_London_471580_3840x2400.jpg', '2023-08-16 06:44:36', '1', '.jpg', '2023-08-16 07:49:11', '2023-08-16 07:49:11'),
(4, 'fb353bdc-5918-4f5c-b996-5d404dd24dca.png', 'flowchart.png', '2023-08-21 09:35:38', '1', '.png', '2023-08-22 10:58:28', '2023-08-22 10:58:28'),
(5, '2010dfaa-95da-4e78-824e-30537dbdef5c.pdf', 'Untitled Diagram.drawio (1).pdf', '2023-08-21 09:35:38', '1', '.pdf', '2023-08-22 10:59:02', '2023-08-22 10:59:02'),
(6, '23cee380-f9e5-4f1b-9687-873955422ffb.png', 'flowchart.png', '2023-08-21 09:35:38', '1', '.png', '2023-08-22 10:59:05', '2023-08-22 10:59:05'),
(7, '3be527c8-6dae-4569-87cc-e90dd22b686b.png', 'flowchart.png', '2023-08-21 09:35:38', '1', '.png', '2023-08-22 11:06:58', '2023-08-22 11:06:58'),
(8, 'b7994220-b5ee-4027-a3ca-d2cfbb60ae2b.jpg', 'letter_quinton pang yi xuan_03082023.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:08:53', '2023-08-22 11:08:53'),
(9, '5607e549-7c76-4b9f-b840-20d90c5ea169.png', 'flowchart.png', '2023-08-21 09:35:38', '1', '.png', '2023-08-22 11:16:27', '2023-08-22 11:16:27'),
(10, '4ba98e9c-6823-47fb-9687-00d18638940a.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:33:57', '2023-08-22 11:33:57'),
(11, '6003dc82-e312-4cc8-a5ce-38a0d048106f.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:36:45', '2023-08-22 11:36:45'),
(12, '325b3e67-bf08-4ad9-99a2-f255ad0a3392.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:37:26', '2023-08-22 11:37:26'),
(13, 'e644e0f8-45ab-438d-9e4a-059a09607db6.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:37:52', '2023-08-22 11:37:52'),
(14, '52488712-0424-41bd-bc5c-a16700ea6f25.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-21 09:35:38', '1', '.jpg', '2023-08-22 11:38:58', '2023-08-22 11:38:58'),
(15, '0b983ee8-8095-418b-be39-f629a778694d.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:40:45', '2023-08-22 11:40:45'),
(16, '8daecf1c-cd15-4aa9-907a-dc06d1bc0187.png', 'flowchart.png', '2023-08-22 11:40:34', '1', '.png', '2023-08-22 11:41:24', '2023-08-22 11:41:24'),
(17, '1d2fc964-403b-4ae1-ba6c-7f47b90e8ace.png', 'flowchart.png', '2023-08-22 11:40:34', '1', '.png', '2023-08-22 11:42:06', '2023-08-22 11:42:06'),
(18, '54c010f3-f8ff-4290-ab48-1e613eb3ce46.png', 'flowchart.png', '2023-08-22 11:40:34', '1', '.png', '2023-08-22 11:42:15', '2023-08-22 11:42:15'),
(19, '35dd6d20-4600-4183-a086-76a547020173.png', 'flowchart.png', '2023-08-22 11:40:34', '1', '.png', '2023-08-22 11:43:50', '2023-08-22 11:43:50'),
(20, 'cd3c9918-d198-412e-b129-78a3c376299c.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:44:05', '2023-08-22 11:44:05'),
(21, 'ea3c1ddf-b0ce-4484-8471-dff638539b25.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:44:12', '2023-08-22 11:44:12'),
(22, 'a2541035-cded-47ce-b209-9218fd9a773b.png', 'flowchart.png', '2023-08-22 11:40:34', '1', '.png', '2023-08-22 11:44:12', '2023-08-22 11:44:12'),
(23, '506271f8-c96c-4922-af40-dad890c95224.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:55:38', '2023-08-22 11:55:38'),
(24, '54564e50-f9bb-4fab-ae43-82304c96c09d.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:55:40', '2023-08-22 11:55:40'),
(25, 'bac8064e-6757-4a95-bccf-a7a1d479295d.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:40:34', '1', '.jpg', '2023-08-22 11:55:40', '2023-08-22 11:55:40'),
(26, '65655d36-bedf-47b6-b2b5-6a2299161fb9.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:04', '2023-08-22 11:57:04'),
(27, '85359bbe-a86b-47a1-bafd-17be643de86b.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:06', '2023-08-22 11:57:06'),
(28, 'cac9f124-3066-4c64-aea1-99e0b4668844.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:06', '2023-08-22 11:57:06'),
(29, '26580512-4a52-47a9-bb57-66a0e3c50a2d.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:12', '2023-08-22 11:57:12'),
(30, '306589e6-e868-40fd-9a57-3a5372a55c49.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:12', '2023-08-22 11:57:12'),
(31, 'b6d01fb7-b751-4d4b-807a-450a6e0d65f1.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:29', '2023-08-22 11:57:29'),
(32, 'c245c60e-8d62-4cdf-868e-ff558b414773.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:57:29', '2023-08-22 11:57:29'),
(33, '069f51c8-f980-4bcf-b80d-cae57010ecf5.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:58:28', '2023-08-22 11:58:28'),
(34, '4ade8aba-a37c-4f7d-863b-88fcd9d7d019.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:58:29', '2023-08-22 11:58:29'),
(35, '95874643-114a-45dd-9159-e63459952f5e.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:59:34', '2023-08-22 11:59:34'),
(36, '62123994-49d9-48b6-9ab2-95f661311c65.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:59:50', '2023-08-22 11:59:50'),
(37, 'b585779f-0806-4f69-b42a-042b7c294de5.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:56:28', '1', '.jpg', '2023-08-22 11:59:50', '2023-08-22 11:59:50'),
(38, 'bbeabb72-a5ba-4623-b0bc-a1f2b23ad1a3.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 12:00:29', '2023-08-22 12:00:29'),
(39, '3f012d92-e799-458c-a8e8-d837eed674ba.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 12:02:03', '2023-08-22 12:02:03'),
(40, '03d3897f-2f9f-4dd5-ae1d-d93888e09df1.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 12:03:12', '2023-08-22 12:03:12'),
(41, 'b8cc40f0-1663-4f68-84f8-0e35cbac5f2d.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 12:06:21', '2023-08-22 12:06:21'),
(42, 'b34930aa-076e-4d42-87e5-fd9a4f9360aa.jpg', '2018.09.22_大连商演_邓紫棋_(1).jpg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 13:32:52', '2023-08-22 13:32:52'),
(43, 'e1862fd9-cf53-4ca9-8924-01270a2e3e30.jpg', '20230821_184527.jpg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 13:33:42', '2023-08-22 13:33:42'),
(44, 'a7703e03-06f5-435a-ac90-fca3c2e65b10.jpg', '20230821_184527.jpg', '2023-08-22 11:59:57', '1', '.jpg', '2023-08-22 13:33:43', '2023-08-22 13:33:43'),
(45, 'e1c55e64-019e-4c1b-a825-c07c40a053d7.png', 'dlr_back2.png', '2023-08-22 13:34:49', '1', '.png', '2023-08-23 06:27:54', '2023-08-23 06:27:54'),
(46, 'f1420f92-57eb-4bdc-9fe0-5ecfab21e19e.png', 'dlr_back2.png', '2023-08-23 06:34:38', '1', '.png', '2023-08-23 06:35:42', '2023-08-23 06:35:42'),
(47, '334d31d0-13c4-4451-92b9-c7e6318339b6.png', 'dlr_back2.png', '2023-08-23 06:34:38', '1', '.png', '2023-08-23 06:35:42', '2023-08-23 06:35:42'),
(48, 'a2322ac6-b24c-4f68-a941-9e1626f9dca4.png', 'dlr_back2.png', '2023-08-23 06:34:38', '1', '.png', '2023-08-23 06:35:42', '2023-08-23 06:35:42'),
(49, '334d31d0-13c4-4451-92b9-c7e6318339b6.png', '334d31d0-13c4-4451-92b9-c7e6318339b6.png', '2023-08-23 06:34:38', '1', '', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(50, '', '', '2023-08-23 06:34:38', '1', '', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(51, '8a4d0389-8b69-47a0-b2b3-9121afcd0e12.png', 'dlr_back2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:40:15', '2023-08-23 06:40:15'),
(52, 'b038a5db-197b-4af1-8d5a-b969217dedfb.png', 'dlr_navicon2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:40:32', '2023-08-23 06:40:32'),
(53, '3d9debef-9c0c-4812-ae1c-08c3db9cf360.png', 'dlr_navicon2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:40:32', '2023-08-23 06:40:32'),
(54, '2e0a090e-3dd6-4fe4-b819-e9a3d5b08fb1.png', 'dlr_navicon2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:40:32', '2023-08-23 06:40:32'),
(55, '0e4766b9-d4ce-4779-81fb-d4a647d4030b.png', 'dlr_back2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:55:26', '2023-08-23 06:55:26'),
(56, 'dbd77d0f-3a0a-4951-be89-def716278971.png', 'dlr_back2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:56:42', '2023-08-23 06:56:42'),
(57, 'c9f7c40c-1f34-4672-aec1-945769bef2a8.png', 'dlr_navicon2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:56:42', '2023-08-23 06:56:42'),
(58, 'dbd77d0f-3a0a-4951-be89-def716278971.png', 'dbd77d0f-3a0a-4951-be89-def716278971.png', '2023-08-23 06:38:43', '1', '', '2023-08-23 06:56:42', '2023-08-23 06:56:42'),
(59, 'c9f7c40c-1f34-4672-aec1-945769bef2a8.png', 'c9f7c40c-1f34-4672-aec1-945769bef2a8.png', '2023-08-23 06:38:43', '1', '', '2023-08-23 06:56:42', '2023-08-23 06:56:42'),
(60, '0e4766b9-d4ce-4779-81fb-d4a647d4030b.png', '0e4766b9-d4ce-4779-81fb-d4a647d4030b.png', '2023-08-23 06:38:43', '1', '', '2023-08-23 06:56:42', '2023-08-23 06:56:42'),
(61, '4052a16e-b49a-4875-89b7-cd9e04110d29.png', 'dlr_logo2.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 06:56:57', '2023-08-23 06:56:57'),
(62, 'c9c23eda-b887-4f19-bf0b-5cf501e1c8ac.png', '10.png', '2023-08-23 06:38:43', '1', '.png', '2023-08-23 07:35:53', '2023-08-23 07:35:53'),
(63, '0ecdb7b6-fd79-4c04-b3d2-2e06b37b5828.png', 'Screenshot 2023-08-23 155853.png', '2023-08-23 07:46:55', '1', '.png', '2023-08-23 07:59:01', '2023-08-23 07:59:01'),
(64, '6ecefb9d-e2cc-4637-818a-3819834b7417.png', '9.png', '2023-08-23 09:03:29', '1', '.png', '2023-08-23 23:22:46', '2023-08-23 23:22:46'),
(65, '06bb780b-a5d9-4c12-a640-c2f3f9c279da.png', '8.png', '2023-08-23 09:03:29', '1', '.png', '2023-08-23 23:22:51', '2023-08-23 23:22:51'),
(66, '8d062556-bd75-4295-ba86-e43edbdd091c.png', '2.png', '2023-08-23 09:03:29', '1', '.png', '2023-08-23 23:22:51', '2023-08-23 23:22:51'),
(67, '6ecefb9d-e2cc-4637-818a-3819834b7417.png', '622d4bf3-2dae-485e-8668-2f8dbaf64352', '2023-08-23 09:03:29', '1', '', '2023-08-23 23:22:51', '2023-08-23 23:22:51'),
(68, '06bb780b-a5d9-4c12-a640-c2f3f9c279da.png', '097d0de8-e97f-4310-8c19-cf8d2aedacc9', '2023-08-23 09:03:29', '1', '', '2023-08-23 23:22:51', '2023-08-23 23:22:51'),
(69, '8d062556-bd75-4295-ba86-e43edbdd091c.png', '975a46b5-e3c7-4729-95fe-0032c45f7588', '2023-08-23 09:03:29', '1', '', '2023-08-23 23:22:51', '2023-08-23 23:22:51'),
(70, '2245421a-7060-4665-ac83-8e30addc373c.jpg', 'IMG-20230823-WA0001.jpg', '2023-08-24 09:02:44', '1', '.jpg', '2023-08-24 09:25:24', '2023-08-24 09:25:24'),
(71, '2245421a-7060-4665-ac83-8e30addc373c.jpg', '021bb237-0b22-47c7-9fb7-f59efab1d4fd', '2023-08-24 09:02:44', '1', '', '2023-08-24 09:25:25', '2023-08-24 09:25:25'),
(72, '23043254-25ab-4853-9bd8-f4428f716155.png', 'Artboard 1 – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:43', '2023-08-29 11:15:43'),
(73, '6602a119-bb77-4973-99fd-8c33a7a7af42.png', 'Artboard 1 copy – 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:43', '2023-08-29 11:15:43'),
(74, '24b5bc39-324a-487a-801d-0de276744b8b.png', 'Artboard 1 – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:49', '2023-08-29 11:15:49'),
(75, '718250c0-46a8-44d4-b251-0cbb057fcbbd.png', 'Artboard 1 copy – 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:49', '2023-08-29 11:15:49'),
(76, '722ac326-2402-43e6-8b1c-b89f3ab777e0.png', 'Artboard 1 – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:53', '2023-08-29 11:15:53'),
(77, 'bfb7d783-e949-4b82-9214-ee81ddda23dc.png', 'Artboard 1 copy – 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:15:53', '2023-08-29 11:15:53'),
(78, '7376448e-c247-4603-b97a-8a3e0e202f0d.png', 'Artboard 1 – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:18:50', '2023-08-29 11:18:50'),
(79, '126ef9c0-34ca-4f78-b8b8-7fb34c5fb9a4.png', 'Artboard 1 copy – 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:18:50', '2023-08-29 11:18:50'),
(80, '7376448e-c247-4603-b97a-8a3e0e202f0d.png', '8bc18cf5-2e13-4ad8-9148-2ae8e70def33', '2023-08-24 09:02:44', '1', '', '2023-08-29 11:18:50', '2023-08-29 11:18:50'),
(81, '126ef9c0-34ca-4f78-b8b8-7fb34c5fb9a4.png', 'e8bb5454-4ce0-4fb0-ae7c-0cf088343e79', '2023-08-24 09:02:44', '1', '', '2023-08-29 11:18:50', '2023-08-29 11:18:50'),
(82, '3ce1d28e-ea3f-4dbc-a710-fb1a86e71b0e.png', 'Artboard 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:35:54', '2023-08-29 11:35:54'),
(83, '98da4634-4fdb-4f81-bb3b-a50210ae526d.png', 'First Page – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:35:54', '2023-08-29 11:35:54'),
(84, 'f3308ada-4127-42dd-9b34-6a7aa27604cb.png', 'Artboard 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:36:02', '2023-08-29 11:36:02'),
(85, '8b876c02-f390-49cf-999a-a417cfef5581.png', 'First Page – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:36:02', '2023-08-29 11:36:02'),
(86, 'c313b25e-2480-4fb8-acb2-837560f83896.png', 'Artboard 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:38:00', '2023-08-29 11:38:00'),
(87, 'df69d43d-987b-4af8-b612-70594463ebab.png', 'First Page – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:38:00', '2023-08-29 11:38:00'),
(88, 'e2ab745a-eaad-48ff-9336-322aceb7dad2.png', 'Artboard 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:41:08', '2023-08-29 11:41:08'),
(89, 'b2fe7945-1a77-4cc0-939e-9f9cfd56fac2.png', 'First Page – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:41:08', '2023-08-29 11:41:08'),
(90, '4b43ae14-360b-4454-b3d2-18c60875fa8e.png', 'Artboard 1.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:46:56', '2023-08-29 11:46:56'),
(91, '93b24ceb-b695-4b67-be9f-aa5baead6b01.png', 'First Page – 2.png', '2023-08-24 09:02:44', '1', '.png', '2023-08-29 11:46:56', '2023-08-29 11:46:56'),
(92, '3cc4dc26-021e-4497-8ae2-c2de11c62aaa.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:18:07', '2023-08-29 14:18:07'),
(93, '25d652a2-fe0a-4c18-8057-97a063ddada4.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(94, '80d027af-825d-4063-88d1-0b7ab6d113aa.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(95, '25d652a2-fe0a-4c18-8057-97a063ddada4.jpg', '6c277591-b10a-4db3-a81f-9bf97bd7e0b1', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(96, '80d027af-825d-4063-88d1-0b7ab6d113aa.jpg', '56807e02-ccba-46f7-985b-1d834c65377a', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(97, '3cc4dc26-021e-4497-8ae2-c2de11c62aaa.jpg', 'f7aed672-f125-4086-a9c1-f462d77de207', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(98, 'c12d6b9e-5696-4075-bace-e68565f49222.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:22:37', '2023-08-29 14:22:37'),
(99, '52cda2f1-ec79-4e7b-a87c-26e94e3635ea.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:23:50', '2023-08-29 14:23:50'),
(100, '15ce05b6-1275-4cc8-b379-ae6c793cd58d.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:23:50', '2023-08-29 14:23:50'),
(101, '52cda2f1-ec79-4e7b-a87c-26e94e3635ea.jpg', '53ddbaff-8d2c-4217-ad06-e851bf3236f8', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:23:50', '2023-08-29 14:23:50'),
(102, '15ce05b6-1275-4cc8-b379-ae6c793cd58d.jpg', '4cb92fca-f8a4-4925-86ac-e9abcef83295', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:23:50', '2023-08-29 14:23:50'),
(103, 'c12d6b9e-5696-4075-bace-e68565f49222.jpg', '2d17d91a-b56e-4fa2-8d34-465c986e8a91', '2023-08-29 12:36:06', '1', '', '2023-08-29 14:23:50', '2023-08-29 14:23:50'),
(104, 'e3654bc8-fd63-4b57-8222-20a6fd73a316.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-29 14:24:08', '2023-08-29 14:24:08'),
(105, '9e3e04ad-2346-48aa-94a1-0b7d3c4f6472.jpg', '20230830_075918.jpg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-30 01:53:24', '2023-08-30 01:53:24'),
(106, '2913c4a9-c074-4e16-9f08-4a44cba374a4.jpg', '20230830_075918.jpg', '2023-08-29 12:36:06', '1', '.jpg', '2023-08-30 01:53:25', '2023-08-30 01:53:25'),
(107, '2016154f-8b74-4dbe-9df8-bb6f23aaf7d3.jpg', '20230830_075918.jpg', '2023-08-30 01:54:58', '1', '.jpg', '2023-08-30 01:58:46', '2023-08-30 01:58:46'),
(108, '351c3324-acef-41f5-be4b-d3613ba96f79.jpg', '20230829_104523.jpg', '2023-08-30 01:54:58', '1', '.jpg', '2023-08-30 01:58:49', '2023-08-30 01:58:49'),
(109, '2016154f-8b74-4dbe-9df8-bb6f23aaf7d3.jpg', '3d6b0ff2-17a7-4ede-b35e-e4451ade0d6e', '2023-08-30 01:54:58', '1', '', '2023-08-30 01:58:53', '2023-08-30 01:58:53'),
(110, '351c3324-acef-41f5-be4b-d3613ba96f79.jpg', '11b5c46b-ddd1-4ae7-aa5d-c3869cc9c823', '2023-08-30 01:54:58', '1', '', '2023-08-30 01:58:53', '2023-08-30 01:58:53'),
(111, '43da21c6-3d21-4e2a-95a0-31bdb7c48669.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:21:02', '2023-08-30 02:21:02'),
(112, '430274e1-0deb-4608-bfa3-7909fcd67b3c.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:21:02', '2023-08-30 02:21:02'),
(113, '43da21c6-3d21-4e2a-95a0-31bdb7c48669.jpg', '8fb6ff43-c94a-4b10-b52e-9fa88d206bb9', '2023-08-30 02:11:17', '1', '', '2023-08-30 02:21:02', '2023-08-30 02:21:02'),
(114, '430274e1-0deb-4608-bfa3-7909fcd67b3c.jpg', '03cab879-4543-4a82-bebc-5eb27d7723a3', '2023-08-30 02:11:17', '1', '', '2023-08-30 02:21:02', '2023-08-30 02:21:02'),
(115, '8ba4701a-2d99-459f-a7b9-1787ecdf1429.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:11', '2023-08-30 02:25:11'),
(116, 'e4644b48-6fe9-4264-8772-fc7f930a02ee.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:11', '2023-08-30 02:25:11'),
(117, 'db575527-ff06-4398-970e-38903be9410b.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:11', '2023-08-30 02:25:11'),
(118, '1567add8-0fc3-448b-88f2-c0fd9248d770.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:11', '2023-08-30 02:25:11'),
(119, 'e0cb8a0e-f665-4328-b029-83d530762902.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:41', '2023-08-30 02:25:41'),
(120, 'c7d61039-d258-40d3-a313-e7b8473f2e3f.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:41', '2023-08-30 02:25:41'),
(121, 'a88680de-9769-40e2-9403-65700bbd8ef9.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(122, 'fd3d0863-82b8-4e1b-9dae-7335332b9ebd.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(123, 'ec376259-2e7e-40c4-9275-54d9a9a811d5.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(124, 'f962b349-9ce3-4894-835d-6823c5fc70a0.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(125, 'e946e166-2154-44aa-a9ea-bdffa2dd8683.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(126, '91e7a0dd-c6a6-4d10-b17c-a53669038bb1.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:42', '2023-08-30 02:25:42'),
(127, '9184b5da-74f1-4309-bde5-eb8f1bc900d1.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(128, '62611da1-2c0f-4563-bd5c-bc7d33240265.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(129, '9594ab71-1b7a-4bc3-a73d-592494057689.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(130, '6567122d-ee31-4d46-9307-cc690cd26f64.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(131, 'ad91cd86-9f99-4e35-8c2d-c2342e8d23dc.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(132, 'c15fcd7b-6cec-45bd-af85-cf919a97e6ab.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:25:43', '2023-08-30 02:25:43'),
(133, '402e7792-8cb6-4808-89d6-1b16a00b8cad.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:26:17', '2023-08-30 02:26:17'),
(134, '950bb150-9be3-41f5-b6e9-872f1a05dfec.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:26:17', '2023-08-30 02:26:17'),
(135, '5081009a-7548-40a9-a541-d8b176917ec6.pdf', 'Borang Pemarkahan Kerja Kursus (Pen.1 _ Pen. 2).pdf', '2023-08-30 02:11:17', '1', '.pdf', '2023-08-30 02:27:43', '2023-08-30 02:27:43'),
(136, '66b21d69-a634-4dc9-95cc-9529a9fd2fdc.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-08-30 02:11:17', '1', '.jpg', '2023-08-30 02:27:52', '2023-08-30 02:27:52'),
(137, '66b21d69-a634-4dc9-95cc-9529a9fd2fdc.jpg', '7698f3b2-c152-4a0c-9a4b-8ed987ed80b9', '2023-08-30 02:11:17', '1', '', '2023-08-30 02:28:02', '2023-08-30 02:28:02'),
(138, '82d89be4-64b6-42b8-ac15-c307cb0b2fa0.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-04 08:55:53', '1', '.png', '2023-09-04 09:39:30', '2023-09-04 09:39:30'),
(139, '3cc5db06-e92e-44a6-b40d-65c061852e9a.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-04 09:55:15', '1', '.png', '2023-09-04 09:55:33', '2023-09-04 09:55:33'),
(140, '3cc5db06-e92e-44a6-b40d-65c061852e9a.png', '89bc724c-c7d5-4928-b1a3-66ad4b8d21b1', '2023-09-04 09:56:35', '1', '', '2023-09-04 09:56:36', '2023-09-04 09:56:36'),
(141, '5fc9a7be-25fc-4d9f-8b37-ad9f7fffea20.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:39', '2023-09-06 04:27:39'),
(142, 'e5573db4-cbae-436c-9418-b3f42e9c500d.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:39', '2023-09-06 04:27:39'),
(143, 'af664c59-79a2-4888-805f-e9164477aa62.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:39', '2023-09-06 04:27:39'),
(144, 'eb5b6057-dcb4-4524-bcf9-a33ec1597b00.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:39', '2023-09-06 04:27:39'),
(145, 'bd42df17-0a61-41a1-92d3-b274e6370a44.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:39', '2023-09-06 04:27:39'),
(146, 'af664c59-79a2-4888-805f-e9164477aa62.png', '582dd80a-54cf-4fd0-b385-8597dfcd88cf', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(147, '5fc9a7be-25fc-4d9f-8b37-ad9f7fffea20.png', 'fd44497a-6f9e-41be-a26e-33d096ebcd97', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(148, 'eb5b6057-dcb4-4524-bcf9-a33ec1597b00.png', '8d456056-707c-42b2-8fa2-82762e7ab6a5', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(149, 'e5573db4-cbae-436c-9418-b3f42e9c500d.png', '7788157a-d46f-4677-a5c9-5ca1f897e0e3', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(150, 'f8c3dc19-cd61-4d15-9e1f-7c9ccaca49f0.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(151, '731eb81b-bb82-4ba1-89ae-382063798b09.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(152, 'a6cd675d-15c9-4407-aba5-20bc27dce2a9.png', 'Screenshot 2023-08-11 131337.png', '2023-09-06 03:46:21', '1', '.png', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(153, 'bd42df17-0a61-41a1-92d3-b274e6370a44.png', 'cf37e690-c198-4814-8bf9-16bd3f28d38d', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(154, '731eb81b-bb82-4ba1-89ae-382063798b09.png', 'f4eeb70b-5576-46cd-85af-9f065e01c910', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(155, 'f8c3dc19-cd61-4d15-9e1f-7c9ccaca49f0.png', 'a6003f66-4528-4125-af55-50e0f2bb754e', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(156, 'a6cd675d-15c9-4407-aba5-20bc27dce2a9.png', '6af5d176-51fe-4cab-a97a-9879e03faeb6', '2023-09-06 03:46:21', '1', '', '2023-09-06 04:27:40', '2023-09-06 04:27:40'),
(157, '0d281671-d10b-4a9e-82d8-f24085a2475f.jpg', 'Screenshot_2023-08-11_125559-modified-removebg-preview-removebg-preview.jpg', '2023-09-06 04:33:24', '1', '.jpg', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(158, '3fdbfebb-b360-4c2d-af4d-d3a239c0c89c.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:33:24', '1', '.png', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(159, '0d281671-d10b-4a9e-82d8-f24085a2475f.jpg', '57ffa7b6-a832-433b-8bb8-9bfd1f6049e3', '2023-09-06 04:33:24', '1', '', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(160, '3fdbfebb-b360-4c2d-af4d-d3a239c0c89c.png', '79472459-8785-4fb2-ab06-7bdb8f40cf73', '2023-09-06 04:33:24', '1', '', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(161, 'ec58574a-0415-424f-9ce5-1002ac433359.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(162, 'ff02d4b7-e069-47ce-b8f8-3929a2775b4f.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(163, 'b22bab5f-4d8a-48bc-b84c-07c581527305.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(164, '7074e4b4-41ce-4cc4-9906-d07eaca4d3c2.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(165, '14f7a2fe-72c1-4f81-9d3e-954ac7eaf2b2.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(166, 'afb7b078-68d9-4a44-8c0e-720ec156e792.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:48', '2023-09-06 04:37:48'),
(167, '4c2158ea-85db-473d-97ce-4d569645dd41.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:49', '2023-09-06 04:37:49'),
(168, '8b9ede0b-b8c7-482b-95ca-180fcf2303c8.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:49', '2023-09-06 04:37:49'),
(169, 'a167969e-4a91-4e45-8942-fb2c0811c6e7.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:51', '2023-09-06 04:37:51'),
(170, '75ca9b76-6221-4c50-9944-11dca936c568.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:37:51', '2023-09-06 04:37:51'),
(171, 'ec2ef5de-98f2-4c9b-956e-09a4f57a8a12.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(172, 'bb56a4f5-b3c5-456a-bf3a-3b91c6adc020.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(173, 'ac91359a-39d9-4a10-961b-a308357bd2a7.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(174, '5fc2e350-b37a-47bd-92d7-30e6f6fea515.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(175, 'bd3a4600-fd07-4f10-9320-42c29b28ceba.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(176, '79b3c347-73bb-4458-8dce-2b0e699bdc16.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(177, 'bbdc51a0-1eb7-48d6-958c-872fe8c55ed4.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(178, '318cd807-116d-48d8-927f-3d8893b3487d.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(179, 'aaca31cf-f940-466f-a048-fc8bc0c30221.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:05', '2023-09-06 04:38:05'),
(180, '1d995918-4bdd-47aa-9968-c0f62c51ec56.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(181, '8154376e-1790-4766-9d15-d6d241dddcfd.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(182, 'cb0e43cc-542a-4c01-ba9c-4992650328dc.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(183, 'd96285d8-e312-4916-88a7-8efc7a195f4d.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(184, '5c78e1dd-b28d-44a7-a8de-bb4216075ec2.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(185, '9885bf51-890b-4207-8940-86e55b5ac032.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(186, 'b7cc2732-3153-4827-843e-2e58f0fbf89b.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:06', '2023-09-06 04:38:06'),
(187, 'd60841b6-c8f6-4dcb-963f-951c0432009c.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:38:58', '2023-09-06 04:38:58'),
(188, '5fb3489a-47bb-4f4f-a4e7-6e7109d1ea20.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:00', '2023-09-06 04:39:00'),
(189, 'd60841b6-c8f6-4dcb-963f-951c0432009c.png', '009fa759-5061-4c60-aec2-ffc655895173', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(190, '5fb3489a-47bb-4f4f-a4e7-6e7109d1ea20.png', 'ecaca4a9-ebca-4597-af06-3cc656f9325b', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(191, 'bf6c00a9-3c6d-4319-9a63-0adb63efb167.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(192, 'ae3e4f0e-288d-4314-bc40-13a603451a96.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(193, 'cb8fb77e-b098-40b6-be94-8ba0ece1a3cf.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(194, 'da599076-4049-4073-869d-150203f84486.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(195, '678bc938-00ac-4233-b5bb-f072c4a1666d.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(196, 'bf6c00a9-3c6d-4319-9a63-0adb63efb167.png', 'b2fe6214-7094-4b15-9325-07a3ce4336dd', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(197, 'da599076-4049-4073-869d-150203f84486.png', '893a5c31-6410-4901-9975-0bfe7a12f6dd', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(198, 'a527b99b-af56-49b1-8a30-68cf38288f55.png', 'Screenshot 2023-08-11 125559-modified.png', '2023-09-06 04:36:58', '1', '.png', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(199, 'ae3e4f0e-288d-4314-bc40-13a603451a96.png', 'c6f30573-c435-4f62-a674-718695fc82a1', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(200, '678bc938-00ac-4233-b5bb-f072c4a1666d.png', '3690d772-cb18-47d0-b8d2-116fd0df69a0', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(201, 'cb8fb77e-b098-40b6-be94-8ba0ece1a3cf.png', '98e89685-c928-441a-8b1e-fd9bfcd68472', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(202, 'a527b99b-af56-49b1-8a30-68cf38288f55.png', '71b7859a-34bb-470c-a02b-9e508b641907', '2023-09-06 04:36:58', '1', '', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(203, 'e5ee50cc-fab9-46ff-aec4-fd0f22e6f893.pdf', 'STR-2023-05-02.pdf', '2023-09-06 05:35:17', '1', '.pdf', '2023-09-06 07:45:51', '2023-09-06 07:45:51'),
(204, '57b960ab-9039-4008-b5e5-21b4ca49b008.pdf', 'STR-2023-05-02.pdf', '2023-09-06 05:35:17', '1', '.pdf', '2023-09-06 07:46:32', '2023-09-06 07:46:32'),
(205, 'e927801e-6c33-4c11-afcf-00b74ccd8b04.jpg', 'computer-icon-png-29.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 07:48:10', '2023-09-06 07:48:10'),
(206, 'dad9ab53-d135-492c-ae1b-3dfd87c203af.jpg', 'computer-icon-png-29.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 07:48:11', '2023-09-06 07:48:11'),
(207, '1853be2b-0f0c-451e-95bf-0084dc648818.jpg', 'computer-icon-png-29.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 07:48:15', '2023-09-06 07:48:15'),
(208, '1c25f841-4505-4b2b-af4a-c943cb32f5d6.jpg', 'computer-icon-png-29.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 07:51:07', '2023-09-06 07:51:07'),
(209, '65709474-b250-4a05-bb49-77a116406d61.jpg', 'computer.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 07:51:07', '2023-09-06 07:51:07'),
(210, '65709474-b250-4a05-bb49-77a116406d61.jpg', '02b433ba-2984-4c54-abf4-3eb02e5b9efc', '2023-09-06 05:35:17', '1', '', '2023-09-06 07:51:08', '2023-09-06 07:51:08'),
(211, '57b960ab-9039-4008-b5e5-21b4ca49b008.pdf', '6ca62ac4-76e2-407e-ac39-a7d7f3740703', '2023-09-06 05:35:17', '1', '', '2023-09-06 07:51:08', '2023-09-06 07:51:08'),
(212, '1c25f841-4505-4b2b-af4a-c943cb32f5d6.jpg', 'dad6f7cf-f8a6-4345-b276-a804fa5062ad', '2023-09-06 05:35:17', '1', '', '2023-09-06 07:51:08', '2023-09-06 07:51:08'),
(213, 'f37f2a46-6b58-432e-8e4e-71b3f04a2708.pdf', 'STR-2023-05-02.pdf', '2023-09-06 05:35:17', '1', '.pdf', '2023-09-06 07:51:39', '2023-09-06 07:51:39'),
(214, 'f37f2a46-6b58-432e-8e4e-71b3f04a2708.pdf', '9852f161-0e15-4979-8b70-4dcdd313c796', '2023-09-06 05:35:17', '1', '', '2023-09-06 07:51:42', '2023-09-06 07:51:42'),
(215, '5167dc46-41f7-4bef-83f7-0c3f95380009.pdf', 'CDD-2023-05-02.pdf', '2023-09-06 05:35:17', '1', '.pdf', '2023-09-06 08:07:55', '2023-09-06 08:07:55'),
(216, '8f05c013-2fd2-455b-b57d-f133641800b2.jpg', 'man.jpg', '2023-09-06 05:35:17', '1', '.jpg', '2023-09-06 08:08:30', '2023-09-06 08:08:30'),
(217, 'dfcdc784-e195-4603-be39-931629b17bff.png', 'KPKT.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 08:08:32', '2023-09-06 08:08:32'),
(218, '8f05c013-2fd2-455b-b57d-f133641800b2.jpg', '214c72bf-f0bd-473b-8549-e681edbd1722', '2023-09-06 05:35:17', '1', '', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(219, 'dfcdc784-e195-4603-be39-931629b17bff.png', '5e035391-b372-469d-9298-0221ff0f6b5c', '2023-09-06 05:35:17', '1', '', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(220, '5167dc46-41f7-4bef-83f7-0c3f95380009.pdf', 'ec72f784-da47-4d98-9b2b-9aaaca631467', '2023-09-06 05:35:17', '1', '', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(221, '641b348d-3847-4141-a505-c941c4706d33.pdf', 'CDD-2023-05-02.pdf', '2023-09-06 05:35:17', '1', '.pdf', '2023-09-06 09:11:23', '2023-09-06 09:11:23'),
(222, '641b348d-3847-4141-a505-c941c4706d33.pdf', '835807e2-99fc-4b68-b521-c0c8191ffdc1', '2023-09-06 05:35:17', '1', '', '2023-09-06 09:14:15', '2023-09-06 09:14:15'),
(223, 'a38ece22-f639-4141-bb60-ff165ebab0de.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster Table Number Design.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:53:33', '2023-09-06 12:53:33'),
(224, '3db4da9a-72eb-45d3-9e55-092ff8cc4f00.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:54:06', '2023-09-06 12:54:06'),
(225, '1fb6862e-12a3-4de1-a85a-1831c52addb2.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(226, '3db4da9a-72eb-45d3-9e55-092ff8cc4f00.png', '128c92e6-0fa2-420f-af17-e6b89ede3fc6', '2023-09-06 05:35:17', '1', '', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(227, '1fb6862e-12a3-4de1-a85a-1831c52addb2.png', 'eed64060-a2bc-43e4-91e6-cd4abb8012eb', '2023-09-06 05:35:17', '1', '', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(228, '73f977f4-0cc1-41d8-89c8-bf5af0239a56.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:54:45', '2023-09-06 12:54:45'),
(229, '614a6b24-296b-44a9-bb77-bc3ad72d2151.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:54:51', '2023-09-06 12:54:51'),
(230, '73f977f4-0cc1-41d8-89c8-bf5af0239a56.png', 'cba00f2c-9a31-4ddb-bf6a-4091bb95aaa3', '2023-09-06 05:35:17', '1', '', '2023-09-06 12:54:51', '2023-09-06 12:54:51'),
(231, '614a6b24-296b-44a9-bb77-bc3ad72d2151.png', '49dc3139-0bcf-4f94-af61-1f9f397ebc22', '2023-09-06 05:35:17', '1', '', '2023-09-06 12:54:51', '2023-09-06 12:54:51'),
(232, 'caa3f9fe-c356-4d68-9097-862cd4b17844.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster.png', '2023-09-06 05:35:17', '1', '.png', '2023-09-06 12:54:52', '2023-09-06 12:54:52'),
(233, 'caa3f9fe-c356-4d68-9097-862cd4b17844.png', '02a79e69-bda1-4175-bedd-7f90d309afdf', '2023-09-06 05:35:17', '1', '', '2023-09-06 12:54:52', '2023-09-06 12:54:52'),
(234, 'fbc2d07d-b616-4ebf-a9fd-a6c83cdff93a.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster Table Number Design.png', '2023-09-06 14:32:11', '1', '.png', '2023-09-06 23:24:51', '2023-09-06 23:24:51'),
(235, 'fbc2d07d-b616-4ebf-a9fd-a6c83cdff93a.png', '8b56adcd-4233-4c91-a814-e4526676cf30', '2023-09-06 14:32:11', '1', '', '2023-09-06 23:24:54', '2023-09-06 23:24:54'),
(236, '92d62ee2-e0c9-47ef-94b5-a7459f9900f1.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster Table Number Design.png', '2023-09-06 14:32:11', '1', '.png', '2023-09-07 00:43:31', '2023-09-07 00:43:31'),
(237, 'cc57d346-38c9-4d6d-8a30-0c35eacd596d.pdf', 'CDD-2023-05-02.pdf', '2023-09-07 02:35:27', '1', '.pdf', '2023-09-07 02:53:21', '2023-09-07 02:53:21'),
(238, 'a35b3c56-735b-4cfc-8bd0-05cb151e8f65.pdf', 'CDD-2023-05-02.pdf', '2023-09-07 02:35:27', '1', '.pdf', '2023-09-07 02:55:29', '2023-09-07 02:55:29'),
(239, '17c528f5-1bb4-4ce0-87b1-ab6e8f0cb6ec.jpg', 'IMG-20230907-WA0004.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 02:58:52', '2023-09-07 02:58:52'),
(240, '41844193-4eb9-4f3d-a180-44a371f67f4f.pdf', 'CDD-2023-05-02.pdf', '2023-09-07 02:35:27', '1', '.pdf', '2023-09-07 02:59:24', '2023-09-07 02:59:24'),
(241, '86d8284a-7486-40ec-8c84-08b157a9aa09.pdf', 'CDD-2023-05-02.pdf', '2023-09-07 02:35:27', '1', '.pdf', '2023-09-07 02:59:29', '2023-09-07 02:59:29'),
(242, 'cfa4802d-69b5-4bd7-9a3e-2422eff864a0.pdf', '74AC4F71-44A0-4CE1-9B53-3BB259EF97EE.pdf', '2023-09-07 02:35:27', '1', '.pdf', '2023-09-07 03:00:36', '2023-09-07 03:00:36'),
(243, '767f831d-d76b-44be-97eb-6c715bde2d9c.jpg', 'photo1670427060 (3).jpeg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:01:41', '2023-09-07 03:01:41'),
(244, 'fab6e682-ef8e-448a-b556-196f9597d268.jpg', '2732.jpg_wh300.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:40:40', '2023-09-07 03:40:40'),
(245, '28500b74-265c-4427-a4c5-88d598b0f0b3.png', '54vpIkbEsT58X (1).png', '2023-09-07 02:35:27', '1', '.png', '2023-09-07 03:40:43', '2023-09-07 03:40:43'),
(246, 'daf0393c-3519-4ab7-81dd-6ca326f07e64.jpg', '2732.jpg_wh300.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:40:50', '2023-09-07 03:40:50'),
(247, 'cecdacb5-a78c-4074-ae0f-603c4bf55d44.png', '54vpIkbEsT58X (1).png', '2023-09-07 02:35:27', '1', '.png', '2023-09-07 03:40:50', '2023-09-07 03:40:50'),
(248, '9c81cb38-11be-48ae-808d-cf4ab3c9716d.jpg', '2732.jpg_wh300.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:42:28', '2023-09-07 03:42:28'),
(249, '0f4dbacf-6054-4fcf-aa0a-b2316f723e81.png', '54vpIkbEsT58X (1).png', '2023-09-07 02:35:27', '1', '.png', '2023-09-07 03:42:29', '2023-09-07 03:42:29'),
(250, '6ce1a4d6-6e96-43da-a7c6-c808e7761f14.jpg', 'singh.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:44:34', '2023-09-07 03:44:34'),
(251, '0568d379-39b3-4080-bfd9-fa8bfb92d795.jpg', '2732.jpg_wh300.jpg', '2023-09-07 02:35:27', '1', '.jpg', '2023-09-07 03:46:45', '2023-09-07 03:46:45'),
(252, '78c10f6d-5bdc-4bfe-9ef4-28e275f8689a.png', '54vpIkbEsT58X (1).png', '2023-09-07 02:35:27', '1', '.png', '2023-09-07 03:46:46', '2023-09-07 03:46:46'),
(253, '0568d379-39b3-4080-bfd9-fa8bfb92d795.jpg', '2331abeb-cb7a-497d-9031-4aee43fc32ce', '2023-09-07 02:35:27', '1', '', '2023-09-07 03:46:46', '2023-09-07 03:46:46'),
(254, '78c10f6d-5bdc-4bfe-9ef4-28e275f8689a.png', 'b2743b9b-067d-4a78-89eb-684d3592d212', '2023-09-07 02:35:27', '1', '', '2023-09-07 03:46:46', '2023-09-07 03:46:46'),
(255, '6ce1a4d6-6e96-43da-a7c6-c808e7761f14.jpg', '40cd6240-ce6b-4a38-922d-e69da265112d', '2023-09-07 02:35:27', '1', '', '2023-09-07 03:46:46', '2023-09-07 03:46:46'),
(256, '1da2d04f-2828-4eb9-88c4-f0919670ea55.pdf', 'Borang Pemarkahan Kerja Kursus (Pen.1 _ Pen. 2).pdf', '2023-09-12 01:51:43', '1', '.pdf', '2023-09-12 04:24:52', '2023-09-12 04:24:52'),
(257, '51206956-ee75-4f05-8ebb-3732fe66a323.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:26:46', '2023-09-12 04:26:46'),
(258, 'c3d4433e-72cb-4f5c-aac3-391d93aadcc9.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:26:46', '2023-09-12 04:26:46'),
(259, 'c2f7eff8-e6c4-4c7a-864a-6330259739cc.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:09', '2023-09-12 04:27:09'),
(260, '363cf304-a591-42c6-9297-d1931d689b46.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:09', '2023-09-12 04:27:09'),
(261, 'a59793bc-e58d-41b4-89a3-69748863ad29.pdf', 'Borang Pemarkahan Kerja Kursus (Pen.1 _ Pen. 2).pdf', '2023-09-12 01:51:43', '1', '.pdf', '2023-09-12 04:27:27', '2023-09-12 04:27:27'),
(262, '7212471c-b2e0-4272-af65-f162c4d5a0b2.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:33', '2023-09-12 04:27:33'),
(263, 'bbabc98f-86f9-4b55-a81e-3cc31de60c17.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:33', '2023-09-12 04:27:33'),
(264, 'a93f4622-7f95-40e6-a494-d0e880d7b21a.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:55', '2023-09-12 04:27:55'),
(265, '257a7922-c8ce-46f9-b024-cfa7c5f6cbf0.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(266, 'e4356a32-0b7f-4498-b46e-47c8f4d0636b.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(267, 'bbe2b79c-e430-4440-aed6-6c0b0da4049e.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(268, '2317dcc9-14bb-4c56-9f7d-5d2fb1c342c5.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(269, 'b9d4f7be-ec27-4110-b7e1-21f0bfcc6890.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(270, '12baf03a-a001-430d-9da9-03fd8b5c20fa.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(271, 'e84c8613-38d1-474e-b87a-ffee914a0193.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(272, 'faa6f757-bc8d-40c7-a0d0-f818d38e5baf.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(273, '64b7515b-4610-47dd-bc51-a36463dfb4f1.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(274, '5f2ec942-98ca-41d1-ba17-17c1333fa945.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:56', '2023-09-12 04:27:56'),
(275, '84b4c6dd-0ddc-4671-9ad9-1a73feffd00a.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:57', '2023-09-12 04:27:57'),
(276, '0ed377f1-0286-46e3-9d70-266150149029.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:57', '2023-09-12 04:27:57'),
(277, 'd30df335-a628-4654-a6ed-3abfb8ec4d56.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:57', '2023-09-12 04:27:57'),
(278, '3eb9c359-0fec-4b75-88ec-542dac9b7500.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:57', '2023-09-12 04:27:57'),
(279, '8cf1dd70-a385-441f-91d4-488088a47cba.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:27:57', '2023-09-12 04:27:57'),
(280, 'c9d650a8-fe37-43ac-a400-6fb0e6d86bd2.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:58', '2023-09-12 04:29:58'),
(281, '47fd207d-0653-4e46-b2be-67298c979a0a.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:58', '2023-09-12 04:29:58'),
(282, '28ca9832-e059-4fb3-aca6-f8a1ef5b96ff.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:58', '2023-09-12 04:29:58'),
(283, '842c1c01-bdfd-41b7-b14d-bbb145ca62b9.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:59', '2023-09-12 04:29:59'),
(284, '91123f1b-452c-40cb-a934-5a72d56ebd5f.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:59', '2023-09-12 04:29:59'),
(285, '7396e495-5ce7-4607-9334-d6480f42296e.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:59', '2023-09-12 04:29:59'),
(286, '8fed7b59-532a-4a85-846d-48ae5c6aa720.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:59', '2023-09-12 04:29:59'),
(287, 'e01dd5ab-8be6-490e-948a-8fe72631f63e.jpg', 'photo-1575936123452-b67c3203c357.jpeg', '2023-09-12 01:51:43', '1', '.jpg', '2023-09-12 04:29:59', '2023-09-12 04:29:59'),
(288, '5b4cda76-0551-4a0b-a6d2-3ede547395a3.docx', 'BACS1024 Assignment (202305).docx', '2023-09-12 10:32:38', '1', '.docx', '2023-09-12 14:07:49', '2023-09-12 14:07:49'),
(289, '333f2f76-54a0-46a5-8afd-b6f7c32cd2cd.pdf', 'BACS1024 Assignment (202305).pdf', '2023-09-12 10:32:38', '1', '.pdf', '2023-09-12 14:07:55', '2023-09-12 14:07:55'),
(290, '743da01b-2ae7-4aa0-90bf-3f857a36b5fc.pptx', 'Brown Aesthetic Cute Group Project Presentation (1).pptx', '2023-09-12 10:32:38', '1', '.pptx', '2023-09-12 14:12:48', '2023-09-12 14:12:48'),
(291, '743da01b-2ae7-4aa0-90bf-3f857a36b5fc.pptx', '9ba83485-5bb1-40dc-99cd-95fbd309f25e', '2023-09-12 10:32:38', '1', '', '2023-09-12 14:12:48', '2023-09-12 14:12:48'),
(292, 'db5ad690-6260-47b7-b141-3ef590b1b773.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-12 10:32:38', '1', '.png', '2023-09-12 14:13:18', '2023-09-12 14:13:18'),
(293, 'db5ad690-6260-47b7-b141-3ef590b1b773.png', 'f4a47bdf-9530-4d1e-9649-823d529f13a2', '2023-09-12 10:32:38', '1', '', '2023-09-12 14:13:19', '2023-09-12 14:13:19'),
(294, '9a3b32d2-3d26-48b3-8d09-3d817b6f605e.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-12 14:55:35', '1', '.png', '2023-09-13 02:22:31', '2023-09-13 02:22:31'),
(295, 'f5a3fd92-ac78-41b5-9f60-ed5d083c16e0.docx', 'BACS1024 Assignment (202305).docx', '2023-09-12 14:55:35', '1', '.docx', '2023-09-13 02:30:05', '2023-09-13 02:30:05'),
(296, '27d20761-8120-4ab4-af47-ee1ff5af4316.docx', 'BACS1024 Assignment (202305).docx', '2023-09-12 14:55:35', '1', '.docx', '2023-09-13 02:31:46', '2023-09-13 02:31:46'),
(297, '29efea63-facc-449a-be65-05ea592bb5a8.png', 'GoComply-Scenario A - Purchase Journey (2).png', '2023-09-13 06:25:39', '4', '.png', '2023-09-13 06:31:27', '2023-09-13 07:28:07'),
(298, 'a695f67c-7395-4dd0-91c7-61fd2007c455.png', 'GoComply-Scenario B - Refund.png', '2023-09-13 06:25:39', '2', '.png', '2023-09-13 06:31:55', '2023-09-13 07:28:07'),
(299, '5d5ac600-3c40-44f6-9537-ee5bccbfc82f.png', 'GoComply-Scenario C - Claims.png', '2023-09-13 06:25:39', '1', '.png', '2023-09-13 06:32:12', '2023-09-13 06:32:12');
INSERT INTO `psdocmas` (`id`, `psdocfnm`, `psdoconm`, `psdocudt`, `psdoctyp`, `psdocext`, `createdAt`, `updatedAt`) VALUES
(300, '7f5d8cc9-946e-4609-98e1-fadc12ae744f.pdf', 'CDD-2023-05-02.pdf', '2023-09-13 09:43:57', '1', '.pdf', '2023-09-13 11:35:27', '2023-09-13 11:35:27'),
(301, '7f5d8cc9-946e-4609-98e1-fadc12ae744f.pdf', '0ca00ef6-67f8-4fae-834d-b7076f383493', '2023-09-13 09:43:57', '1', '', '2023-09-13 11:35:27', '2023-09-13 11:35:27'),
(302, 'c4a295de-8cc1-4f8e-a4de-ebb286ad90ce.pdf', 'STR-2023-05-02.pdf', '2023-09-13 09:43:57', '1', '.pdf', '2023-09-13 11:50:09', '2023-09-13 11:50:09'),
(303, 'c4a295de-8cc1-4f8e-a4de-ebb286ad90ce.pdf', '9761f533-6c08-4785-80f2-a239b4cc4f1e', '2023-09-13 09:43:57', '1', '', '2023-09-13 11:50:09', '2023-09-13 11:50:09'),
(304, 'e7bca586-dd61-43f0-8a0b-7ec9b194c457.pdf', 'RCP-202307-000005.pdf (1).pdf', '2023-09-17 03:35:03', '1', '.pdf', '2023-09-17 08:34:36', '2023-09-17 08:34:36'),
(305, 'e7bca586-dd61-43f0-8a0b-7ec9b194c457.pdf', 'd9bfd77a-1d85-420e-a345-1db1e8c910a9', '2023-09-17 03:35:03', '1', '', '2023-09-17 08:34:38', '2023-09-17 08:34:38'),
(306, '3de889bd-1dc6-44c8-9415-b3e5394ba355.txt', 'p4q4.asm', '2023-09-18 02:59:47', '1', '.txt', '2023-09-18 03:04:42', '2023-09-18 03:04:42'),
(307, '3de889bd-1dc6-44c8-9415-b3e5394ba355.txt', '0bbd3463-2a41-4eef-b656-b2c43b6b173b', '2023-09-18 02:59:47', '1', '', '2023-09-18 03:04:42', '2023-09-18 03:04:42'),
(308, 'cc009776-ce30-434a-8121-2658a0f213be.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 03:32:18', '1', '.png', '2023-09-18 06:46:47', '2023-09-18 06:46:47'),
(309, '70fea22c-e549-42b0-81e9-0c2c4e4549d7.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 03:32:18', '1', '.png', '2023-09-18 06:47:26', '2023-09-18 06:47:26'),
(310, '27f84636-ad52-4a51-825c-b7326d0c4408.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 06:57:25', '2023-09-18 06:57:25'),
(311, '38aceecc-9146-42c0-b152-7f894978c68d.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '1', '.pptx', '2023-09-18 06:57:27', '2023-09-18 06:57:27'),
(312, '96a84611-3160-4f65-b795-f3616f9f7d5b.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 06:57:47', '2023-09-18 06:57:47'),
(313, 'e8cbad38-2de8-4f59-80c2-5be9cbb17df0.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 06:57:47', '2023-09-18 06:57:47'),
(314, '64c8a77e-c2f6-4d99-bc91-e3a3bd4380e4.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '1', '.pptx', '2023-09-18 06:57:49', '2023-09-18 06:57:49'),
(315, 'b7179b7a-b636-4cc8-8f13-b1574e8aa136.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:07:20', '2023-09-18 07:07:20'),
(316, '2af142d9-f34a-4c76-af42-1a2e772d7084.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:07:20', '2023-09-18 07:07:20'),
(317, '29efea63-facc-449a-be65-05ea592bb5a8.png', 'KK.jpg', '2023-08-16 06:44:36', '4', '.jpg', '2023-08-16 07:49:10', '2023-08-16 07:49:10'),
(318, '308d60aa-b7be-4eb2-b46b-86c172d51271.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:09:30', '2023-09-18 07:09:30'),
(319, '4b924938-4903-4050-bf05-3abceee096c0.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:09:30', '2023-09-18 07:09:30'),
(320, '2abe6e7f-b727-4b0d-a871-c0e6d49621e6.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '2', '.png', '2023-09-18 07:11:32', '2023-09-18 07:11:33'),
(321, 'c77103c5-c197-4825-b4f7-d91eed37f4f4.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '3', '.png', '2023-09-18 07:11:32', '2023-09-18 07:11:33'),
(322, '98e22ed7-908c-43d8-9852-70a6121266e8.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '4', '.pptx', '2023-09-18 07:11:33', '2023-09-18 07:11:33'),
(323, '1f9a8cf1-fbd2-4872-9a22-ea44c55d60c5.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:33:18', '2023-09-18 07:33:18'),
(324, 'b6e8715d-e51d-459b-b677-ce24f770e453.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:33:18', '2023-09-18 07:33:18'),
(325, 'c1168dfa-877d-41bb-b357-da7a1558280a.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '1', '.pptx', '2023-09-18 07:33:19', '2023-09-18 07:33:19'),
(326, '2fcb6dd4-0227-4634-b6a4-ea53d59fe505.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '2', '.png', '2023-09-18 07:33:50', '2023-09-18 07:33:51'),
(327, 'a6ee5a17-c507-42b7-b01b-e6b8b87ae804.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '3', '.png', '2023-09-18 07:33:50', '2023-09-18 07:33:51'),
(328, '284e7d3b-6e1c-4916-bb7a-e2a6b4df60f4.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '4', '.pptx', '2023-09-18 07:33:51', '2023-09-18 07:33:51'),
(329, 'a12dbe6d-5b7c-48ca-9264-b5d0e4a9eeac.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:43:47', '2023-09-18 07:43:47'),
(330, '6688519f-7583-47a7-9522-55e646ef1f0d.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '1', '.png', '2023-09-18 07:43:57', '2023-09-18 07:43:57'),
(331, '5f7d90f9-2d05-42f4-aac9-47dcc8d11c59.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '2', '.png', '2023-09-18 08:03:41', '2023-09-18 08:03:42'),
(332, 'cb876c17-eb36-4acf-bac9-5931e033eabd.png', 'TAR UMT Chess & Xiangqi Open 2023 Poster (1).png', '2023-09-18 06:52:40', '3', '.png', '2023-09-18 08:03:41', '2023-09-18 08:03:42'),
(333, '2b92f57d-8ef3-41ac-acb5-f38abef70298.pptx', 'Quinton Pang Yi Xuan RSW1S1G3.pptx', '2023-09-18 06:52:40', '4', '.pptx', '2023-09-18 08:03:42', '2023-09-18 08:03:42'),
(334, '5f2b4224-5e7f-44c6-a6ad-14f401ad1cfa.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 08:46:52', '1', '.jpg', '2023-09-20 10:16:03', '2023-09-20 10:16:03'),
(335, '7ec514e5-b243-4eb2-ab83-61b2822c8f2f.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 08:46:52', '1', '.jpg', '2023-09-20 10:16:15', '2023-09-20 10:16:15'),
(336, '883b4484-ae3f-4e2d-a00d-076844b1b162.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 08:46:52', '1', '.jpg', '2023-09-20 10:16:22', '2023-09-20 10:16:22'),
(337, 'de372927-ff8a-4af0-9e6e-9ba7eca5035a.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:22:27', '2023-09-20 10:22:27'),
(338, '0482fb72-feba-4fa1-b4b0-cb3a67a705a6.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:22:28', '2023-09-20 10:22:28'),
(339, '9fda1282-f834-42c8-a827-414e2fff1ff9.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:22:28', '2023-09-20 10:22:28'),
(340, '64c22f24-a718-4802-b0a3-af24153ad73d.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:10', '2023-09-20 10:25:10'),
(341, '3aea0961-5312-41b9-a3d5-8f746f99f5fc.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:10', '2023-09-20 10:25:10'),
(342, '916bcdef-e653-45ba-98f3-ce2d34d2e102.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:11', '2023-09-20 10:25:11'),
(343, '4f47a6a1-016c-4cc4-8a22-bfd54b726524.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:23', '2023-09-20 10:25:23'),
(344, '2f9e1dc5-5510-48f9-9a7b-07ce3774bf9b.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:24', '2023-09-20 10:25:24'),
(345, '71d2e68a-c5fe-4e3c-a10d-46d88e671f47.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:22:23', '1', '.jpg', '2023-09-20 10:25:24', '2023-09-20 10:25:24'),
(346, 'f362be47-bc57-4d2d-972d-3e83cd0dafcf.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:30', '2023-09-20 10:27:30'),
(347, '0050c283-d54a-46b1-bba0-817a88042bf9.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:31', '2023-09-20 10:27:31'),
(348, 'f118a1c1-4d01-41c1-9b3f-a81b5bd7a584.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:31', '2023-09-20 10:27:31'),
(349, '279a882c-c97e-4b40-b17f-e4e60eaa7f5e.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:43', '2023-09-20 10:27:43'),
(350, '263d4ca6-7de2-44e4-a8b8-f6e297d96d3d.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:44', '2023-09-20 10:27:44'),
(351, '7976b5c7-351b-4827-bfbc-91f787eeacf7.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:44', '2023-09-20 10:27:44'),
(352, '151545b6-a27f-4137-bbd1-fe61816f09c8.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:51', '2023-09-20 10:27:51'),
(353, '9ef812a0-a149-42aa-b92c-10b8bf33c9a7.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:52', '2023-09-20 10:27:52'),
(354, '13e1b465-2d82-4dff-b92e-57219d5f9b82.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:27:52', '2023-09-20 10:27:52'),
(355, '57b2bab5-736b-486e-89ee-bb6d34811eea.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '2', '.jpg', '2023-09-20 10:30:30', '2023-09-20 10:30:32'),
(356, '5a83ed88-998a-48eb-939c-508aecf213ee.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '3', '.jpg', '2023-09-20 10:30:31', '2023-09-20 10:30:32'),
(357, '4d4c9e1b-e31b-4c2c-9d4d-c7e7513eb834.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-20 10:27:27', '1', '.jpg', '2023-09-20 10:30:31', '2023-09-20 10:30:31'),
(358, 'e8379225-6553-479b-9897-bbf924518dc7.jpg', 'Clinton_Macomb.jpg', '2023-09-21 02:13:18', '2', '.jpg', '2023-09-21 04:41:40', '2023-09-21 04:41:41'),
(359, '3a110825-27cd-4d56-ad8d-21645a766733.jpg', 'Clinton_Macomb (1).jpg', '2023-09-21 02:13:18', '3', '.jpg', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(360, '904c1f0a-9175-4ba2-921a-40eb883b79b5.pdf', 'GSC SelfPrint Ticket.pdf', '2023-09-21 02:13:18', '1', '.pdf', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(361, '2ce00ddd-70a7-49f4-8053-13da6d621c7e.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:33', '2023-09-26 07:23:33'),
(362, '6a9a9cb2-9dd1-4565-841b-86ae51347ed7.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:33', '2023-09-26 07:23:33'),
(363, 'd5d1fea6-045c-4f58-9d10-9e9aecd5f433.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:34', '2023-09-26 07:23:34'),
(364, '1243ac19-5b87-475a-88cd-9ffd507fe2f9.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:38', '2023-09-26 07:23:38'),
(365, 'bcb154b8-628c-496c-80af-38239d79730c.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:38', '2023-09-26 07:23:38'),
(366, 'ba05c1bc-3842-482d-b50c-c73aec95a359.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:38', '2023-09-26 07:23:38'),
(367, 'd74580af-797d-4337-85ff-2fedb3bed03f.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:39', '2023-09-26 07:23:39'),
(368, '329eb61c-600b-42fb-88ae-647ce9541ab1.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:39', '2023-09-26 07:23:39'),
(369, '3bad6666-8fa3-4e19-b4bf-471b3a9d97ab.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:39', '2023-09-26 07:23:39'),
(370, '47458129-b3e8-4486-bdf6-9254b54efc68.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:40', '2023-09-26 07:23:40'),
(371, 'b5af1565-cd92-45ba-9d1c-763455a11908.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:40', '2023-09-26 07:23:40'),
(372, 'b310e54f-9b32-476e-b457-ad6c263418db.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:40', '2023-09-26 07:23:40'),
(373, '3a2b87bc-3386-443f-840c-b26caec8bfc6.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:48', '2023-09-26 07:23:48'),
(374, '0efdf3bc-4ee4-4e64-a3e2-b742eca83b94.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:48', '2023-09-26 07:23:48'),
(375, 'e7a4601c-c81a-412e-93c4-3bfc9635da6c.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:48', '2023-09-26 07:23:48'),
(376, 'a05da756-bcd2-4131-977e-c55e14f4028f.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:49', '2023-09-26 07:23:49'),
(377, '50c3b2e9-9ce9-43e9-ab16-ed04f69d5c53.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:49', '2023-09-26 07:23:49'),
(378, '3cb96a37-d62a-4565-92ba-c8172097efc9.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:49', '2023-09-26 07:23:49'),
(379, 'be926281-546a-473d-9d30-09efe1fad65e.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:51', '2023-09-26 07:23:51'),
(380, '60a975b2-a12f-4391-bc74-0ea939fabacf.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:23:51', '2023-09-26 07:23:51'),
(381, '5b94c5c2-05b5-46ac-9209-6f0b5afd8f35.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:23:51', '2023-09-26 07:23:51'),
(382, 'be742d94-0c09-488b-8ea9-fccd3fa655bb.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:02', '2023-09-26 07:24:02'),
(383, 'f4ebe565-f76a-4037-9585-b1ded3c0186c.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:02', '2023-09-26 07:24:02'),
(384, 'ffdfb00d-55cd-4ca4-8276-0c72e8a27b6f.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:24:02', '2023-09-26 07:24:02'),
(385, 'b0b6d996-dc78-47f2-8def-7c6433f22078.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:03', '2023-09-26 07:24:03'),
(386, '9b3b3cb5-d897-4b76-8483-45280c5b8fda.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:03', '2023-09-26 07:24:03'),
(387, 'eb875a70-8ae9-40b0-a200-77a2a83fea44.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:24:03', '2023-09-26 07:24:03'),
(388, '794dd827-32c8-4c66-b988-343bb21d9941.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:05', '2023-09-26 07:24:05'),
(389, 'e8e38338-3003-4f66-8b6d-d8fbd3b3ad11.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:24:05', '2023-09-26 07:24:05'),
(390, 'e7b2fa8f-11f0-48cf-9692-04f57a2f3c91.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:24:05', '2023-09-26 07:24:05'),
(391, '90885303-caa7-48dc-9093-e8ee25c03699.jpg', '20230926_123214.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:26:29', '2023-09-26 07:26:29'),
(392, 'b2568fd5-5aba-4432-91f1-52fc51fea5d2.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 07:26:29', '2023-09-26 07:26:29'),
(393, '67fa93af-5598-4bad-9a20-fbeaa5b36afd.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 06:48:41', '1', '.pdf', '2023-09-26 07:26:29', '2023-09-26 07:26:29'),
(394, '04760c7c-b4f9-42d4-b2c4-a3931608fb90.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:22', '2023-09-26 08:58:22'),
(395, '95ae45b3-1d84-472b-80bc-bb542fa22a89.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:23', '2023-09-26 08:58:23'),
(396, 'e79c8cd4-62a6-4f90-91ec-9b25a24b98f8.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:34', '2023-09-26 08:58:34'),
(397, '31ea0ec3-cfad-4cd8-8e78-0d811d388caa.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:35', '2023-09-26 08:58:35'),
(398, '835f3deb-e466-455a-91a1-d522b22a295f.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:35', '2023-09-26 08:58:35'),
(399, 'fb71e491-7fdb-439c-82ec-4461eeadc448.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:35', '2023-09-26 08:58:35'),
(400, '1d6d6629-3d7d-4955-a2af-5d9e1e5d91b1.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:47', '2023-09-26 08:58:47'),
(401, '5341559d-161b-44cb-b048-608da5a629f3.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:58:48', '2023-09-26 08:58:48'),
(402, '3e24651c-a626-40b8-84be-ede4b232e918.docx', 'programming.docx', '2023-09-26 06:48:41', '1', '.docx', '2023-09-26 08:58:48', '2023-09-26 08:58:48'),
(403, '3411f2b0-106e-45dc-931f-c7a5bf5134d7.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:59:18', '2023-09-26 08:59:18'),
(404, '5350c983-1f4b-4bb4-8c86-6869d75002a0.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 06:48:41', '1', '.jpg', '2023-09-26 08:59:18', '2023-09-26 08:59:18'),
(405, '822edbbf-9ade-4dd8-9601-5cf2dc34e243.docx', 'programming.docx', '2023-09-26 06:48:41', '1', '.docx', '2023-09-26 08:59:18', '2023-09-26 08:59:18'),
(406, 'd317f205-1315-45c8-bba6-3937987eef8e.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:01:26', '1', '.jpg', '2023-09-26 09:01:32', '2023-09-26 09:01:32'),
(407, '567379c9-94e4-4021-a325-0b9f19f74ddf.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:01:26', '1', '.jpg', '2023-09-26 09:01:32', '2023-09-26 09:01:32'),
(408, 'c377b68a-836f-4380-a125-82ec70c17083.docx', 'programming.docx', '2023-09-26 09:01:26', '1', '.docx', '2023-09-26 09:01:32', '2023-09-26 09:01:32'),
(409, '408542e9-99cb-4d59-89f6-7b30ce70f400.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:01:26', '1', '.jpg', '2023-09-26 09:01:43', '2023-09-26 09:01:43'),
(410, 'd105c2e0-f0a9-4842-a698-e83050dc85d9.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:01:26', '1', '.jpg', '2023-09-26 09:01:43', '2023-09-26 09:01:43'),
(411, '6c039e3a-7632-4a5d-8a6d-8f2bbc48ebff.docx', 'programming.docx', '2023-09-26 09:01:26', '1', '.docx', '2023-09-26 09:01:43', '2023-09-26 09:01:43'),
(412, 'aabb2b8a-4ecd-4811-9baa-0900e1607f06.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:03:24', '1', '.jpg', '2023-09-26 09:03:27', '2023-09-26 09:03:27'),
(413, '507b77d5-a710-415b-924c-c09382bd552b.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:03:24', '1', '.jpg', '2023-09-26 09:03:28', '2023-09-26 09:03:28'),
(414, '014e31e4-05a6-4811-9e2f-54f50107fb7f.docx', 'programming.docx', '2023-09-26 09:03:24', '1', '.docx', '2023-09-26 09:03:28', '2023-09-26 09:03:28'),
(415, '32cd3109-f0d2-4f4c-b772-a9d72da0ce23.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '2', '.jpg', '2023-09-26 09:04:18', '2023-09-26 09:04:18'),
(416, '3e6eaba9-b636-4a7d-8814-0659fbdabcb3.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '3', '.jpg', '2023-09-26 09:04:18', '2023-09-26 09:04:18'),
(417, 'ed4d0e4b-0f5e-4481-a566-53c067a0db77.docx', 'programming.docx', '2023-09-26 09:04:16', '4', '.docx', '2023-09-26 09:04:18', '2023-09-26 09:04:18'),
(418, '4676eae4-e786-46da-b1f0-60116d09fcad.docx', 'programming.docx', '2023-09-26 09:04:16', '1', '.docx', '2023-09-26 09:11:16', '2023-09-26 09:11:16'),
(419, 'e5be5b6e-9a02-4227-87de-0c14703bcce4.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '1', '.jpg', '2023-09-26 09:11:51', '2023-09-26 09:11:51'),
(420, '19895881-aebd-4d1d-9117-57649b2377e7.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '1', '.jpg', '2023-09-26 09:11:51', '2023-09-26 09:11:51'),
(421, 'a22db7bc-ab18-45d3-982c-5518bf0e0cdf.docx', 'programming.docx', '2023-09-26 09:04:16', '1', '.docx', '2023-09-26 09:11:52', '2023-09-26 09:11:52'),
(422, '1b2dc9bc-3386-4fe7-a9f8-8b3f2f6b1bc8.jpg', '20230926_123214.jpg', '2023-09-26 09:04:16', '2', '.jpg', '2023-09-26 09:21:28', '2023-09-26 09:21:28'),
(423, '9eceb17b-011d-40c9-b0fa-a9392691887e.jpg', 'c6dadebfc942e3f680e671d00c9d9381.jpg', '2023-09-26 09:04:16', '3', '.jpg', '2023-09-26 09:21:28', '2023-09-26 09:21:28'),
(424, '92bfe28d-1e63-4d1e-ae09-7ea079151005.pdf', 'Chong eggs - Block C (Responses).pdf', '2023-09-26 09:04:16', '4', '.pdf', '2023-09-26 09:21:28', '2023-09-26 09:21:28'),
(425, '05173399-9e45-4353-9d7d-20ad6f90aa63.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '2', '.jpg', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(426, '15de5434-28d1-466b-9693-059e6a90d1a1.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '3', '.jpg', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(427, '0bc2e58a-1c02-4148-99ec-bd343171cbbd.jpg', '4384f5_6148113f7636459ebe21c09483a80d82_mv2.jpeg', '2023-09-26 09:04:16', '1', '.jpg', '2023-09-27 01:36:41', '2023-09-27 01:36:41'),
(428, '0bc2e58a-1c02-4148-99ec-bd343171cbbd.jpg', 'ca2d4977-1040-4ba9-8821-f7471ea0e193', '2023-09-26 09:04:16', '3', '', '2023-09-27 01:36:41', '2023-09-27 01:36:41'),
(429, '93d08643-06bd-4cf2-9fe8-9e376ff477bf.jpg', 'WhatsApp Image 2023-07-29 at 20.27.51.jpeg', '2023-09-26 09:04:16', '1', '.jpg', '2023-09-27 01:49:10', '2023-09-27 01:49:10'),
(430, '8c45c1a7-197d-47ce-8f66-4dc49f9b98b9.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-09-26 09:04:16', '1', '.jpg', '2023-09-27 01:49:11', '2023-09-27 01:49:11'),
(431, '5cef8895-4fdd-43b0-adb2-1dd8e080bc6f.docx', 'programming.docx', '2023-09-26 09:04:16', '1', '.docx', '2023-09-27 01:49:11', '2023-09-27 01:49:11'),
(432, '681af1e4-61f4-498d-8992-f59634f24e97.jpg', 'WhatsApp Image 2023-07-29 at 20.27.51.jpeg', '2023-09-26 09:04:16', '2', '.jpg', '2023-09-27 01:50:01', '2023-09-27 01:50:02'),
(433, 'b74ea30d-3621-4018-98fb-36a9656fff7b.jpg', 'WhatsApp Image 2023-08-09 at 15.14.10.jpeg', '2023-09-26 09:04:16', '3', '.jpg', '2023-09-27 01:50:01', '2023-09-27 01:50:02'),
(434, '57a7d041-9697-4d0f-970e-831a315cfb88.docx', 'programming.docx', '2023-09-26 09:04:16', '1', '.docx', '2023-09-27 01:50:01', '2023-09-27 01:50:01'),
(435, '3560e197-4d7e-44eb-855e-8a8613aa0e06.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-10-26 07:47:07', '1', '.csv', '2023-10-26 07:47:29', '2023-10-26 07:47:29'),
(436, 'c8873062-c4cf-41e3-808d-61e3027845b5.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-10-26 08:07:50', '1', '.csv', '2023-10-26 08:07:55', '2023-10-26 08:07:55'),
(437, '482b2e33-f4e0-45c9-b05a-748b54185d50.csv', 'Franchise Workshop List with Proton.csv', '2023-10-26 08:07:50', '1', '.csv', '2023-10-26 08:09:20', '2023-10-26 08:09:20'),
(438, '1f5ce94f-7bf8-4890-9a2f-9a1410e5f3fa.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:07:50', '1', '.csv', '2023-10-26 08:13:41', '2023-10-26 08:13:41'),
(439, '7d87a183-b1b0-4654-93af-de4e82485d09.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:19:15', '1', '.csv', '2023-10-26 08:19:26', '2023-10-26 08:19:26'),
(440, '6ba642c5-dc6f-4116-99db-bb42bb28a807.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:35:04', '1', '.csv', '2023-10-26 08:35:10', '2023-10-26 08:35:10'),
(441, 'f5dc76b6-8493-440e-bb4d-a030a34c683d.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:36:36', '1', '.csv', '2023-10-26 08:36:38', '2023-10-26 08:36:38'),
(442, '1ac8a120-d9cc-45a8-8441-94ced21ab913.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:37:44', '1', '.csv', '2023-10-26 08:37:45', '2023-10-26 08:37:45'),
(443, '459d6e22-d0f7-4d9d-80cb-38bf4259aafc.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:41:28', '1', '.csv', '2023-10-26 08:42:19', '2023-10-26 08:42:19'),
(444, 'ec56059a-76da-406b-9384-c94afa58f7bf.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:41:28', '1', '.csv', '2023-10-26 08:42:34', '2023-10-26 08:42:34'),
(445, 'b15e3ae3-12a8-4b74-b397-5c54cc814d47.csv', 'orivFranchise Workshop List with Proton.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-26 08:43:27', '2023-10-26 08:43:27'),
(446, '71f9b2a3-568c-43ad-a7db-80749d0917a0.csv', 'Janice Upload.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:09:10', '2023-10-27 10:09:10'),
(447, '4571819e-00a1-4980-b0f3-df24fa596ecd.csv', 'Janice Car Make & Model.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:20:46', '2023-10-27 10:20:46'),
(448, '4b30317a-93f1-405c-8829-4f2cde94bab8.csv', 'Janice Car Make & Model.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:21:27', '2023-10-27 10:21:27'),
(449, '5a6ba60f-b691-4f50-8846-30633f20358c.csv', 'Janice Car Make & Model.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:21:44', '2023-10-27 10:21:44'),
(450, '738c0432-dc1a-4d70-9734-bb240c255cdb.csv', 'Janice Car Make & Model.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:34:15', '2023-10-27 10:34:15'),
(451, '8f4cdd93-530b-494d-aa9a-72ed05b21f57.csv', 'Janice Car Make & Model.csv', '2023-10-26 08:43:18', '1', '.csv', '2023-10-27 10:35:16', '2023-10-27 10:35:16'),
(452, '00530abc-6558-461c-bf0c-0e3751c3c786.csv', 'Janice Car Make & Model.csv', '2023-11-07 09:46:14', '1', '.csv', '2023-11-07 09:50:15', '2023-11-07 09:50:15'),
(453, '14135fef-6f8d-44dc-ba67-ccda847e28bb.csv', 'Janice Car Make & Model.csv', '2023-11-07 10:01:12', '1', '.csv', '2023-11-07 10:01:29', '2023-11-07 10:01:29'),
(454, '91f49f84-afcc-4e1c-aff4-1e66438c26d3.csv', 'Janice Car Make & Model.csv', '2023-11-07 10:01:12', '1', '.csv', '2023-11-07 10:03:21', '2023-11-07 10:03:21'),
(455, '24b5c8cf-e833-4325-b4f7-e89a6540b84c.csv', 'Janice Car Make & Model.csv', '2023-11-07 10:01:12', '1', '.csv', '2023-11-07 10:14:27', '2023-11-07 10:14:27'),
(456, '3f7aa37f-8bc3-43d0-b0eb-c6945fc9ab5a.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:08:22', '1', '.csv', '2023-11-08 03:10:03', '2023-11-08 03:10:03'),
(457, 'bdd8494b-6f9f-4aa2-abee-41d4ba62e6c6.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:08:22', '1', '.csv', '2023-11-08 03:11:13', '2023-11-08 03:11:13'),
(458, '4547aa8a-7cc9-430f-bc48-e0e918659683.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:14:39', '1', '.csv', '2023-11-08 03:14:57', '2023-11-08 03:14:57'),
(459, '3b9de225-82d7-4ad5-901b-8f6b7791639a.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:14:39', '1', '.csv', '2023-11-08 03:15:21', '2023-11-08 03:15:21'),
(460, 'ffa1b507-a13c-4d10-8df2-534e4225d3ed.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:14:39', '1', '.csv', '2023-11-08 03:15:37', '2023-11-08 03:15:37'),
(461, '382fffb8-0393-40e4-9ee3-40dc73852608.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:17:41', '1', '.csv', '2023-11-08 03:18:21', '2023-11-08 03:18:21'),
(462, '603614eb-14a6-4ab3-aaf5-900230019104.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:17:41', '1', '.csv', '2023-11-08 03:19:29', '2023-11-08 03:19:29'),
(463, 'cf9189b2-0a06-4cf1-842c-c5ad93ea69ce.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:17:41', '1', '.csv', '2023-11-08 03:21:15', '2023-11-08 03:21:15'),
(464, '1ebc4589-6e71-4ce2-a289-9333681a366f.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:22:18', '1', '.csv', '2023-11-08 03:22:20', '2023-11-08 03:22:20'),
(465, 'ebc98a44-e670-466f-afa9-8d9e8a841c0f.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:25:21', '2023-11-08 03:25:21'),
(466, '0eb563a2-3a00-4171-84f8-8c0b74cd2650.csv', 'Franchise Workshop List with Proton.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:25:37', '2023-11-08 03:25:37'),
(467, '163697ae-557f-48f8-ae21-3edbb75429a0.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:26:18', '2023-11-08 03:26:18'),
(468, '90c8091f-d4b6-4d20-84e9-fb45a97d926b.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:26:33', '2023-11-08 03:26:33'),
(469, 'e6082f6f-1519-4479-8259-4c35ff03f0a3.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:26:36', '2023-11-08 03:26:36'),
(470, '74cb594e-daa8-4b91-b8e1-a38ad465c0b4.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:26:37', '2023-11-08 03:26:37'),
(471, 'e52c5ff9-89e5-4bff-af39-a704bcd91782.csv', 'Merimen Make & Model List as at 28Apr2023 12noon.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:27:00', '2023-11-08 03:27:00'),
(472, 'e5a3ef76-4234-4c47-b649-ab18c1583693.csv', 'Janice Car Make & Model.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(473, 'e1ccc626-be0d-4cd1-94ba-4ef19b8c8c32.csv', 'Janice Car Make & Model.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(474, '23671ac3-01ea-411a-ad0a-829e9db16049.csv', 'Janice Car Make & Model (1).csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(475, 'defb1b34-259b-4949-84ea-394ace25934e.csv', 'Janice Upload.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(476, '548f6386-2abd-4062-861f-635ecd9907e2.csv', 'Janice Upload.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(477, '0de2aa86-ea17-4033-9d80-170838530483.csv', 'Janice Upload.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(478, '618e1639-3f4d-4c43-8a89-405639e2ba98.csv', 'Janice Upload2.csv', '2023-11-08 03:24:23', '1', '.csv', '2023-11-08 08:57:31', '2023-11-08 08:57:31'),
(479, '06146e4c-c175-4cd7-9bcd-4b466a27b0ff.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:13:57', '2023-11-08 09:13:57'),
(480, '764b1110-c2e1-4490-90bb-ecb2163112dc.csv', 'Janice Upload2.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:14:56', '2023-11-08 09:14:56'),
(481, 'a817e969-d7fa-4912-97e9-21fd3b5bc2e9.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(482, '202ac6cf-3666-4aaa-a237-bcb8a9663633.csv', 'Janice Upload2.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:17:04', '2023-11-08 09:17:04'),
(483, 'f1d94be9-b2f5-41d4-a67d-59d9e0f9ca3f.csv', 'Janice Upload2.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:38:27', '2023-11-08 09:38:27'),
(484, 'a2d8020a-ed9f-4796-be51-2304eb3e645f.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:38:34', '2023-11-08 09:38:34'),
(485, 'd5beb6fc-6ae9-4985-97c8-bb2419dff54c.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(486, '6471e941-88d4-43d6-8846-b3ec444b49e2.csv', 'Janice Upload2.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:42:35', '2023-11-08 09:42:35'),
(487, 'c0a0f14a-760c-4fde-97ed-dd4abbe33ced.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(488, '3872b332-7d8d-400a-a753-97cdbf1183c9.csv', 'Janice Upload2.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:44:31', '2023-11-08 09:44:31'),
(489, '3ca3b415-ad05-448a-aebe-675165082eff.csv', 'Janice Upload.csv', '2023-11-08 09:12:27', '1', '.csv', '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(490, '089f7866-531c-42ef-adb7-8c6cbea98d5a.csv', 'Janice Upload.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(491, 'd4098c9f-e11e-46ce-8cee-e24ab998176e.csv', 'Janice Upload2.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:12:02', '2023-11-08 10:12:02'),
(492, '2aac5433-a8f7-490f-b8bc-b63847f8ded1.csv', 'Janice Upload.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(493, 'e899d240-4c1c-4b9a-b180-8e6fcec75b00.csv', 'Janice Upload2.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:20:49', '2023-11-08 10:20:49'),
(494, '35598474-c5ef-4595-9efd-0064212de1a7.csv', 'Janice Upload2.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:21:41', '2023-11-08 10:21:41'),
(495, 'deb3f76d-bae9-46f6-841e-84fab128f4d2.csv', 'Janice Upload.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(496, '7d0841b4-ac68-4a00-bd0f-9fe3851d28f3.csv', 'Janice Upload.csv', '2023-11-08 10:04:19', '1', '.csv', '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(497, '3fc025f3-375e-45ea-9c01-630173dfa558.csv', 'Janice Upload.csv', '2023-11-08 10:33:21', '1', '.csv', '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(498, '87dc2c46-e8f3-46d5-8d42-4a2f1072af90.csv', 'Janice Upload.csv', '2023-11-08 10:33:21', '1', '.csv', '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(499, '83cdebda-f6d1-47b0-8516-3fc11cd86f47.csv', 'Janice Upload.csv', '2023-11-08 10:33:21', '1', '.csv', '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(500, 'fdf967e1-e3c3-45ce-8e47-cc13d2a74e7b.csv', 'Janice Upload.csv', '2023-11-08 10:36:08', '1', '.csv', '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(501, '02fa20ff-a714-4684-8b8a-bd35ee4e20c2.csv', 'Janice Upload.csv', '2023-11-08 10:36:08', '1', '.csv', '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(502, 'b3d4a7d8-5ec9-4a28-88e7-eef19e32e058.csv', 'Janice Upload2.csv', '2023-11-08 10:36:08', '1', '.csv', '2023-11-08 10:41:09', '2023-11-08 10:41:09'),
(503, 'c896c474-a012-49a4-9349-c6d40e43962a.csv', 'Janice Upload (1).csv', '2023-11-08 10:36:08', '1', '.csv', '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(504, 'e69f68d6-beb3-405f-969e-34fb39d6bc8a.csv', 'Janice Upload (1).csv', '2023-11-08 10:36:08', '1', '.csv', '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(505, '979a8602-a7ba-48da-b932-6b4995229da6.csv', 'Janice Car Make & Model (1).csv', '2023-11-14 09:05:51', '1', '.csv', '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(506, '6b24ab3c-d0c5-4bc1-a5ad-b08fe40701ee.csv', 'Janice Upload.csv', '2023-11-14 10:10:26', '1', '.csv', '2023-11-14 10:12:22', '2023-11-14 10:12:22'),
(507, 'cff845a4-0b5d-4d5c-a3e7-92e364dc48b3.csv', 'Janice Upload.csv', '2023-11-14 10:10:26', '1', '.csv', '2023-11-14 10:13:09', '2023-11-14 10:13:09'),
(508, '0966fd9e-3119-41dd-86bd-76120550de55.csv', 'Janice Upload.csv', '2023-11-14 10:10:26', '1', '.csv', '2023-11-14 10:15:09', '2023-11-14 10:15:09'),
(509, '01fa75be-a3c9-4c0d-aecf-2cd6c7555ee0.csv', 'Janice Upload.csv', '2023-11-14 10:19:36', '1', '.csv', '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(510, '021e5001-a77a-4907-9bf7-0e6d7884df41.csv', 'Janice Upload.csv', '2023-11-14 10:19:36', '1', '.csv', '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(511, '7b7cc448-c3f5-4109-9ef6-793040e1e39b.csv', 'Janice Upload.csv', '2023-11-14 10:32:10', '1', '.csv', '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(512, 'example_cars.csv', 'example_cars.csv', '2023-08-22 11:40:34', '5', '.csv', '2023-08-22 11:55:40', '2023-08-22 11:55:40'),
(513, 'example_workshops.csv', 'example_workshops.csv', '2023-08-22 11:40:34', '5', '.csv', '2023-08-22 11:55:40', '2023-08-22 11:55:40');

-- --------------------------------------------------------

--
-- Table structure for table `psepotrx`
--

CREATE TABLE `psepotrx` (
  `id` int(11) NOT NULL,
  `pstrxref` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psvenuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxsqn` int(11) DEFAULT '1',
  `pstrxttl` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxpic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxpph` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxppn` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxtyp` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxsts` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxwsp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxfln` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxflt` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxtln` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxtlt` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxdat` datetime DEFAULT '2023-07-18 06:43:29',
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
-- Table structure for table `psmbrnot`
--

CREATE TABLE `psmbrnot` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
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
-- Table structure for table `psmbrprf`
--

CREATE TABLE `psmbrprf` (
  `id` int(11) NOT NULL,
  `psmbruid` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrpnm` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrphn` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbreml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbradr` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrcty` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrcnt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrsta` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrzip` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbridt` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbridn` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrsts` datetime DEFAULT '2023-06-08 03:39:04',
  `psmbrred` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psmbrdob` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psmbrref` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrrfd` datetime DEFAULT NULL,
  `psmbrpid` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrdid` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrpic` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psmbrpln` varchar(2) COLLATE utf8mb4_unicode_ci DEFAULT 'EN',
  `psmbrpvr` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psmbrpvd` datetime DEFAULT NULL,
  `psmbrevr` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `psmbrevd` datetime DEFAULT NULL,
  `psmbrptk` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrpke` int(11) DEFAULT '0',
  `psmbrprt` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrttk` mediumtext COLLATE utf8mb4_unicode_ci,
  `psmbrtke` int(11) DEFAULT '0',
  `psmbrtrt` mediumtext COLLATE utf8mb4_unicode_ci,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
-- Table structure for table `pstblkey`
--

CREATE TABLE `pstblkey` (
  `id` int(11) NOT NULL,
  `pstblnme` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstblkyn` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstblkys` int(11) DEFAULT '1',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pstblkey`
--

INSERT INTO `pstblkey` (`id`, `pstblnme`, `pstblkyn`, `pstblkys`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'pstblmas', 'pstblnme', 4, NULL, NULL, '2023-09-27 07:28:02', '2023-10-03 03:12:31'),
(3, 'pscarmke', 'psmkecde', 1, 'joetan', 'joetan', '2023-10-04 03:15:29', '2023-10-09 03:28:11'),
(4, 'pscarmdl', 'pscarmke', 1, 'joetan', 'joetan', '2023-10-04 03:16:12', '2023-10-06 05:25:58'),
(5, 'pscarmdl', 'psmdlcde', 2, 'joetan', 'joetan', '2023-10-04 03:16:33', '2023-10-04 03:16:33'),
(6, 'prgentyp', 'prgtycde', 1, 'joetan', 'joetan', '2023-10-04 04:17:14', '2023-10-04 04:17:14'),
(7, 'prgencde', 'prgecode', 1, 'leeck', 'leeck', '2023-10-04 04:27:56', '2023-10-05 03:18:08'),
(9, 'pstblkey', 'prgtycde', 1, 'joetan', 'joetan', '2023-10-04 04:40:35', '2023-10-06 08:46:28'),
(10, 'pstblkey', 'prgtyman', 2, 'joetan', 'joetan', '2023-10-04 04:40:52', '2023-10-04 04:40:52'),
(11, 'prgencde', 'prgtylds', 2, 'aqilah', 'aqilah', '2023-10-04 07:37:18', '2023-10-05 04:14:17'),
(12, 'prgencde', 'prgedesc', 2, 'aqilah', 'aqilah', '2023-10-04 08:27:32', '2023-10-04 08:27:32'),
(13, 'prgencde', 'prgtycat', 2, 'aqilah', 'aqilah', '2023-10-05 03:15:58', '2023-10-05 03:15:58'),
(16, 'prgencde', 'createdAt', 2, 'aqilah', 'aqilah', '2023-10-06 05:33:37', '2023-10-06 05:33:37'),
(17, 'prgencde', 'psmdllds', 2, 'aqilah', 'aqilah', '2023-10-06 08:24:15', '2023-10-06 08:24:15'),
(18, 'prgencde', 'pracsa02', 2, 'aqilah', 'aqilah', '2023-10-06 08:36:13', '2023-10-06 08:36:13'),
(19, 'pstblkey', 'pracsfun', 2, 'aqilah', 'aqilah', '2023-10-06 08:48:18', '2023-10-06 08:59:22'),
(20, 'pstblkey', 'pscifsts', 2, 'aqilah', 'aqilah', '2023-10-06 08:49:39', '2023-10-06 08:49:39'),
(23, 'prgencde', 'psmbrcac', 2, 'aqilah', 'aqilah', '2023-10-06 09:20:00', '2023-10-06 09:20:00'),
(24, 'pswrsmas', 'pswrsuid', 1, 'quintonpyx', 'quintonpyx', '2023-11-14 07:15:12', '2023-11-14 07:15:12'),
(25, 'pswrsfrc', 'pswrsuid', 1, 'quintonpyx', 'quintonpyx', '2023-11-14 07:15:50', '2023-11-14 07:15:50'),
(26, 'pswrsfrc', 'psfrccde', 2, 'quintonpyx', 'quintonpyx', '2023-11-14 07:15:59', '2023-11-14 07:15:59'),
(27, 'pswrssvc', 'pswrsuid', 1, 'quintonpyx', 'quintonpyx', '2023-11-14 07:16:29', '2023-11-14 07:16:29'),
(29, 'pscarsrs', 'psmkecde', 1, 'quintonpyx', 'quintonpyx', '2023-11-14 08:50:11', '2023-11-14 08:50:11'),
(30, 'pscarsrs', 'psmdlcde', 2, 'quintonpyx', 'quintonpyx', '2023-11-14 08:50:17', '2023-11-14 08:50:17'),
(31, 'pscarsrs', 'pssrscde', 3, 'quintonpyx', 'quintonpyx', '2023-11-14 08:50:37', '2023-11-14 08:50:37');

-- --------------------------------------------------------

--
-- Table structure for table `pstblmas`
--

CREATE TABLE `pstblmas` (
  `id` int(11) NOT NULL,
  `pstblnme` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbltyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbldsc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstbllds` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstblpnt` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pstblmas`
--

INSERT INTO `pstblmas` (`id`, `pstblnme`, `pstbltyp`, `pstbldsc`, `pstbllds`, `pstblpnt`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'mntlogpf', 'P', 'Maintenance Log File', 'Maintenance Log File', '', 'cwq', 'cwq', '2023-09-27 07:25:37', '2023-09-27 07:25:37'),
(2, 'pstblmas', 'P', 'Main File', 'File Master', '', 'cwq', 'joetan', '2023-09-27 07:26:01', '2023-10-04 04:46:32'),
(3, 'pstblkey', 'P', 'File Key', 'File\'s Key', 'pstblmas', 'cwq', 'joetan', '2023-09-27 07:26:39', '2023-10-04 04:47:25'),
(4, 'pscarmke', 'P', 'Car Makes', '', '', 'joetan', 'admin', '2023-10-04 03:00:30', '2023-10-09 02:31:17'),
(5, 'pscarmdl', 'P', 'Car Model', '', 'pscarmke', 'joetan', 'joetan', '2023-10-04 03:01:19', '2023-10-04 03:01:19'),
(6, 'prgentyp', 'P', 'General Type', '', '', 'joetan', 'joetan', '2023-10-04 03:28:32', '2023-10-04 03:53:13'),
(7, 'prgencde', 'P', 'General Code', '', 'prgentyp', 'joetan', 'joetan', '2023-10-04 03:29:06', '2023-10-04 03:29:06'),
(9, 'pswrsmas', 'P', 'Workshop Master', '', '', 'quintonpyx', 'quintonpyx', '2023-11-14 07:12:28', '2023-11-14 07:12:28'),
(10, 'pswrswkh', 'P', 'Workshop Hour', '', 'pswrsmas', 'quintonpyx', 'quintonpyx', '2023-11-14 07:13:22', '2023-11-14 07:13:22'),
(11, 'pswrssvc', 'P', 'Workshop Service', '', 'pswrsmas', 'quintonpyx', 'quintonpyx', '2023-11-14 07:13:53', '2023-11-14 07:13:53'),
(12, 'pswrsfrc', 'P', 'Workshop Franchise', '', 'pswrsmas', 'quintonpyx', 'quintonpyx', '2023-11-14 07:14:45', '2023-11-14 07:14:45'),
(13, 'pscarsrs', 'P', 'Car Series', '', 'pscarmdl', 'quintonpyx', 'quintonpyx', '2023-11-14 08:48:29', '2023-11-14 09:06:05');

-- --------------------------------------------------------

--
-- Table structure for table `pstrxmas`
--

CREATE TABLE `pstrxmas` (
  `id` int(11) NOT NULL,
  `psvenuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxsrf` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxref` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxext` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxsts` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxstd` datetime DEFAULT '2023-06-22 08:06:39',
  `pstrxiss` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxdat` datetime DEFAULT '2023-06-22 08:06:39',
  `pstrxrmk` text COLLATE utf8mb4_unicode_ci,
  `pstrxlon` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxlat` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxloc` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxsta` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxcty` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxpos` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxadt` datetime DEFAULT NULL,
  `pstrxeta` datetime DEFAULT NULL,
  `pstrxaat` datetime DEFAULT NULL,
  `pstrxetd` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxatd` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxwln` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxwlt` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxwsp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxpic` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxpph` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxppn` varchar(30) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxpvh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pstrxlup` datetime DEFAULT NULL,
  `pstrxlot` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswshuid` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxcpn` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxcph` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pstrxdlt` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pstrxmas`
--

INSERT INTO `pstrxmas` (`id`, `psvenuid`, `pscifuid`, `psvchuid`, `pstrxsrf`, `pstrxref`, `pstrxext`, `pstrxsts`, `pstrxstd`, `pstrxiss`, `pstrxdat`, `pstrxrmk`, `pstrxlon`, `pstrxlat`, `pstrxloc`, `pstrxsta`, `pstrxcty`, `pstrxpos`, `pstrxadt`, `pstrxeta`, `pstrxaat`, `pstrxetd`, `pstrxatd`, `pstrxwln`, `pstrxwlt`, `pstrxwsp`, `pstrxpic`, `pstrxpph`, `pstrxppn`, `pstrxpvh`, `pstrxlup`, `pstrxlot`, `pswshuid`, `pstrxcpn`, `pstrxcph`, `pstrxdlt`, `createdAt`, `updatedAt`) VALUES
(1, 'VN100022', 'C100021', 'V100156', '230914-00001', '66e68fd7-a4c6-4d93-8135-d99636c0e4d2', '164742', 'C', '2023-09-14 06:27:05', 'TOW', '2023-09-14 03:24:18', 'test', '101.552916', '3.077918', 'First Ave, Bandar Utama, 47800 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47800', '2023-09-14 07:23:55', '2023-09-14 10:31:43', '2023-09-14 10:55:38', '188', '212', '101.604025', '3.150206', 'home', 'Mr Tan', '0166260792', 'WAB7890', 'Proton Wira Grey', '2023-09-14 06:27:05', 'O', 'WS000044', 'Angie Tan', '107669999', '9 Bukit Utama, Persiaran Bukit Utama, Bandar Utama, 47800 Petaling Jaya, Selangor, Malaysia', '2023-09-14 06:27:05', '2023-09-14 10:57:17'),
(4, 'VN100022', 'C100022', 'V100159', '230914-00002', '321abe32-8b44-46d0-8578-bce2cd4f3c32', '164745', 'I', '2023-09-14 08:42:57', 'ACC', '2023-09-14 04:38:55', '', '101.614945', '3.090194', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-14 08:42:57', 'O', 'WS000044', 'Wen Qi', '166260792', '', '2023-09-14 08:42:57', '2023-09-26 11:19:03'),
(5, 'VN100022', 'C100022', 'V100160', '230914-00003', 'd126f848-9db7-43e2-8260-9662dce7feca', '164746', 'I', '2023-09-14 08:54:37', 'BATT', '2023-09-14 05:53:32', '', '101.614945', '3.090194', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', '2023-09-14 09:12:29', '2023-09-14 09:32:49', '2023-09-14 11:13:18', '20', '121', '0.000000', '0.000000', '', '', '', '', '', '2023-09-14 08:54:37', 'P', 'WS000043', 'Wen Qi ', '166260792', '', '2023-09-14 08:54:38', '2023-09-26 11:18:33'),
(6, 'VN100022', 'C100022', 'V100161', '230914-00004', 'd3608ce9-6d8f-46fb-88cd-04396764d045', '164747', 'I', '2023-09-14 09:41:47', 'TOW', '2023-09-14 05:39:30', '', '100.434801', '5.345192', '1-2, Jln Icon City, Icon City, 14000 Bukit Mertajam, Pulau Pinang, Malaysia', 'Pulau Pinang', 'Bukit Mertajam', '14000', NULL, NULL, NULL, '0', '0', '101.530611', '3.075448', 'FOODBAR', '', '', '', '', '2023-09-14 09:41:47', 'P', 'WS000044', 'Wen Qi', '166260792', '88,Jalan Puchong, Taman Puchong', '2023-09-14 09:41:47', '2023-09-26 11:18:43'),
(7, 'VN100022', 'C100022', 'V100162', '230914-00005', 'a48a747e-3826-4499-8e5b-9a7569414b36', '164748', 'C', '2023-09-14 15:15:11', 'TOW', '2023-09-14 11:14:15', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', '2023-09-14 12:00:03', '2023-09-14 12:15:17', '2023-09-14 12:12:30', '15', '12', '0.000000', '0.000000', 'Malaysia', 'AAA', '0123376893', 'AAA123', 'AAA', '2023-09-14 15:15:11', 'P', 'WS000043', 'Tan Ah Huat', '123456789', '14, Lorong RIa 7', '2023-09-14 15:15:11', '2023-09-26 11:11:55'),
(8, 'VN100022', 'C100022', 'V100163', '230914-00006', '7fb2755f-2551-4b38-ae22-c795fe061890', '164749', 'N', '2023-09-14 16:15:31', 'JSTR', '2023-09-14 06:14:38', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-14 16:15:31', 'P', 'WS000043', 'Wen Qi Chia', '60166260792', '', '2023-09-14 16:15:31', '2023-09-26 11:18:22'),
(9, 'VN100022', 'C100022', 'V100164', '230915-00001', '3d39ef5a-ce60-4150-97a5-89291084f1b4', '164750', 'I', '2023-09-15 05:48:04', 'OTH', '2023-09-15 03:46:18', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', '2023-09-15 05:47:27', '2023-09-15 06:47:32', '2023-09-15 07:47:37', '60', '120', '0.000000', '0.000000', '', '', '', '', '', '2023-09-15 05:48:04', 'P', 'WS000044', 'Wen Qi', '166260792', '', '2023-09-15 05:48:11', '2023-09-26 11:08:32'),
(10, 'VN100022', 'C100022', 'V100165', '230916-00001', '74878c1e-d916-49f7-9d2d-c7204252602a', '164751', 'I', '2023-09-16 09:28:42', 'TOW', '2023-09-16 09:27:28', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.530611', '3.075448', 'FOODBAR', '', '', '', '', '2023-09-16 09:28:42', 'P', 'WS000043', 'WenQi', '166260792', '88,Jalan Puchong, Taman Puchong', '2023-09-16 09:28:47', '2023-09-26 11:08:02'),
(11, 'VN100022', 'C100022', 'V100166', '230916-00002', 'b4d66030-339c-4d83-95b9-94ea5f4c21ef', '164752', 'I', '2023-09-16 12:12:00', 'TOW', '2023-09-16 04:11:14', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', '2023-09-16 04:12:38', '2023-09-16 04:30:47', '2023-09-16 04:45:56', '18', '33', '101.530611', '3.075448', 'FOODBAR', '', '', '', '', '2023-09-16 12:12:00', 'P', 'WS000044', 'WenQi', '166260792', '88,Jalan Puchong, Taman Puchong', '2023-09-16 12:12:05', '2023-09-26 11:08:23'),
(12, 'VN100022', 'C100022', 'V100167', '230917-00001', 'cec7040f-5290-4ecf-809f-c2777fe672b5', '164753', 'N', '2023-09-16 18:53:27', 'ACC', '2023-09-16 18:52:47', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-16 18:53:27', 'P', 'WS000043', 'Wen Qi Chia', '60166260792', '', '2023-09-16 18:53:27', '2023-09-26 11:07:51'),
(13, 'VN100022', 'C100022', 'V100168', '230917-00002', 'f92cbed5-75c7-4053-bc15-c1922c3e2338', '164754', 'N', '2023-09-17 07:13:37', 'TOW', '2023-09-17 07:12:52', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.530611', '3.075448', 'FOODBAR', '', '', '', '', '2023-09-17 07:13:37', 'P', 'WS000043', 'Wen Qi', '166260792', '88,Jalan Puchong, Taman Puchong', '2023-09-17 07:13:37', '2023-09-26 11:07:40'),
(14, 'VN100022', 'C100022', 'V100169', '230917-00003', '458ac029-c034-4f42-bb59-f0ee379213a2', '164755', 'N', '2023-09-17 07:28:38', 'ACC', '2023-09-17 07:27:56', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-17 07:28:38', 'P', 'WS000043', 'WenQi', '166260792', '', '2023-09-17 07:28:39', '2023-09-26 11:07:24'),
(15, 'VN100024', 'C100022', 'V100170', '230917-00004', '8d749b00-bfad-410f-ba07-c95adfd88bb9', '164756', 'N', '2023-09-17 12:03:12', 'TOW', '2023-09-17 12:02:04', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.571000', '3.100847', 'FOOD Truck', '', '', '', '', '2023-09-17 12:03:12', 'P', 'WS000044', 'WenQi', '166260792', '78, Jalan CHeras, Taman CHeras', '2023-09-17 12:03:14', '2023-09-26 11:07:10'),
(16, 'VN100024', 'C100022', 'V100171', '230917-00005', '72e170fc-75ec-4b8e-872f-223a5de02126', '164757', 'N', '2023-09-17 12:16:37', 'TOW', '2023-09-17 12:15:04', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.696100', '3.141546', '', '', '', '', '', '2023-09-17 12:16:37', 'O', '', 'WenQi', '166260792', 'Jalan Tun H S Lee, City Centre, 50100 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia', '2023-09-17 12:16:39', '2023-09-26 11:06:59'),
(17, 'VN100024', 'C100022', 'V100172', '230917-00006', 'b3686d92-c3d8-47a1-92bd-0a15ef0c08b1', '164758', 'I', '2023-09-17 12:26:25', 'OTH', '2023-09-17 12:25:36', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', '2023-09-17 12:45:43', '2023-09-17 13:00:48', '2023-09-17 13:30:58', '15', '45', '0.000000', '0.000000', '', '', '', '', '', '2023-09-17 12:26:25', 'P', 'WS000043', 'Wen Qi', '166260792', '', '2023-09-17 12:26:26', '2023-09-26 11:06:45'),
(18, 'VN100024', 'C100022', 'V100173', '230917-00007', '540ef1a2-e3ec-4f57-a8a8-3fae57d542cc', '164759', 'V', '2023-09-17 12:41:38', 'TOW', '2023-09-17 12:40:50', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.530611', '3.075448', 'FOODBAR', '', '', '', '', '2023-09-17 12:41:38', 'P', 'WS000043', 'Wen Qi', '166260792', '88,Jalan Puchong, Taman Puchong', '2023-09-17 12:41:40', '2023-09-17 12:45:12'),
(19, 'VN100024', 'C100022', 'V100174', '230917-00008', '4ee46353-029d-485f-b281-a31c5e6e85a9', '164760', 'N', '2023-09-17 12:46:56', 'TOW', '2023-09-17 12:44:58', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.571000', '3.100847', 'FOOD Truck', '', '', '', '', '2023-09-17 12:46:56', 'P', 'WS000044', 'Wen Qi', '166260792', '78, Jalan CHeras, Taman CHeras', '2023-09-17 12:46:58', '2023-09-26 11:05:53'),
(20, 'VN100015', 'C100022', 'V100175', '230920-00001', '2c06e67e-ae2e-40b0-af65-1853143aa15f', '164761', 'N', '2023-09-20 04:47:11', 'TOW', '2023-09-20 04:39:40', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.711304', '3.146786', '', '', '', '', '', '2023-09-20 04:47:11', 'O', '', 'Wen Qi', '166260792', 'Bukit Bintang, Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia', '2023-09-20 04:47:11', '2023-09-26 11:05:40'),
(21, 'VN100015', 'C100022', 'V100176', '230920-00002', '2d220a19-55c9-4a48-8e82-05e6857e483e', '164762', 'N', '2023-09-20 05:51:19', 'TOW', '2023-09-20 05:50:17', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.564796', '3.061285', 'WQ Test Workshop 18', '', '', '', '', '2023-09-20 05:51:19', 'P', 'WS000125', 'WenQi', '166260792', '99, Jalan 99mart, Cheras', '2023-09-20 05:51:19', '2023-09-26 11:04:27'),
(22, 'VN100015', 'C100022', 'V100177', '230920-00003', '906f55f0-3840-4f30-8d9b-b616b234d214', '164763', 'N', '2023-09-20 07:59:21', 'TOW', '2023-09-20 07:58:02', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.564796', '3.061285', 'WQ Test Workshop 18', '', '', '', '', '2023-09-20 07:59:21', 'P', 'WS000125', 'WenQi', '166260792', '99, Jalan 99mart, Cheras', '2023-09-20 07:59:21', '2023-09-26 11:04:14'),
(23, 'VN100015', 'C100022', 'V100178', '230920-00004', '6d860bae-f629-4593-ad15-cc458a4b3486', '164764', 'N', '2023-09-20 08:50:15', 'TOW', '2023-09-20 08:49:15', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.614945', '3.090194', '', '', '', '', '', '2023-09-20 08:50:15', 'O', '', 'Wen Qi', '166260792', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', '2023-09-20 08:50:15', '2023-09-26 11:04:03'),
(25, 'VN100015', 'C100022', 'V100180', '230921-00001', 'cd927903-e01a-4591-8ed0-8de62bb88d50', '164766', 'C', '2023-09-21 04:23:40', 'ACC', '2023-09-21 04:08:55', '', '101.711304', '3.146786', 'Persiaran Lagoon, Bandar Sunway, 47500 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47500', '2023-09-21 04:09:00', '2023-09-21 04:35:00', '2023-09-21 04:22:00', '26', '13', '101.601893', '3.070192', 'T.A. Auto Service Centre', 'Mr Lee', '125508508', 'WQF5508', 'Toyota Tow Car (Yellow)', '2023-09-21 04:23:40', 'O', '', 'Wen Qi Chia', '60166260792', '30, Jalan PJS 11/3, Bandar Sunway, 47500 Petaling Jaya, Selangor, Malaysia', '2023-09-21 04:23:40', '2023-09-21 07:51:47'),
(26, 'VN100015', 'C100022', 'V100181', '230921-00002', '05469282-c300-405c-bb96-087f539a2310', '164767', 'I', '2023-09-21 04:57:15', 'TOW', '2023-09-21 04:56:35', '', '101.552916', '3.077918', '1, Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47800', '2023-09-21 05:08:00', '2023-09-21 05:30:00', NULL, '22', '0', '101.571125', '3.164533', '', '', '', '', '', '2023-09-21 04:57:15', 'O', 'WS000125', 'Wen Qi', '166260792', '8, Jalan TSB 4, Taman Industri Sungai Buloh, 47810 Petaling Jaya, Selangor, Malaysia', '2023-09-21 04:57:15', '2023-09-26 11:03:34'),
(27, 'VN100015', 'C100022', 'V100182', '230921-00003', '03fe49b6-9162-4ece-b079-74f2a2ccd46e', '164768', 'N', '2023-09-21 05:00:53', 'TOW', '2023-09-21 04:59:13', '', '101.552916', '3.077918', '1, Lebuh Bandar Utama, Bandar Utama, 47800 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47800', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', 'quinton', '', '', '', '', '2023-09-21 05:00:53', 'P', 'WS000126', 'David Chia', '166260792', '14, Lorong RIa 7', '2023-09-21 05:00:53', '2023-09-27 07:39:34'),
(29, 'VN100015', 'C100022', 'V100184', '230921-00005', '28194d89-f29e-4277-8841-6d3467bb5155', '164770', 'I', '2023-09-21 05:08:22', 'TOW', '2023-09-21 03:33:29', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', '2023-09-21 04:08:46', '2023-09-21 05:09:08', '2023-09-21 05:15:00', '60', '66', '101.614945', '3.090194', '', '', '', '', '', '2023-09-21 05:08:22', 'O', '', 'Wen Qi', '166260792', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', '2023-09-21 05:08:22', '2023-09-26 11:03:47'),
(30, 'VN100015', 'C100022', 'V100185', '230921-00006', '51af158a-039c-4bc4-821a-a76b40fab008', '164771', 'I', '2023-09-21 06:58:16', 'BATT', '2023-09-21 06:57:38', '', '101.552916', '3.077918', 'Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', '2023-09-21 07:03:00', '2023-09-21 07:33:00', '2023-09-21 07:29:00', '30', '26', '0.000000', '0.000000', '', '', '', '', '', '2023-09-21 06:58:16', 'P', 'WS000126', 'Carmen ', '166260792', '', '2023-09-21 06:58:16', '2023-09-26 11:02:55'),
(32, 'VN100015', 'C100021', 'V100187', '230921-00008', '84aa32f4-79a7-45fc-a6c6-ec779851c08f', '164773', 'C', '2023-09-21 08:03:25', 'BATT', '2023-09-21 07:56:08', '', '101.462396', '3.052752', '10, Jalan Batu Tiga Lama, Kawasan 16, 41300 Klang, Selangor, Malaysia', 'Selangor', 'Klang', '41300', '2023-09-21 08:05:00', '2023-09-21 08:27:00', '2023-09-21 08:27:00', '22', '22', '0.000000', '0.000000', '-', 'Andy', '0121234567', 'WAJ1234', 'Proton Sage Silver', '2023-09-21 08:03:25', 'O', '', 'Janice', '127797123', '', '2023-09-21 08:03:25', '2023-09-21 08:31:00'),
(33, 'VN100015', 'C100022', 'V100188', '230921-00009', 'e2ac1258-0c5d-4813-886c-3362cb793ee3', '164774', 'N', '2023-09-21 08:58:23', 'TOW', '2023-09-21 08:56:37', '', '101.613882', '3.086366', 'Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '101.564796', '3.061285', 'WQ Test Workshop 18', '', '', '', '', '2023-09-21 08:58:23', 'P', 'WS000125', 'Wen Qi', '166260792', '99, Jalan 99mart, Cheras', '2023-09-21 08:58:23', '2023-09-26 10:57:56'),
(36, 'VN100015', 'C100021', 'V100192', '230921-00012', '7f8ff49e-a093-44ce-a4ee-8dce5c736bca', '164776', 'I', '2023-09-21 10:43:28', 'TOW', '2023-09-21 10:41:42', '', '101.070556', '4.545842', 'No.2, Susunan Stesen 18, Station 18, 31650 Ipoh, Perak, Malaysia', 'Perak', 'Ipoh', '31650', '2023-09-21 10:42:49', '2023-09-21 11:15:07', NULL, '32', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-21 10:43:28', 'O', '', 'Janice Soo', '107667933', '', '2023-09-21 10:43:28', '2023-09-26 10:54:58'),
(37, 'VN100015', 'C100022', 'V100193', '230921-00013', '9e296f59-4515-4758-9fb2-a3a9ecd42495', '164777', 'N', '2023-09-21 13:06:30', 'TOW', '2023-09-21 12:05:58', '', '101.552816', '3.076802', 'MSU Medical Centre, Jln Boling Padang 13/64, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-21 13:06:30', 'P', 'WS000125', 'test', '166260792', '', '2023-09-21 13:06:30', '2023-09-26 10:59:25'),
(38, 'VN100015', 'C100022', 'V100194', '230921-00014', '38f8e63a-2865-42a3-bea3-c933b881acb3', '164778', 'I', '2023-09-21 15:43:49', 'TOW', '2023-09-21 15:43:47', '', '101.613882', '3.086366', 'Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '101.603518', '3.151319', 'Supreme Auto Workshop Sdn Bhd', '', '', '', '', '2023-09-21 15:43:49', 'P', 'WS000125', 'WenQi', '166260792', 'Lot 954, Jalan Anggerik, KG. Sungai Kayu Ara, Damansara\n', '2023-09-21 15:43:49', '2023-09-26 10:54:34'),
(39, 'VN100015', 'C100022', 'V100195', '230922-00001', 'a255a60b-8a53-4433-ab7c-0ece1bb504e9', '164779', 'I', '2023-09-22 04:27:58', 'ACC', '2023-09-22 04:00:02', '', '100.365404', '5.395204', 'Butterworth Bus Terminal, 12000 Butterworth, Pulau Pinang, Malaysia', 'Penang', 'Butterworth', '12000', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-22 04:27:58', 'P', 'WS000125', 'WenQi', '166260792', '', '2023-09-22 04:27:58', '2023-09-26 10:52:58'),
(40, 'VN100015', 'C100022', 'V100196', '230925-00001', 'e96146d4-5f50-42ad-8910-1d03d9819360', '164780', 'N', '2023-09-25 06:00:44', 'BATT', '2023-09-25 05:59:49', '', '101.614945', '3.090194', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-25 06:00:44', 'P', 'WS000125', 'WenQi', '166260792', '', '2023-09-25 06:00:44', '2023-09-26 10:52:41'),
(42, 'VN100015', 'C100021', 'V100198', '230925-00003', '1c53def5-82c0-4ea9-8bfe-942caf5e824c', '164782', 'N', '2023-09-25 08:01:28', 'JSTR', '2023-09-25 08:00:15', '', '101.613882', '3.086366', 'Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '0', '0', '', '', '', '', '', '2023-09-25 08:01:28', 'P', '', 'Janice Soo', '0efwefwefewfwef', '', '2023-09-25 08:01:28', '2023-09-25 08:01:28'),
(43, 'VN100015', 'C100022', 'V100199', '230926-00001', '6a397e27-0678-48a5-a929-492b5a105cdd', '164783', 'N', '2023-09-26 11:44:04', 'BATT', '2023-09-26 11:42:17', '', '101.614945', '3.090194', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-26 11:44:04', 'P', 'WS000126', 'Wenqi', '166260792', '', '2023-09-26 11:44:04', '2023-09-26 11:47:06'),
(44, 'VN100015', 'C100022', 'V100200', '230926-00002', '2a643bf0-966d-412a-b4fb-b098882b7565', '164784', 'N', '2023-09-26 11:49:28', 'BATT', '2023-09-26 11:48:35', '', '101.614945', '3.090194', 'Tower 3, Jalan SS 8/39, Icon City, 47300 Petaling Jaya, Selangor, Malaysia', 'Selangor', 'Petaling Jaya', '47300', NULL, NULL, NULL, '0', '0', '0.000000', '0.000000', '', '', '', '', '', '2023-09-26 11:49:28', 'P', 'WS000125', 'WenQi', '166260792', '', '2023-09-26 11:49:28', '2023-10-02 03:58:17'),
(45, 'VN100015', 'C100022', 'V100201', '231002-00001', 'ed675b73-e3ff-4fe3-bd9f-174a947fc3f3', '164785', 'N', '2023-11-15 05:33:11', 'TOW', '2023-11-15 05:31:35', '', '101.552916', '3.077918', 'University Drive, Off Persiaran Olahraga, Seksyen 13, 40100 Shah Alam, Selangor, Malaysia', 'Selangor', 'Shah Alam', '40100', NULL, NULL, NULL, '0', '0', '101.564796', '3.0612854', 'WQ Test Workshop 18', '', '', '', '', '2023-11-15 05:33:11', 'P', 'WS000125', 'Wen Qi', '0166260792', '99, Jalan 99mart, Cheras', '2023-11-15 05:33:11', '2023-11-15 05:33:12');

-- --------------------------------------------------------

--
-- Table structure for table `pstrxrat`
--

CREATE TABLE `pstrxrat` (
  `id` int(11) NOT NULL,
  `psratref` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pstrxsrf` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pscifuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psrattyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'T',
  `psrating` int(11) DEFAULT NULL,
  `psratttl` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psratbdy` text COLLATE utf8mb4_unicode_ci,
  `psratdat` datetime DEFAULT '2023-06-16 04:50:49',
  `psratsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psratstd` datetime DEFAULT '2023-06-16 04:50:49',
  `psratrpy` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psratrus` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `crtuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pstrxrat`
--

INSERT INTO `pstrxrat` (`id`, `psratref`, `pstrxsrf`, `pscifuid`, `psrattyp`, `psrating`, `psratttl`, `psratbdy`, `psratdat`, `psratsts`, `psratstd`, `psratrpy`, `psratrus`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'test123', 'test123', 'C100021', 'T', 5, 'test by quinton\r\n', 'test', '2023-06-16 04:50:49', 'Y', '2023-06-16 04:50:49', NULL, NULL, NULL, NULL, '2023-06-16 04:50:49', '2023-06-16 04:50:49'),
(2, '05073241-2cbb-4c98-abda-7e871dd459b6', 'test123', 'C100021', 'R', NULL, 'Thank you', 'Thanks for your support.', '2023-09-25 06:39:16', 'Y', '2023-09-25 06:39:16', 'test123', 'admin', 'admin', 'admin', '2023-09-25 20:15:41', '2023-09-25 20:15:41'),
(3, '8b8849f8-06e6-4adb-92f5-ff4b2038b657', '230921-00008', 'C100021', 'T', 3, 'Reach out slow but fast helping', 'Change Battery super fast', '2023-09-25 06:39:16', 'Y', '2023-09-25 06:39:16', NULL, NULL, 'cwq', 'cwq', '2023-09-26 02:52:23', '2023-09-26 02:52:23'),
(4, '66dec456-9be3-4a6a-841c-df09585c1327', '230921-00001', 'C100022', 'T', 5, 'super efficient', 'i send SOS, immediately come and help me out.\nAlso giving me alot of advice on how to handling the situations.', '2023-09-25 06:39:16', 'Y', '2023-09-25 06:39:16', NULL, NULL, 'cwq', 'cwq', '2023-09-26 02:53:31', '2023-09-26 02:53:31');

-- --------------------------------------------------------

--
-- Table structure for table `psupddtl`
--

CREATE TABLE `psupddtl` (
  `id` int(11) NOT NULL,
  `psupduid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psdtlkey` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psupdsts` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psupdrmk` text COLLATE utf8mb4_unicode_ci,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psupddtl`
--

INSERT INTO `psupddtl` (`id`, `psupduid`, `psdtlkey`, `psupdsts`, `psupdrmk`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(140, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(141, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Cambry', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(142, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Yaris', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(143, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Avanza', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(144, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Vios', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(145, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Rush', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(146, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Hilux', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(147, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Altis', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(148, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Alphard', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(149, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Toyota - Vellfire', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(150, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(151, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - i7', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(152, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - i5', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(153, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - i4', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(154, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - X1', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(155, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - X3', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(156, 'c59b8d37-e78c-430d-acda-b5604e635070', 'BWM - X5', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(157, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(158, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery - Omoda 5', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(159, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery - Tiggo 4 Pro', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(160, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery - Tiggo 5x', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(161, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery - Tiggo 7 Pro', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(162, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Chery - Tiggo 8 Pro', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(163, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(164, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - City', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(165, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - Civic', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(166, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - BRV', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(167, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - CRV', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(168, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - HRV', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(169, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - Accord', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(170, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - Odyssey', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(171, 'c59b8d37-e78c-430d-acda-b5604e635070', 'Honda - Jazz', 'CP', NULL, NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(172, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Cambry', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(173, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Yaris', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(174, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Avanza', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(175, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Vios', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(176, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Rush', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(177, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Hilux', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(178, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Altis', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(179, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Alphard', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(180, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Toyota - Vellfire', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(181, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - i7', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(182, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - i5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(183, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - i4', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(184, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - X1', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(185, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - X3', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(186, 'b524d709-0033-4e71-bcff-de3efff493ba', 'BWM - X5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(187, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Chery - Omoda 5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(188, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Chery - Tiggo 4 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(189, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Chery - Tiggo 5x', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(190, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Chery - Tiggo 7 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(191, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Chery - Tiggo 8 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(192, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - City', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(193, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - Civic', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(194, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - BRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(195, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - CRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(196, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - HRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(197, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - Accord', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(198, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - Odyssey', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(199, 'b524d709-0033-4e71-bcff-de3efff493ba', 'Honda - Jazz', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(200, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Cambry', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(201, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Yaris', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(202, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Avanza', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(203, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Vios', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(204, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Rush', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(205, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Hilux', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(206, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Altis', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(207, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Alphard', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(208, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Toyota - Vellfire', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(209, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - i7', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(210, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - i5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(211, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - i4', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(212, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - X1', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(213, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - X3', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(214, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'BWM - X5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(215, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Omoda 5', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(216, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Tiggo 4 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(217, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Tiggo 5x', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(218, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Tiggo 7 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(219, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Tiggo 8 Pro', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(220, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Chery - Arrizo 5', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(221, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - City', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(222, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - Civic', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(223, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - BRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(224, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - CRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(225, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - HRV', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(226, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - Accord', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(227, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - Odyssey', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(228, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Honda - Jazz', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(229, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(230, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Perodua - Alza', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(231, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Perodua - Myvi', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(232, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Proton', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(233, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Proton - Saga', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(234, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Proton - Iswara', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(235, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Proton - X50', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(236, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', 'Proton - X70', 'CP', NULL, NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(237, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(238, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'KD Auto Repair Sdn. Bhd. - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(239, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(240, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'Pyramid Car Express Sdn Bhd - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(241, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(242, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'BU9 Motors Sdn Bhd - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(243, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(244, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'One Utama Repair Sdn Bhd - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(245, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(246, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'Manjung Auto Services Sdn Bhd (BP Centre) - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(247, '16b2f926-ea98-4620-808d-04f7f35e099c', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(248, '16b2f926-ea98-4620-808d-04f7f35e099c', 'KD Auto Repair Sdn. Bhd. - honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(249, '16b2f926-ea98-4620-808d-04f7f35e099c', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(250, '16b2f926-ea98-4620-808d-04f7f35e099c', 'Pyramid Car Express Sdn Bhd - honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(251, '16b2f926-ea98-4620-808d-04f7f35e099c', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(252, '16b2f926-ea98-4620-808d-04f7f35e099c', 'BU9 Motors Sdn Bhd - honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(253, '16b2f926-ea98-4620-808d-04f7f35e099c', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(254, '16b2f926-ea98-4620-808d-04f7f35e099c', 'One Utama Repair Sdn Bhd - honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(255, '16b2f926-ea98-4620-808d-04f7f35e099c', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(256, '16b2f926-ea98-4620-808d-04f7f35e099c', 'Manjung Auto Services Sdn Bhd (BP Centre) - honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(257, '16b2f926-ea98-4620-808d-04f7f35e099c', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(258, '16b2f926-ea98-4620-808d-04f7f35e099c', 'BU9 Motors Sdn. Bhd. - honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(259, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(260, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(261, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(262, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(263, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(264, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(265, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(266, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(267, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(268, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Manjung Auto Services Sdn Bhd (BP Centre) - ', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(269, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(270, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'BU9 Motors Sdn. Bhd. - ', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(271, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(272, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(273, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(274, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(275, '21c25743-8e38-45e7-ad1f-310139f49bfc', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 08:57:31', '2023-11-08 08:57:31'),
(276, '21c25743-8e38-45e7-ad1f-310139f49bfc', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 08:57:31', '2023-11-08 08:57:31'),
(277, '2cdba83e-6acc-43a1-9714-7e421546d136', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:57', '2023-11-08 09:13:57'),
(278, '2cdba83e-6acc-43a1-9714-7e421546d136', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:57', '2023-11-08 09:13:57'),
(279, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:57', '2023-11-08 09:13:57'),
(280, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:57', '2023-11-08 09:13:57'),
(281, '2cdba83e-6acc-43a1-9714-7e421546d136', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(282, '2cdba83e-6acc-43a1-9714-7e421546d136', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(283, '2cdba83e-6acc-43a1-9714-7e421546d136', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(284, '2cdba83e-6acc-43a1-9714-7e421546d136', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(285, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(286, '2cdba83e-6acc-43a1-9714-7e421546d136', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(287, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(288, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(289, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(290, '2cdba83e-6acc-43a1-9714-7e421546d136', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 09:13:58', '2023-11-08 09:13:58'),
(291, '380b6404-5e29-4e56-9d5b-b3eec5a671c6', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:14:56', '2023-11-08 09:14:56'),
(292, '380b6404-5e29-4e56-9d5b-b3eec5a671c6', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:14:56', '2023-11-08 09:14:56'),
(293, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(294, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(295, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(296, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(297, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(298, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(299, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(300, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(301, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(302, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(303, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(304, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(305, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(306, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(307, '19c90f8b-a9d6-408e-a0e4-45a688be15c8', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:17:04', '2023-11-08 09:17:04'),
(308, '19c90f8b-a9d6-408e-a0e4-45a688be15c8', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:17:04', '2023-11-08 09:17:04'),
(309, '2d2119db-b047-4a7a-8888-502effa76992', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:27', '2023-11-08 09:38:27'),
(310, '2d2119db-b047-4a7a-8888-502effa76992', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:38:27', '2023-11-08 09:38:27'),
(311, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:34', '2023-11-08 09:38:34'),
(312, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 09:38:34', '2023-11-08 09:38:34'),
(313, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:34', '2023-11-08 09:38:34'),
(314, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'WS000825 - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:38:34', '2023-11-08 09:38:34'),
(315, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(316, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'WS000826 - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(317, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(318, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'WS000827 - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(319, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(320, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(321, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(322, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'WS000830 - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(323, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(324, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'WS000831 - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:38:35', '2023-11-08 09:38:35'),
(325, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(326, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(327, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(328, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(329, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(330, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(331, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(332, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(333, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(334, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(335, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(336, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(337, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(338, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(339, 'e08cbf9e-0a51-4004-9769-a87ae12955c6', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:42:35', '2023-11-08 09:42:35'),
(340, 'e08cbf9e-0a51-4004-9769-a87ae12955c6', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:42:35', '2023-11-08 09:42:35'),
(341, '0e63b507-db39-4892-851d-53474a4886e4', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(342, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000841 - Honda', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(343, '0e63b507-db39-4892-851d-53474a4886e4', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(344, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000842 - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(345, '0e63b507-db39-4892-851d-53474a4886e4', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(346, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000843 - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(347, '0e63b507-db39-4892-851d-53474a4886e4', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(348, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000844 - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(349, '0e63b507-db39-4892-851d-53474a4886e4', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(350, '0e63b507-db39-4892-851d-53474a4886e4', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(351, '0e63b507-db39-4892-851d-53474a4886e4', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(352, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000847 - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(353, '0e63b507-db39-4892-851d-53474a4886e4', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:08'),
(354, '0e63b507-db39-4892-851d-53474a4886e4', 'WS000848 - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:43:09', '2023-11-08 09:43:09'),
(355, 'b4d06062-a48c-4fb7-a509-fcbd1014aeb7', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:31', '2023-11-08 09:44:31'),
(356, 'b4d06062-a48c-4fb7-a509-fcbd1014aeb7', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 09:44:31', '2023-11-08 09:44:31'),
(357, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(358, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000850 - Honda', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(359, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(360, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000851 - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(361, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(362, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000852 - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(363, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(364, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000853 - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(365, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(366, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(367, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(368, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000856 - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(369, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(370, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', 'WS000857 - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(371, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(372, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(373, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(374, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(375, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(376, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(377, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(378, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(379, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(380, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(381, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(382, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(383, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(384, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(385, '24b0b540-d6d0-4fdf-b24e-633af5519a7d', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:12:02', '2023-11-08 10:12:02'),
(386, '24b0b540-d6d0-4fdf-b24e-633af5519a7d', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:12:02', '2023-11-08 10:12:02'),
(387, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(388, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(389, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(390, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(391, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(392, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(393, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(394, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(395, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(396, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(397, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(398, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(399, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(400, '6f93d36c-3bc7-461b-9984-c3dd476712d1', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(401, '2fde06a7-0ecc-44ce-91dc-e7124b8b69f0', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:20:49', '2023-11-08 10:20:49'),
(402, '2fde06a7-0ecc-44ce-91dc-e7124b8b69f0', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:20:49', '2023-11-08 10:20:49'),
(403, 'e4668046-9986-43ec-b9d1-76a531900288', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:21:41', '2023-11-08 10:21:41'),
(404, 'e4668046-9986-43ec-b9d1-76a531900288', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:21:41', '2023-11-08 10:21:41'),
(405, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(406, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(407, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(408, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(409, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(410, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(411, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(412, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(413, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(414, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(415, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(416, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(417, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(418, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(419, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(420, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'KD Auto Repair Sdn. Bhd. - Honda', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(421, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(422, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(423, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(424, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(425, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(426, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(427, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(428, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(429, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(430, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(431, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(432, 'a3ea2db6-5213-4074-9b58-db6a937527d6', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(433, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(434, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(435, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(436, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(437, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(438, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(439, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(440, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:41'),
(441, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(442, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(443, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(444, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(445, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(446, '65f52cb7-1bc0-4db0-b51e-9741f0308987', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 10:33:42', '2023-11-08 10:33:42'),
(447, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(448, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'KD Auto Repair Sdn. Bhd. - Honda', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(449, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(450, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(451, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(452, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(453, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(454, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(455, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(456, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(457, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(458, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(459, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(460, '630208c1-471c-4edd-a279-9f9f2fcfc49f', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(461, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59');
INSERT INTO `psupddtl` (`id`, `psupduid`, `psdtlkey`, `psupdsts`, `psupdrmk`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(462, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'KD Auto Repair Sdn. Bhd. - Honda', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(463, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(464, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(465, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(466, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(467, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(468, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(469, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(470, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(471, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(472, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(473, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(474, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'SequelizeValidationError: notNull Violation: pswrsfrc.pswrsuid cannot be null', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(475, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(476, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(477, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(478, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(479, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(480, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(481, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(482, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(483, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(484, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(485, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(486, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(487, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(488, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(489, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(490, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'KD Auto Repair Sdn. Bhd. - Honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(491, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(492, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(493, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(494, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(495, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(496, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(497, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(498, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(499, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(500, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(501, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(502, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(503, '44bee911-e3c1-4eba-bd18-30543c6cd4f0', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:10', '2023-11-08 10:41:10'),
(504, '44bee911-e3c1-4eba-bd18-30543c6cd4f0', 'KD Auto Repair Sdn. Bhd. - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:10', '2023-11-08 10:41:10'),
(505, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(506, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(507, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(508, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(509, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(510, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(511, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(512, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(513, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(514, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(515, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(516, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(517, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(518, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(519, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(520, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'KD Auto Repair Sdn. Bhd. - Honda', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(521, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Pyramid Car Express Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(522, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Pyramid Car Express Sdn Bhd - Proton', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(523, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'BU9 Motors Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(524, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'BU9 Motors Sdn Bhd - Toyota', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(525, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'One Utama Repair Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(526, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'One Utama Repair Sdn Bhd - BMW', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(527, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(528, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'BU9 Motors Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(529, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Perodua Service (KD) Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(530, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Perodua Service (KD) Sdn Bhd - Perodua', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(531, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Chery Auto Service Sdn Bhd', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(532, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'Chery Auto Service Sdn Bhd - Chery', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(533, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Lexus', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(534, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Lexus - ', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(535, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Maserati', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(536, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Maserati - ', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(537, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Tesla', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(538, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', 'Tesla - ', 'CP', NULL, NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(539, '54ff6bbb-eb46-49ae-b4f3-4db5a8c7e888', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:12:22', '2023-11-14 10:12:22'),
(540, 'efac0f26-ba9a-4c80-9d6b-7b6042e82aec', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-14 10:13:09', '2023-11-14 10:13:09'),
(541, '302c39be-f001-4562-aa63-4f82f797fb72', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-14 10:15:09', '2023-11-14 10:15:09'),
(542, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'KD Auto Repair Sdn. Bhd.', 'FL', 'Duplicate Data', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(543, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(544, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(545, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(546, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(547, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(548, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(549, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(550, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(551, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(552, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(553, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(554, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(555, '9f0251e3-7811-4d08-b812-cb7743eae54d', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(556, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(557, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(558, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(559, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(560, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(561, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(562, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(563, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(564, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(565, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(566, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(567, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(568, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(569, '729f67c5-667d-4c99-abaa-f61fec89a89f', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(570, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'KD Auto Repair Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(571, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'KD Auto Repair Sdn. Bhd. - Honda', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(572, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Pyramid Car Express Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(573, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Pyramid Car Express Sdn Bhd - Proton', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(574, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'BU9 Motors Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(575, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'BU9 Motors Sdn Bhd - Toyota', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(576, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'One Utama Repair Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(577, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'One Utama Repair Sdn Bhd - BMW', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(578, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Manjung Auto Services Sdn Bhd (BP Centre)', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(579, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'BU9 Motors Sdn. Bhd.', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(580, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Perodua Service (KD) Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(581, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Perodua Service (KD) Sdn Bhd - Perodua', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(582, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Chery Auto Service Sdn Bhd', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(583, 'd49439c4-e863-404c-a100-ef95dc73a9f4', 'Chery Auto Service Sdn Bhd - Chery', 'CP', NULL, NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42');

-- --------------------------------------------------------

--
-- Table structure for table `psupddtr`
--

CREATE TABLE `psupddtr` (
  `id` int(11) NOT NULL,
  `psupduid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psupdfnm` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psupdudt` datetime DEFAULT '2023-11-07 10:01:12',
  `psupdtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psupdrmk` text COLLATE utf8mb4_unicode_ci,
  `psupdusr` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psupdsts` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psupddtr`
--

INSERT INTO `psupddtr` (`id`, `psupduid`, `psupdfnm`, `psupdudt`, `psupdtyp`, `psupdrmk`, `psupdusr`, `psupdsts`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(20, 'c59b8d37-e78c-430d-acda-b5604e635070', 'e5a3ef76-4234-4c47-b649-ab18c1583693.csv', '2023-11-08 03:39:50', 'CAR', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 03:39:50', '2023-11-08 03:39:50'),
(21, 'b524d709-0033-4e71-bcff-de3efff493ba', 'e1ccc626-be0d-4cd1-94ba-4ef19b8c8c32.csv', '2023-11-08 03:42:51', 'CAR', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 03:42:51', '2023-11-08 03:42:51'),
(22, 'e23e4d18-6c7f-4f2f-88aa-56ac47dfbbdb', '23671ac3-01ea-411a-ad0a-829e9db16049.csv', '2023-11-08 03:48:58', 'CAR', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 03:48:58', '2023-11-08 03:48:58'),
(23, '6681c654-fe86-426a-9da2-ef69b4be2a3f', 'defb1b34-259b-4949-84ea-394ace25934e.csv', '2023-11-08 08:34:21', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 08:34:21', '2023-11-08 08:34:21'),
(24, '16b2f926-ea98-4620-808d-04f7f35e099c', '548f6386-2abd-4062-861f-635ecd9907e2.csv', '2023-11-08 08:36:06', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 08:36:06', '2023-11-08 08:36:06'),
(25, 'd5f8b0ae-0944-435b-b1c4-7c2f2699d800', '0de2aa86-ea17-4033-9d80-170838530483.csv', '2023-11-08 08:54:44', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 08:54:44', '2023-11-08 08:54:44'),
(26, '21c25743-8e38-45e7-ad1f-310139f49bfc', '618e1639-3f4d-4c43-8a89-405639e2ba98.csv', '2023-11-08 08:57:31', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 08:57:31', '2023-11-08 08:57:31'),
(27, '2cdba83e-6acc-43a1-9714-7e421546d136', '06146e4c-c175-4cd7-9bcd-4b466a27b0ff.csv', '2023-11-08 09:13:57', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 09:13:57', '2023-11-08 09:13:58'),
(28, '380b6404-5e29-4e56-9d5b-b3eec5a671c6', '764b1110-c2e1-4490-90bb-ecb2163112dc.csv', '2023-11-08 09:14:56', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 09:14:56', '2023-11-08 09:14:56'),
(29, 'c09da68f-ae11-42e5-bcc4-d31bc4dbf0b8', 'a817e969-d7fa-4912-97e9-21fd3b5bc2e9.csv', '2023-11-08 09:15:49', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:15:49', '2023-11-08 09:15:49'),
(30, '19c90f8b-a9d6-408e-a0e4-45a688be15c8', '202ac6cf-3666-4aaa-a237-bcb8a9663633.csv', '2023-11-08 09:17:04', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:17:04', '2023-11-08 09:17:04'),
(31, '2d2119db-b047-4a7a-8888-502effa76992', 'f1d94be9-b2f5-41d4-a67d-59d9e0f9ca3f.csv', '2023-11-08 09:38:27', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 09:38:27', '2023-11-08 09:38:27'),
(32, '4aea2bb7-e655-40e6-a40c-2ff7d46fa4bc', 'a2d8020a-ed9f-4796-be51-2304eb3e645f.csv', '2023-11-08 09:38:34', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 09:38:34', '2023-11-08 09:38:35'),
(33, '4d2fca36-f968-4543-b14b-852ca5cc7329', 'd5beb6fc-6ae9-4985-97c8-bb2419dff54c.csv', '2023-11-08 09:42:06', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:42:06', '2023-11-08 09:42:06'),
(34, 'e08cbf9e-0a51-4004-9769-a87ae12955c6', '6471e941-88d4-43d6-8846-b3ec444b49e2.csv', '2023-11-08 09:42:35', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:42:35', '2023-11-08 09:42:35'),
(35, '0e63b507-db39-4892-851d-53474a4886e4', 'c0a0f14a-760c-4fde-97ed-dd4abbe33ced.csv', '2023-11-08 09:43:08', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:43:08', '2023-11-08 09:43:09'),
(36, 'b4d06062-a48c-4fb7-a509-fcbd1014aeb7', '3872b332-7d8d-400a-a753-97cdbf1183c9.csv', '2023-11-08 09:44:31', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:44:31', '2023-11-08 09:44:31'),
(37, '59d69873-c461-4d6f-a178-e8f64c6b3ad4', '3ca3b415-ad05-448a-aebe-675165082eff.csv', '2023-11-08 09:44:45', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 09:44:45', '2023-11-08 09:44:45'),
(38, 'e48643a9-ba7e-414b-b1b6-ae61ef2432d8', '089f7866-531c-42ef-adb7-8c6cbea98d5a.csv', '2023-11-08 10:11:44', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:11:44', '2023-11-08 10:11:44'),
(39, '24b0b540-d6d0-4fdf-b24e-633af5519a7d', 'd4098c9f-e11e-46ce-8cee-e24ab998176e.csv', '2023-11-08 10:12:02', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:12:02', '2023-11-08 10:12:02'),
(40, '6f93d36c-3bc7-461b-9984-c3dd476712d1', '2aac5433-a8f7-490f-b8bc-b63847f8ded1.csv', '2023-11-08 10:19:30', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:19:30', '2023-11-08 10:19:30'),
(41, '2fde06a7-0ecc-44ce-91dc-e7124b8b69f0', 'e899d240-4c1c-4b9a-b180-8e6fcec75b00.csv', '2023-11-08 10:20:49', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:20:49', '2023-11-08 10:20:49'),
(42, 'e4668046-9986-43ec-b9d1-76a531900288', '35598474-c5ef-4595-9efd-0064212de1a7.csv', '2023-11-08 10:21:41', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:21:41', '2023-11-08 10:21:41'),
(43, 'b610c9d2-d28d-412b-8fc0-68e88cce1ed4', 'deb3f76d-bae9-46f6-841e-84fab128f4d2.csv', '2023-11-08 10:22:05', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:22:05', '2023-11-08 10:22:05'),
(44, 'a3ea2db6-5213-4074-9b58-db6a937527d6', '7d0841b4-ac68-4a00-bd0f-9fe3851d28f3.csv', '2023-11-08 10:24:34', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:24:34', '2023-11-08 10:24:34'),
(45, '65f52cb7-1bc0-4db0-b51e-9741f0308987', '3fc025f3-375e-45ea-9c01-630173dfa558.csv', '2023-11-08 10:33:41', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:33:41', '2023-11-08 10:33:42'),
(46, '630208c1-471c-4edd-a279-9f9f2fcfc49f', '87dc2c46-e8f3-46d5-8d42-4a2f1072af90.csv', '2023-11-08 10:33:51', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:33:51', '2023-11-08 10:33:51'),
(47, '01a8c3ea-46f8-46c0-a368-fbe6e3707fec', '83cdebda-f6d1-47b0-8516-3fc11cd86f47.csv', '2023-11-08 10:33:59', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:33:59', '2023-11-08 10:33:59'),
(48, 'fb18b651-760b-484f-a82a-5647e6fdcd15', 'fdf967e1-e3c3-45ce-8e47-cc13d2a74e7b.csv', '2023-11-08 10:36:18', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:36:18', '2023-11-08 10:36:18'),
(49, 'a1e7f707-de39-435a-baa9-d228e4dbe9d6', '02fa20ff-a714-4684-8b8a-bd35ee4e20c2.csv', '2023-11-08 10:36:29', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-08 10:36:29', '2023-11-08 10:36:29'),
(50, '44bee911-e3c1-4eba-bd18-30543c6cd4f0', 'b3d4a7d8-5ec9-4a28-88e7-eef19e32e058.csv', '2023-11-08 10:41:10', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:41:10', '2023-11-08 10:41:10'),
(51, 'c2883269-71b5-4aa2-bbb5-1dd3123efd29', 'c896c474-a012-49a4-9349-c6d40e43962a.csv', '2023-11-08 10:41:49', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(52, 'af6491a5-a655-497f-8f3c-f4b1646b6748', 'e69f68d6-beb3-405f-969e-34fb39d6bc8a.csv', '2023-11-08 10:42:30', 'WRS', NULL, 'admin', 'CP', NULL, NULL, '2023-11-08 10:42:30', '2023-11-08 10:42:30'),
(53, 'f9c06ee9-e4df-47fc-b405-cde54d3aad60', '979a8602-a7ba-48da-b932-6b4995229da6.csv', '2023-11-14 09:21:48', 'CAR', NULL, 'admin', 'CP', NULL, NULL, '2023-11-14 09:21:48', '2023-11-14 09:21:48'),
(54, '54ff6bbb-eb46-49ae-b4f3-4db5a8c7e888', '6b24ab3c-d0c5-4bc1-a5ad-b08fe40701ee.csv', '2023-11-14 10:12:22', 'WRS', NULL, 'quintonpyx', 'PD', NULL, NULL, '2023-11-14 10:12:22', '2023-11-14 10:12:22'),
(55, 'efac0f26-ba9a-4c80-9d6b-7b6042e82aec', 'cff845a4-0b5d-4d5c-a3e7-92e364dc48b3.csv', '2023-11-14 10:13:09', 'WRS', NULL, 'quintonpyx', 'PD', NULL, NULL, '2023-11-14 10:13:09', '2023-11-14 10:13:09'),
(56, '302c39be-f001-4562-aa63-4f82f797fb72', '0966fd9e-3119-41dd-86bd-76120550de55.csv', '2023-11-14 10:15:09', 'WRS', NULL, 'quintonpyx', 'PD', NULL, NULL, '2023-11-14 10:15:09', '2023-11-14 10:15:09'),
(57, '9f0251e3-7811-4d08-b812-cb7743eae54d', '01fa75be-a3c9-4c0d-aecf-2cd6c7555ee0.csv', '2023-11-14 10:19:42', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(58, '729f67c5-667d-4c99-abaa-f61fec89a89f', '021e5001-a77a-4907-9bf7-0e6d7884df41.csv', '2023-11-14 10:22:01', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(59, 'd49439c4-e863-404c-a100-ef95dc73a9f4', '7b7cc448-c3f5-4109-9ef6-793040e1e39b.csv', '2023-11-14 10:33:42', 'WRS', NULL, 'quintonpyx', 'CP', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42');

-- --------------------------------------------------------

--
-- Table structure for table `psusrprf`
--

CREATE TABLE `psusrprf` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psusrnam` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psusreml` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrpwd` varchar(250) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psusrsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psusrtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psusrphn` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psstsdt8` datetime DEFAULT NULL,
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

INSERT INTO `psusrprf` (`id`, `psusrunm`, `psusrnam`, `psusreml`, `psusrpwd`, `psusrsts`, `psusrtyp`, `psusrphn`, `psstsdt8`, `pspwdatm`, `pschgpwd`, `pstfacde`, `pstfarec`, `pstfaact`, `psfstlgn`, `psusrals`, `psusrrol`, `psusrsck`, `psapptkn`, `psmsgurd`, `psredind`, `pscurrom`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'admin', 'SIT Tester', 'sittester@gmail.com', '$2a$10$/gz.klu2qfopo4ZjOAfCle88I4452YeqwiJZwlmpJnehci9sFSvoe', 'A', 'ADM', '0123456789', '2022-11-30 00:00:00', 0, 0, '', '', 0, 0, 'admin', 'ADM', '', '', '0', 'Y', '', 'admin', 'admin', '2022-11-30 00:00:00', '2023-11-14 02:48:33'),
(12, '60166260792', 'Chia Wen Qi', 'chiawq@33digitec.com', '$2a$10$T4ZxlRf7fiP5ucSkVPAvQOlVQYb5BltTXq6OYU2BIYJCX.o93GiBW', 'A', 'MBR', '0166260792', '2022-12-28 04:30:57', 0, 1, '', '', 0, 0, '', 'ADM', NULL, 'ExponentPushToken[g8-q5kH7ubkpaUe6sbTO4_]', 'N', 'Y', '', NULL, NULL, '2022-12-28 04:30:57', '2023-01-13 13:13:15'),
(13, 'leeck', 'Lee Chun Kit', 'leeck@33digitec.com', '$2a$10$2lradaMKVuohEpXFdhed1OOhdVxa.8RQ4LkkEOWW5lDkKS8ROsiOq', 'A', 'ADM', '0123567890', '2022-12-28 04:31:17', 0, 0, '', '', 0, 0, '', 'ADM', NULL, NULL, 'N', 'Y', '', NULL, 'leeck', '2022-12-28 04:31:17', '2023-11-15 02:29:52'),
(17, 'james', 'James', 'james@mail.com', '$2a$10$c4UQVZWGlEbfPz/u5/cxzeSicQAfIDhMVF2NvBtHjottDsdIJ72sy', 'A', 'ADM', '123132', '2021-12-15 04:30:12', 0, 0, '', '', 0, 0, '', 'ADM', '', '', 'N', 'Y', '', NULL, NULL, '2021-12-15 04:30:12', '2023-09-24 14:56:32'),
(18, 'aqilah', 'Aqilah', 'aqilah@mail.com', '$2a$10$DBXo2SEgZxnjdXOI/.RInOfaygfTcYtLD5p7CiY/H8GziF.DUWrx6', 'A', 'ADM', '123123', '2021-12-15 04:31:43', 0, 0, '', '', 0, 0, '', 'ADM', '', '', 'N', 'Y', '', NULL, NULL, '2021-12-15 04:31:43', '2023-10-06 07:46:43'),
(20, 'cwq', 'Chia Wen Qi', 'chiawq@33digitec.com', '$2a$10$KzRG9Jun4Rc1paA8byLDCOwRrlyTX7.x6vz6BiPjlJJnK/cliFybO', 'A', 'ADM', '0166260792', '2021-12-21 07:11:05', 0, 0, '', '', 0, 0, '', 'ADM', '', '', 'N', 'Y', '', NULL, 'cwq', '2021-12-21 07:11:05', '2023-09-29 08:23:02'),
(22, 'chiawq@33digitec.com10', 'Wen Qi Chia', 'chiawq@33digitec.com10', '$2a$10$cpOp1fOwENfFmQ.McnYR9uyzkG/9Jv5mRejVqjYbIAAl6pz1l0Q5G', 'A', 'MBR', '016-6260792', '2023-03-17 03:22:50', 0, 1, '', '', 0, 0, '', 'MBR', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-03-17 03:22:50', '2023-04-17 07:55:25'),
(23, 'jsjs@sus.com', 'JDJ JDJ', 'jsjs@sus.com', '$2a$10$vokVqKdBdFyUrx67L7RmCu1uvC3f5N4RigGnhCfvwz3z/QvgM0M/a', 'A', 'MBR', '54545', '2023-03-17 10:41:06', 0, 1, '', '', 0, 1, '', 'MBR', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-03-17 10:41:06', '2023-03-17 10:41:06'),
(24, 'jsjs@fsus.com', 'JDJ JDJ', 'jsjs@fsus.com', '$2a$10$p03r/2w8AmCOYCO4eFyBHu2CEThiGwrsJnoWl/.CJjIQSn7jyWtJe', 'A', 'MBR', '545454', '2023-03-17 10:42:47', 0, 1, '', '', 0, 1, '', 'MBR', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-03-17 10:42:47', '2023-03-17 10:42:47'),
(25, 'james@gmail.com', 'JAMES JaMES', 'james@gmail.com', '$2a$10$W9seStRUisrhnv8pkVbTluDHi2jLsilQExik21ojuqTC37GYepC4m', 'A', 'MBR', '123456', '2023-03-17 11:02:40', 0, 1, '', '', 0, 0, '', 'MBR', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-03-17 11:02:41', '2023-04-26 06:33:40'),
(26, 'james@33digitec.com10', 'Wen Qi Chia', 'james@33digitec.com10', '$2a$10$yRR.wiFabf52bn9eXipoquVVUZYqSuE7m3V7nftdBi7O3zBq72ZFS', 'A', 'MBR', '123456', '2023-03-17 11:09:20', 0, 1, '', '', 0, 0, '', 'MBR', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-03-17 11:09:20', '2023-03-22 04:55:34'),
(27, 'S003', 'Emely Ng', 'quinton@gmail.com', '$2a$10$RK4KsE0R4vWfDvCwtaH4K.XGrfvq0ZJZCAloUM0qXLaIy1JGlVvpW', 'A', 'STF', '0193903300', NULL, 0, 1, '', '', 0, 1, '', 'BO', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-05-06 06:38:01', '2023-09-19 09:16:02'),
(29, 'quintonpyx', 'Quinton Pang', 'quinton@33digitec.com', '$2a$10$KzRG9Jun4Rc1paA8byLDCOwRrlyTX7.x6vz6BiPjlJJnK/cliFybO', 'A', 'ADM', '0166260792', '2021-12-21 07:11:05', 0, 0, '', '', 0, 0, '', 'ADM', '', '', 'N', 'Y', '', 'quintonpyx', 'quintonpyx', '2021-12-21 07:11:05', '2023-11-14 13:26:36'),
(30, 'yzh', 'Yeoh Zhe Heng', 'yeohzh@33digitec.com', '$2a$10$KzRG9Jun4Rc1paA8byLDCOwRrlyTX7.x6vz6BiPjlJJnK/cliFybO', 'A', 'ADM', '0166260792', '2021-12-21 07:11:05', 0, 0, '', '', 0, 0, '', 'ADM', '', '', 'N', 'Y', '', 'yzh', 'yzh', '2021-12-21 07:11:05', '2023-09-21 09:36:55'),
(32, 'anson', 'Anson', 'anson111@hotmail.com', '$2a$10$93gUMc730GGjUzQTRznGxOp7iVIiJTb.dNdMjU7ELHHXbIxNiILGa', 'A', 'ADM', '0123456789', '2023-09-19 06:58:11', 0, 1, '', '', 0, 0, '', 'PRO', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-19 06:58:11', '2023-09-20 03:17:09'),
(33, 'janice', 'Janice', 'soowailie.csc@gmail.com', '$2a$10$dxnVkc72ovO.kMcpVgHjGuG6XHt0AL0enhnBrxBzwW9cc2r056okS', 'A', 'ADM', '0107667933', '2023-09-19 06:59:55', 0, 0, '', '', 0, 0, '', 'ADM', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-19 06:59:55', '2023-09-26 06:23:36'),
(34, 'thiru', 'Thiru', 'test123@hotmail.com', '$2a$10$NBecz6PJWnbKgNFebNvsd.zNfmku7xYYPyvz7v7h/QAQ3h5hIGK4W', 'A', 'ADM', '0123345545', '2023-09-19 07:01:08', 0, 1, '', '', 0, 0, '', 'ADM', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-19 07:01:08', '2023-09-20 07:39:03'),
(35, 'roychan', 'Roy Chan', 'roychan2209@gmail.com', '$2a$10$nKbYRmQod5fmED5HYr83seP3wR5z1XPpfU3rytJPyf0YIA178EYaS', 'A', 'ADM', '0193735518', '2023-09-19 07:03:58', 0, 1, '', '', 0, 1, '', 'BO', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-19 07:03:58', '2023-09-19 07:03:58'),
(36, 'joetan', 'Joe Tan Zhi Yan', 'joetan@gmail.com', '$2a$10$bhvY.NtuXdSKUU16jrmZteBflWK4DdWEvC8rIZhB4wE1DUVQTFbVC', 'A', 'ADM', '0123309999', '2023-09-19 12:13:12', 0, 0, '', '', 0, 0, '', 'ADM', NULL, NULL, 'N', 'Y', '', NULL, 'joetan', '2023-09-19 12:13:12', '2023-09-20 09:53:42'),
(41, 'jacky', 'jacky', 'soo@gmail.com', '$2a$10$rNHPoek5AbEtPtLQODwYVe/HP7YaEK2zht9AxaY3hLvK8YqJiVACi', 'A', 'ADM', '0107667933', '2023-09-20 08:44:18', 0, 0, '', '', 0, 0, '', 'BO', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-20 08:44:19', '2023-09-20 08:47:46'),
(48, 'ansonawh', 'Anson', 'angweihan@gmail.com', '$2a$10$MdV0Pw9J9rPCuRh3GJ2uaOilpL8.9lNV2DTOVnpgPd.ERc7hScsgq', 'A', 'ADM', '0121234567', '2023-09-27 12:57:53', 0, 1, '', '', 0, 1, '', 'ADM', NULL, NULL, 'N', 'Y', '', NULL, NULL, '2023-09-27 12:57:54', '2023-09-27 12:57:54');

-- --------------------------------------------------------

--
-- Table structure for table `psusrscb`
--

CREATE TABLE `psusrscb` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `endpoint` mediumtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `expirationTime` bigint(20) DEFAULT NULL,
  `auth_key` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `auth_p256dh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psusrscb`
--

INSERT INTO `psusrscb` (`id`, `psusrunm`, `endpoint`, `expirationTime`, `auth_key`, `auth_p256dh`, `createdAt`, `updatedAt`) VALUES
(1, 'admin', 'https://fcm.googleapis.com/fcm/send/erMKLlhdNUg:APA91bGl9TGu6dPkGKrpMebnH23_UmGp6q4d4vAThUPwtBBvQzKam3012FpMz9xqfMb22cKQeVpHpaRebMAmqkKa_5ZPusiUCjuiJjLuNfGANa9OWEMc4rwWb4RqXsA_fkt49T61ny3-', 0, '9BX7Joqxldiu1xmN3BwTFw', 'BEhfjXrb1qVVv3MPMTBl2he4i-2dJR9Oq8vyLjO4wm4VAAKRsxixDfkiP47uRD2F1hSZXO9Q8mzmPsFQouWsuA4', '2023-06-12 07:27:45', '2023-06-12 07:27:45'),
(2, 'quinton', 'https://fcm.googleapis.com/fcm/send/erMKLlhdNUg:APA91bGl9TGu6dPkGKrpMebnH23_UmGp6q4d4vAThUPwtBBvQzKam3012FpMz9xqfMb22cKQeVpHpaRebMAmqkKa_5ZPusiUCjuiJjLuNfGANa9OWEMc4rwWb4RqXsA_fkt49T61ny3-', 0, '9BX7Joqxldiu1xmN3BwTFw', 'BEhfjXrb1qVVv3MPMTBl2he4i-2dJR9Oq8vyLjO4wm4VAAKRsxixDfkiP47uRD2F1hSZXO9Q8mzmPsFQouWsuA4', '2023-06-12 08:10:59', '2023-06-12 09:27:49');

-- --------------------------------------------------------

--
-- Table structure for table `psvchmas`
--

CREATE TABLE `psvchmas` (
  `id` int(11) NOT NULL,
  `pscifuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchcpl` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchmke` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchmdl` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchvnt` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psvchclr` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `psvchcyr` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvchsts` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `psvchstd` datetime DEFAULT '2023-06-09 05:37:42',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psvchmas`
--

INSERT INTO `psvchmas` (`id`, `pscifuid`, `psvchuid`, `psvchcpl`, `psvchmke`, `psvchmdl`, `psvchvnt`, `psvchclr`, `psvchcyr`, `psvchsts`, `psvchstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'C100021', 'V100156', 'AXY1111', '', '', '', '', '2013', 'Y', '2023-09-14 03:17:45', 'admin1', 'admin1', '2023-09-14 06:27:05', '2023-09-14 06:27:05'),
(2, 'C100022', 'V100157', 'CIY9831', '', '', '', '', '2013', 'Y', '2023-09-14 03:17:45', 'admin1', 'admin1', '2023-09-14 06:35:23', '2023-09-14 06:35:23'),
(3, 'C100022', 'V100158', 'PXZ6100', 'ferrari', 'spider 488', '', '', '2013', 'Y', '2023-09-14 06:42:12', 'admin1', 'admin1', '2023-09-14 06:48:46', '2023-09-14 06:48:46'),
(4, 'C100022', 'V100159', 'JXK6168', 'myvi', 'myvi', '', '', '2013', 'Y', '2023-09-14 06:42:12', 'admin1', 'admin1', '2023-09-14 08:42:57', '2023-09-14 08:42:57'),
(5, 'C100022', 'V100160', 'ZYB7813', 'myvi', 'myvi', '', '', '2012', 'Y', '2023-09-14 06:42:12', 'admin1', 'admin1', '2023-09-14 08:54:38', '2023-09-14 08:54:38'),
(6, 'C100022', 'V100161', 'ZSN3329', 'myvi', 'myvi', '', '', '2012', 'Y', '2023-09-14 09:30:47', 'admin1', 'admin1', '2023-09-14 09:41:47', '2023-09-14 09:41:47'),
(7, 'C100022', 'V100162', 'EDC6513', 'MYVI', 'MYVI', '', '', '2012', 'Y', '2023-09-14 10:54:11', 'admin1', 'admin1', '2023-09-14 15:15:11', '2023-09-14 15:15:11'),
(8, 'C100022', 'V100163', 'GWQ1036', 'myvi', 'myvi', '', '', '2013', 'Y', '2023-09-14 10:54:11', 'admin1', 'admin1', '2023-09-14 16:15:31', '2023-09-14 16:15:31'),
(9, 'C100022', 'V100164', 'PSH3091', 'myvi', 'myvi', '', '', '2015', 'Y', '2023-09-14 10:54:11', 'admin1', 'admin1', '2023-09-15 05:48:08', '2023-09-15 05:48:08'),
(10, 'C100022', 'V100165', 'DYI8831', 'MYVI', 'SE', '', '', '2014', 'Y', '2023-09-15 22:15:45', 'admin1', 'admin1', '2023-09-16 09:28:45', '2023-09-16 09:28:45'),
(11, 'C100022', 'V100166', 'ADU2989', 'MYVI', 'SE', '', '', '2015', 'Y', '2023-09-15 22:15:45', 'admin1', 'admin1', '2023-09-16 12:12:03', '2023-09-16 12:12:03'),
(12, 'C100022', 'V100167', 'RSI0677', 'myvi', 'se', '', '', '2013', 'Y', '2023-09-16 15:04:00', 'admin1', 'admin1', '2023-09-16 18:53:27', '2023-09-16 18:53:27'),
(13, 'C100022', 'V100168', 'YRI3566', 'MYVI', 'SE', '', '', '2015', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 07:13:37', '2023-09-17 07:13:37'),
(14, 'C100022', 'V100169', 'YSZ2188', 'MYVI', 'SE 2023', '', '', '2013', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 07:28:39', '2023-09-17 07:28:39'),
(15, 'C100022', 'V100170', 'BBX9082', 'MYVI', 'SE 2023', '', '', '2013', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 12:03:13', '2023-09-17 12:03:13'),
(16, 'C100022', 'V100171', 'XHH7319', 'MYVI', 'SE', '', '', '2015', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 12:16:38', '2023-09-17 12:16:38'),
(17, 'C100022', 'V100172', 'IMN9262', 'MYVI', 'SE 2023', '', '', '2014', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 12:26:26', '2023-09-17 12:26:26'),
(18, 'C100022', 'V100173', 'IDA9570', 'MYVI', 'SE', '', '', '2015', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 12:41:39', '2023-09-17 12:41:39'),
(19, 'C100022', 'V100174', 'DHA0162', 'MYVI', 'SE 2023', '', '', '2013', 'Y', '2023-09-17 03:35:03', 'admin1', 'admin1', '2023-09-17 12:46:57', '2023-09-17 12:46:57'),
(20, 'C100022', 'V100175', 'GQV2186', 'MYVI', 'SE', '', '', '2013', 'Y', '2023-09-19 13:12:41', 'aqilah', 'aqilah', '2023-09-20 04:47:11', '2023-09-20 04:47:11'),
(21, 'C100022', 'V100176', 'JSB0695', 'MYVI', 'SE', '', '', '2012', 'Y', '2023-09-20 05:37:37', 'aqilah', 'aqilah', '2023-09-20 05:51:19', '2023-09-20 05:51:19'),
(22, 'C100022', 'V100177', 'RSH4666', 'MYVI', 'SE', '', '', '2013', 'Y', '2023-09-20 06:57:45', 'aqilah', 'aqilah', '2023-09-20 07:59:21', '2023-09-20 07:59:21'),
(23, 'C100022', 'V100178', 'GFR5248', 'MYVI', 'SE', '', '', '2013', 'Y', '2023-09-20 08:46:52', 'aqilah', 'aqilah', '2023-09-20 08:50:15', '2023-09-20 08:50:15'),
(24, 'C100023', 'V100179', 'AUI9651', '', '', '', '', '2012', 'Y', '2023-09-21 02:13:18', 'cwq', 'cwq', '2023-09-21 04:09:18', '2023-09-21 04:09:18'),
(25, 'C100022', 'V100180', 'RWB8672', 'A', 'A', '', '', '2015', 'Y', '2023-09-21 02:13:18', 'cwq', 'cwq', '2023-09-21 04:23:40', '2023-09-21 04:23:40'),
(26, 'C100022', 'V100181', 'KDJ5005', 'MYVI', 'SE', '', '', '2013', 'Y', '2023-09-21 02:13:18', 'aqilah', 'aqilah', '2023-09-21 04:57:15', '2023-09-21 04:57:15'),
(27, 'C100022', 'V100182', 'UJW9065', 'MYVI', '2023', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 05:00:53', '2023-09-21 05:00:53'),
(28, 'C100022', 'V100183', 'TEJ3370', 'myvi', 'se', '', '', '2013', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 05:05:42', '2023-09-21 05:05:42'),
(29, 'C100022', 'V100184', 'NGN7013', 'myvi', '2023', '', '', '2012', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 05:08:22', '2023-09-21 05:08:22'),
(30, 'C100022', 'V100185', 'ESX9509', 'MYVI', '2023', '', '', '2013', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 06:58:16', '2023-09-21 06:58:16'),
(31, 'C100024', 'V100186', 'RNI6027', 'Proton', 'X70', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'admin', 'admin', '2023-09-21 08:00:44', '2023-09-21 08:00:44'),
(32, 'C100021', 'V100187', 'YVF3030', 'Toyota', 'Vellfire', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'admin', 'admin', '2023-09-21 08:03:25', '2023-09-21 08:03:25'),
(33, 'C100022', 'V100188', 'LFZ6360', 'myvi', 'new', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 08:58:23', '2023-09-21 08:58:23'),
(34, 'C100025', 'V100189', 'HKA8875', 'Honda', 'City', '', '', '2015', 'Y', '2023-09-21 04:58:02', 'admin', 'admin', '2023-09-21 10:28:01', '2023-09-21 10:28:01'),
(36, 'C100027', 'V100191', 'KBK3892', 'Mercedes', 'C300', '', '', '2015', 'Y', '2023-09-21 04:58:02', 'admin', 'admin', '2023-09-21 10:38:39', '2023-09-21 10:38:39'),
(37, 'C100021', 'V100192', 'ARI6349', 'Mazda ', 'CX-5', '', '', '2015', 'Y', '2023-09-21 04:58:02', 'admin', 'admin', '2023-09-21 10:43:28', '2023-09-21 10:43:28'),
(38, 'C100022', 'V100193', 'PXR3970', 'test', 'test', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 13:06:30', '2023-09-21 13:06:30'),
(39, 'C100022', 'V100194', 'BRK3941', 'myvi', 'se', '', '', '2013', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-21 15:43:49', '2023-09-21 15:43:49'),
(40, 'C100022', 'V100195', 'JLL4275', 'myvi', 'test', '', '', '2014', 'Y', '2023-09-21 04:58:02', 'aqilah', 'aqilah', '2023-09-22 04:27:58', '2023-09-22 04:27:58'),
(41, 'C100022', 'V100196', 'NGI7896', 'MYVI', 'SE', '', '', '2013', 'Y', '2023-09-25 04:02:32', 'aqilah', 'aqilah', '2023-09-25 06:00:44', '2023-09-25 06:00:44'),
(42, 'C100024', 'V100197', 'AEK9238', 'Honda', 'Civic', '', '', '2015', 'Y', '2023-09-25 06:39:16', 'admin', 'admin', '2023-09-25 08:00:01', '2023-09-25 08:00:01'),
(43, 'C100021', 'V100198', 'KTK1455', 'Proton', 'Saga', '', '', '2014', 'Y', '2023-09-25 06:39:16', 'admin', 'admin', '2023-09-25 08:01:28', '2023-09-25 08:01:28'),
(44, 'C100022', 'V100199', 'HPD7202', 'myvi', 'se', '', '', '2014', 'Y', '2023-09-26 09:04:16', 'aqilah', 'aqilah', '2023-09-26 11:44:04', '2023-09-26 11:44:04'),
(45, 'C100022', 'V100200', 'WCB1303', 'myvi', 'se', '', '', '2013', 'Y', '2023-09-26 09:04:16', 'aqilah', 'aqilah', '2023-09-26 11:49:28', '2023-09-26 11:49:28'),
(46, 'C100022', 'V100201', 'TXH8985', 'myvi', 'se', '', '', '2014', 'Y', '2023-10-02 02:23:33', 'aqilah', 'aqilah', '2023-10-02 05:33:11', '2023-10-02 05:33:11');

-- --------------------------------------------------------

--
-- Table structure for table `psvenmas`
--

CREATE TABLE `psvenmas` (
  `id` int(11) NOT NULL,
  `psvenuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenssm` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvensmd` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psvennme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenadr` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenphn` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenph2` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psveneml` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenurl` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvendft` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Y',
  `psvensts` varchar(3) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psvenstd` datetime DEFAULT NULL,
  `psvenbnk` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psvenacc` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `psvenjdt` datetime DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psvenmas`
--

INSERT INTO `psvenmas` (`id`, `psvenuid`, `psvenssm`, `psvensmd`, `psvennme`, `psvenadr`, `psvenphn`, `psvenph2`, `psveneml`, `psvenurl`, `psvendft`, `psvensts`, `psvenstd`, `psvenbnk`, `psvenacc`, `psvenjdt`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(1, 'VN100012', '', '', 'ABC Towing Sdn Bhd', 'P-02-15, Icon City, Jalan SS 8/39, Sungai Way, 47300 Petaling Jaya, Selangor', '0123456789', '', 'test@gmail.com', '', 'N', 'A', '2023-11-14 09:55:39', '', '', '2023-09-03 16:00:00', NULL, 'admin', '2023-09-04 09:48:07', '2023-11-15 02:16:18');

-- --------------------------------------------------------

--
-- Table structure for table `psvensvc`
--

CREATE TABLE `psvensvc` (
  `id` int(11) NOT NULL,
  `psvenuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssvctyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pssvcslc` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pssvcsla` int(11) DEFAULT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `psvensvc`
--

INSERT INTO `psvensvc` (`id`, `psvenuid`, `pssvctyp`, `pssvcslc`, `pssvcsla`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(2, 'VN100008', 'TOW', 'Y', 45, NULL, NULL, '2023-08-30 10:16:34', '2023-08-30 10:16:34'),
(9, 'VN100009', 'TOW', 'Y', 1, NULL, NULL, '2023-09-04 01:21:07', '2023-09-04 01:21:07'),
(35, 'VN100015', 'TOW', 'Y', 120, NULL, 'admin', '2023-09-07 09:50:15', '2023-09-25 04:23:16'),
(41, 'VN100016', 'TOW', 'Y', 0, NULL, NULL, '2023-09-12 14:13:19', '2023-09-12 14:13:19'),
(45, 'VN100017', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-13 05:22:41', '2023-09-13 05:22:41'),
(49, 'VN100017', 'TOW', 'Y', 0, NULL, NULL, '2023-09-13 05:22:41', '2023-09-13 05:22:41'),
(63, 'VN100018', 'TOW', 'N', 0, NULL, 'cwq', '2023-09-13 07:19:37', '2023-09-15 03:38:26'),
(69, 'VN100019', 'JSTR', 'Y', 60, NULL, NULL, '2023-09-13 11:35:27', '2023-09-13 11:35:27'),
(73, 'VN100019', 'TOW', 'Y', 100, NULL, 'quintonpyx', '2023-09-13 11:35:27', '2023-09-25 03:47:40'),
(79, 'VN100012', 'TOW', 'N', 0, 'admin', 'admin', '2023-09-13 12:32:32', '2023-09-13 12:32:32'),
(86, 'VN100020', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-13 12:33:38', '2023-09-13 12:33:38'),
(90, 'VN100020', 'TOW', 'Y', 0, NULL, NULL, '2023-09-13 12:33:38', '2023-09-13 12:33:38'),
(101, 'VN100021', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-13 12:38:40', '2023-09-13 12:38:40'),
(105, 'VN100021', 'TOW', 'Y', 0, NULL, NULL, '2023-09-13 12:38:40', '2023-09-13 12:38:40'),
(108, 'VN100018', 'JSTR', 'Y', 0, 'cwq', 'cwq', '2023-09-14 04:43:12', '2023-09-15 03:38:27'),
(138, 'VN100024', 'JSTR', 'Y', 30, NULL, NULL, '2023-09-17 08:34:38', '2023-09-17 08:34:38'),
(143, 'VN100024', 'TOW', 'Y', 120, NULL, NULL, '2023-09-17 08:34:38', '2023-09-17 08:34:38'),
(150, 'VN100025', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-18 03:04:42', '2023-09-18 03:04:42'),
(154, 'VN100025', 'TOW', 'Y', 0, NULL, NULL, '2023-09-18 03:04:42', '2023-09-18 03:04:42'),
(161, 'VN100026', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-20 02:55:55', '2023-09-20 02:55:55'),
(165, 'VN100026', 'TOW', 'Y', 0, NULL, NULL, '2023-09-20 02:55:55', '2023-09-20 02:55:55'),
(167, 'VN100027', 'ACC', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(168, 'VN100027', 'BATT', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(169, 'VN100027', 'ENQ', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(170, 'VN100027', 'JSTR', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(171, 'VN100027', 'OTH', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(172, 'VN100027', 'TOW', 'Y', 120, NULL, NULL, '2023-09-24 12:52:32', '2023-09-24 12:52:32'),
(173, 'VN100028', 'ACC', 'N', 0, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(174, 'VN100028', 'BATT', 'Y', 60, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(175, 'VN100028', 'ENQ', 'N', 0, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(176, 'VN100028', 'JSTR', 'Y', 30, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(177, 'VN100028', 'OTH', 'Y', 120, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(178, 'VN100028', 'TOW', 'Y', 120, NULL, 'admin', '2023-09-25 03:02:58', '2023-09-26 10:04:30'),
(179, 'VN100029', 'ACC', 'Y', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(180, 'VN100029', 'BATT', 'Y', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(181, 'VN100029', 'ENQ', 'Y', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(182, 'VN100029', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(183, 'VN100029', 'OTH', 'Y', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(184, 'VN100029', 'TOW', 'N', 0, NULL, NULL, '2023-09-25 03:03:23', '2023-09-25 03:03:23'),
(185, 'VN100030', 'ACC', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(186, 'VN100030', 'BATT', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(187, 'VN100030', 'ENQ', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(188, 'VN100030', 'JSTR', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(189, 'VN100030', 'OTH', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(190, 'VN100030', 'TOW', 'Y', 0, NULL, NULL, '2023-09-25 03:24:18', '2023-09-25 03:24:18'),
(191, 'VN100019', 'ACC', 'Y', 0, 'quintonpyx', 'quintonpyx', '2023-09-25 03:47:13', '2023-09-25 03:47:13'),
(192, 'VN100019', 'BATT', 'N', 0, 'quintonpyx', 'quintonpyx', '2023-09-25 03:47:13', '2023-09-25 03:47:40'),
(193, 'VN100019', 'ENQ', 'Y', 0, 'quintonpyx', 'quintonpyx', '2023-09-25 03:47:13', '2023-09-25 03:47:13'),
(194, 'VN100019', 'OTH', 'Y', 0, 'quintonpyx', 'quintonpyx', '2023-09-25 03:47:13', '2023-09-25 03:47:13'),
(195, 'VN100031', 'ACC', 'Y', 0, NULL, NULL, '2023-09-25 03:48:11', '2023-09-25 03:48:11'),
(196, 'VN100031', 'ENQ', 'Y', 15, NULL, 'quintonpyx', '2023-09-25 03:48:11', '2023-09-25 04:01:12'),
(197, 'VN100031', 'TOW', 'Y', 0, NULL, 'quintonpyx', '2023-09-25 03:48:11', '2023-09-25 04:01:12'),
(198, 'VN100031', 'OTH', 'N', 0, NULL, NULL, '2023-09-25 03:48:11', '2023-09-25 03:48:11'),
(199, 'VN100031', 'JSTR', 'N', 0, NULL, NULL, '2023-09-25 03:48:11', '2023-09-25 03:48:11'),
(200, 'VN100031', 'BATT', 'N', 0, NULL, 'quintonpyx', '2023-09-25 03:48:11', '2023-09-25 04:01:12'),
(201, 'VN100015', 'ACC', 'Y', 120, 'admin', 'admin', '2023-09-25 04:23:16', '2023-09-25 04:23:16'),
(202, 'VN100015', 'BATT', 'Y', 60, 'admin', 'admin', '2023-09-25 04:23:16', '2023-09-25 04:23:16'),
(203, 'VN100015', 'ENQ', 'Y', 30, 'admin', 'admin', '2023-09-25 04:23:16', '2023-09-25 04:23:16'),
(204, 'VN100015', 'JSTR', 'Y', 30, 'admin', 'admin', '2023-09-25 04:23:16', '2023-09-25 04:23:16'),
(205, 'VN100015', 'OTH', 'Y', 120, 'admin', 'admin', '2023-09-25 04:23:16', '2023-09-25 04:23:16');

-- --------------------------------------------------------

--
-- Table structure for table `pswrsact`
--

CREATE TABLE `pswrsact` (
  `id` int(11) NOT NULL,
  `pswrsuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsacc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsadt` datetime DEFAULT NULL,
  `pswrsact` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `pswrseml` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrsact`
--

INSERT INTO `pswrsact` (`id`, `pswrsuid`, `pswrsacc`, `pswrsadt`, `pswrsact`, `pswrseml`, `createdAt`, `updatedAt`) VALUES
(1, 'WS000106', 'f10d3b7e-e0fe-4db0-ae4b-44ee5d04bf46', NULL, 'N', 'N', '2023-09-12 08:02:01', '2023-09-12 08:02:01');

-- --------------------------------------------------------

--
-- Table structure for table `pswrsacv`
--

CREATE TABLE `pswrsacv` (
  `id` int(11) NOT NULL,
  `pswrsuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsacc` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsadt` datetime DEFAULT NULL,
  `pswrsacv` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `pswrseml` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'N',
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrsacv`
--

INSERT INTO `pswrsacv` (`id`, `pswrsuid`, `pswrsacc`, `pswrsadt`, `pswrsacv`, `pswrseml`, `createdAt`, `updatedAt`) VALUES
(1, 'WS000107', 'e800055d-cd84-46bb-988d-09466d63ae44', NULL, 'N', 'N', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(2, 'WS000108', '9528a9c4-0b64-47a6-aa40-7666d9f910ad', NULL, 'N', 'N', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(3, 'WS000109', 'b4cc6fd5-76eb-4445-b2c6-f76cf3bd5dad', NULL, 'N', 'N', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(4, 'WS000110', '4917d892-05c9-4821-b0e4-ee66b8514d9c', NULL, 'N', 'N', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(5, 'WS000111', 'f05690e2-f810-44b7-8f13-1d57c2775cdb', NULL, 'N', 'N', '2023-09-12 09:49:26', '2023-09-12 09:50:26'),
(6, 'WS000112', '98fac582-0b8f-4c1f-8bee-12f3e7e4ff82', NULL, 'N', 'N', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(7, 'WS000113', '54de22b4-0d11-46ec-bd67-7576f6efe2b3', NULL, 'N', 'N', '2023-09-12 09:53:32', '2023-09-12 09:53:33'),
(8, 'WS000114', '9074e199-779c-4aa5-a240-a3b2406907e3', NULL, 'N', 'N', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(9, 'WS000115', 'b2f69af7-3d35-4a08-a0d4-9c4003b5382d', NULL, 'N', 'N', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(10, 'WS000116', '414da683-4f2e-466b-91fe-ed9129fb3881', NULL, 'N', 'N', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(11, 'WS000117', 'f411b63c-3c04-4728-9a75-cc2b4940c1ca', NULL, 'N', 'N', '2023-09-12 10:16:02', '2023-09-12 10:16:03'),
(12, 'WS000118', '37f3e99c-97fc-4369-8def-69ebae731f9b', NULL, 'N', 'N', '2023-09-12 10:19:39', '2023-09-12 10:20:39'),
(13, 'WS000119', '76a67c42-0ba3-4b6c-961e-d4ca4add2c96', NULL, 'N', 'N', '2023-09-12 10:21:35', '2023-09-12 10:22:35'),
(14, 'WS000120', '55673f98-ddff-45ed-99db-a6e36914c73a', NULL, 'N', 'N', '2023-09-12 10:23:33', '2023-09-12 10:24:33'),
(15, 'WS000121', 'db9694ac-e2f8-4488-99cf-5cc2858ca53b', NULL, 'N', 'N', '2023-09-12 10:25:29', '2023-09-12 10:26:29'),
(16, 'WS000122', '08abfa8f-f7f4-4677-9090-4e19a22015da', NULL, 'N', 'N', '2023-09-12 10:32:50', '2023-09-12 10:33:51'),
(17, 'WS000123', '64f5f832-0d78-42d2-b57b-a8669802681d', NULL, 'N', 'Y', '2023-09-12 10:35:08', '2023-09-12 10:35:09'),
(18, 'WS000124', 'dfe2b7e8-7253-403a-8959-6f01be58749c', NULL, 'N', 'Y', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(19, 'WS000125', 'f5c01df7-8123-4cea-813c-5972a186395a', '2023-09-18 08:03:42', 'Y', 'Y', '2023-09-12 10:39:29', '2023-09-18 08:03:42'),
(20, 'WS000126', '660301ad-67f0-47de-a74e-5b686da68afb', '2023-09-13 07:03:15', 'N', 'Y', '2023-09-12 10:40:29', '2023-09-13 07:03:15'),
(21, 'WS000134', '66b657b9-f377-486b-af37-c1f968aa973f', NULL, 'N', 'Y', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(22, 'WS000136', '754aead4-d7ab-4d5b-a20c-e4b317b73f61', NULL, 'N', 'N', '2023-09-24 14:38:57', '2023-09-24 14:39:58'),
(23, 'WS000137', 'f28d5dd8-241c-4594-88ca-2be632e431b4', NULL, 'N', 'N', '2023-09-24 14:42:01', '2023-09-24 14:43:02'),
(24, 'WS000138', '2508a5d8-0d34-42ef-be34-3f94729b5565', NULL, 'N', 'Y', '2023-09-25 02:24:01', '2023-09-25 02:24:02'),
(25, 'WS000139', 'ea0724e9-efb2-4fe8-8790-e5e2f3258596', NULL, 'N', 'Y', '2023-09-25 02:25:09', '2023-09-25 02:25:10'),
(26, 'WS000140', 'cfe44553-20f5-4566-a331-099ce1d17096', '2023-09-26 09:04:18', 'Y', 'Y', '2023-09-25 02:27:08', '2023-09-26 09:04:18'),
(27, 'WS000147', '06cd54ea-3e21-4121-bd03-013b281a867a', NULL, 'N', 'Y', '2023-09-26 03:48:55', '2023-09-26 03:48:56'),
(28, 'WS000148', '1ead3d50-2faa-4883-944e-e121ea675271', NULL, 'N', 'Y', '2023-09-26 04:02:18', '2023-09-26 04:02:19'),
(29, 'WS000149', '1a1a20a1-94c5-4022-b656-4e3b77cab424', NULL, 'N', 'Y', '2023-09-26 04:13:02', '2023-09-26 04:13:02'),
(30, 'WS000150', '67cfe83b-3ff0-44fa-88e4-a78e197eb36d', NULL, 'N', 'Y', '2023-09-26 04:23:29', '2023-09-26 04:23:30'),
(31, 'WS000151', '14d2d8c6-2f4e-48f7-a1db-370e2dbb5556', NULL, 'N', 'Y', '2023-09-26 06:19:50', '2023-09-26 06:19:51'),
(32, 'WS000152', 'b6e974dd-f57f-4199-bbd2-c6cf541a5dbe', '2023-09-26 09:21:28', 'Y', 'Y', '2023-09-26 07:18:31', '2023-09-26 09:21:28'),
(33, 'WS000153', 'b2417c4b-3707-4404-bbab-ec935fa4813d', NULL, 'N', 'Y', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(34, 'WS000154', '8f1eb2e3-3214-4fbb-a174-131655a9377a', NULL, 'N', 'Y', '2023-09-26 09:13:01', '2023-09-26 09:13:02'),
(35, 'WS000156', '2ac57b35-e33b-4a4d-98d1-53ddb672f9e1', NULL, 'N', 'Y', '2023-09-26 09:59:28', '2023-09-26 09:59:29'),
(36, 'WS000163', '59131033-71b9-4bec-a14a-10ce0986975c', NULL, 'N', 'Y', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(37, 'WS000164', '61dc90ca-d215-47b2-b64f-cd8a929414be', NULL, 'N', 'Y', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(38, 'WS000950', '959f31bc-d240-4d48-b78d-40be4d83552a', NULL, 'N', 'Y', '2023-11-14 07:28:07', '2023-11-14 07:28:08');

-- --------------------------------------------------------

--
-- Table structure for table `pswrsfrc`
--

CREATE TABLE `pswrsfrc` (
  `id` int(11) NOT NULL,
  `pswrsuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psfrccde` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psfrcjdt` datetime DEFAULT NULL,
  `psfrcsts` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `psfrcstd` datetime DEFAULT '2023-11-08 03:17:41',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrsfrc`
--

INSERT INTO `pswrsfrc` (`id`, `pswrsuid`, `psfrccde`, `psfrcjdt`, `psfrcsts`, `psfrcstd`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(77, 'WS000933', 'Toyota', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:10', '2023-11-08 10:41:10'),
(78, 'WS000933', 'Honda', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(79, 'WS000935', 'Proton', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(80, 'WS000936', 'Toyota', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(81, 'WS000937', 'BMW', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(82, 'WS000940', 'Perodua', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(83, 'WS000941', 'Chery', NULL, 'Y', '2023-11-08 10:36:08', NULL, NULL, '2023-11-08 10:41:49', '2023-11-08 10:41:49'),
(84, 'WS000951', 'Honda', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(85, 'WS000955', 'Proton', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(86, 'WS000956', 'Toyota', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(87, 'WS000957', 'BMW', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(88, 'WS000960', 'Perodua', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(89, 'WS000961', 'Chery', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:19:42', '2023-11-14 10:19:42'),
(90, 'WS000962', 'Honda', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(91, 'WS000963', 'Proton', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(92, 'WS000964', 'Toyota', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(93, 'WS000965', 'BMW', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(94, 'WS000968', 'Perodua', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(95, 'WS000969', 'Chery', NULL, 'Y', '2023-11-14 10:19:36', NULL, NULL, '2023-11-14 10:22:01', '2023-11-14 10:22:01'),
(96, 'WS000970', 'Honda', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(97, 'WS000971', 'Proton', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(98, 'WS000972', 'Toyota', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(99, 'WS000973', 'BMW', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(100, 'WS000976', 'Perodua', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(101, 'WS000977', 'Chery', NULL, 'Y', '2023-11-14 10:32:10', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42');

-- --------------------------------------------------------

--
-- Table structure for table `pswrsmas`
--

CREATE TABLE `pswrsmas` (
  `id` int(11) NOT NULL,
  `pswrsuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsnme` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsjdt` datetime DEFAULT NULL,
  `psvenuid` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrstyp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrssts` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'P',
  `pswrsstd` datetime DEFAULT '2023-11-08 03:22:18',
  `pswrspnm` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrspbk` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `pswrspba` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrspph` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrspem` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsadr` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsadp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswrsact` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'CITY',
  `pswrsast` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'STATE',
  `pswrsssm` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrssmd` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsrat` decimal(2,1) DEFAULT '0.0',
  `pswrssfp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsspp` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsrmk` text COLLATE utf8mb4_unicode_ci,
  `pswrslng` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrslat` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsyer` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pswrsldt` datetime DEFAULT NULL,
  `pswrsltp` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'L',
  `pswrssrc` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT 'M',
  `pswrspfw` varchar(1) COLLATE utf8mb4_unicode_ci DEFAULT 'Y',
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrsmas`
--

INSERT INTO `pswrsmas` (`id`, `pswrsuid`, `pswrsnme`, `pswrsjdt`, `psvenuid`, `pswrstyp`, `pswrssts`, `pswrsstd`, `pswrspnm`, `pswrspbk`, `pswrspba`, `pswrspph`, `pswrspem`, `pswrsadr`, `pswrsadp`, `pswrsact`, `pswrsast`, `pswrsssm`, `pswrssmd`, `pswrsrat`, `pswrssfp`, `pswrsspp`, `pswrsrmk`, `pswrslng`, `pswrslat`, `pswrsyer`, `pswrsldt`, `pswrsltp`, `pswrssrc`, `pswrspfw`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(104, 'WS000970', 'KD Auto Repair Sdn. Bhd.', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '05-5060600', 'soowailie.csc@gmail.com', 'Lot 35315 & 35316, Jalan Kuala Kangsar, 30010 Ipoh, Perak', '30010', 'Ipoh', 'PRK', NULL, NULL, '0.0', NULL, NULL, NULL, '101.0817428', '4.624768350773532,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(105, 'WS000971', 'Pyramid Car Express Sdn Bhd', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-56389248', 'soowailie.csc@gmail.com', 'Lot 792, Pesiaran Subang Indah, Taman Perindustrian Subang, 47610 Subang Jaya, Selangor', '47610', 'Subang Jaya', 'SGR', NULL, NULL, '0.0', NULL, NULL, NULL, '101.5948019', '3.0431868728365847,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(106, 'WS000972', 'BU9 Motors Sdn Bhd', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-62532936', 'soowailie.csc@gmail.com', 'Lot 2847, Segambut, 51200 Kuala Lumpur', '51200', 'Segambut', 'KUL', NULL, NULL, '0.0', NULL, NULL, NULL, '101.7156574', '3.146069299500339,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(107, 'WS000973', 'One Utama Repair Sdn Bhd', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-40237686', 'soowailie.csc@gmail.com', 'PT 6312, Jalan 2/27A, Wangsa Maju, Mukim Off Setapak, 53300 Kuala Lumpur', '53300', 'Wangsa Maju', 'KUL', NULL, NULL, '0.0', NULL, NULL, NULL, '101.7260343', '3.2011432749915536,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(108, 'WS000974', 'Manjung Auto Services Sdn Bhd (BP Centre)', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-79819482', 'soowailie.csc@gmail.com', '10, Jalan BP 4/2, Bandar Bukit Puchong, 47120 Puchong, Selangor', '47120', 'Puchong', 'SGR', NULL, NULL, '0.0', NULL, NULL, NULL, '101.656262', '3.057938117300996,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(109, 'WS000975', 'BU9 Motors Sdn. Bhd.', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-62532936', 'soowailie.csc@gmail.com', 'Lot 2847, Segambut, 51200 Kuala Lumpur', '51200', 'Segambut', 'KUL', NULL, NULL, '0.0', NULL, NULL, NULL, '101.7156574', '3.146069299500339,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(110, 'WS000976', 'Perodua Service (KD) Sdn Bhd', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-61437594', 'soowailie.csc@gmail.com', '14, Jalan TSB 10, Taman Industri Sungai Buloh, 47810 Petaling Jaya, Selangor', '47810', 'Petaling Jaya', 'SGR', NULL, NULL, '0.0', NULL, NULL, NULL, '101.5702242', '3.16694103017197,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42'),
(111, 'WS000977', 'Chery Auto Service Sdn Bhd', NULL, 'VN100012', NULL, 'P', '2023-11-14 10:32:10', NULL, '', NULL, '03-7972 2777', 'soowailie.csc@gmail.com', '68, Jalan 1/148A, Taman Sungai Besi, 57100 Kuala Lumpur', '57100', 'Sungai Besi', 'KUL', NULL, NULL, '0.0', NULL, NULL, NULL, '101.6963125', '3.0987175531853786,', NULL, NULL, 'L', 'M', 'Y', NULL, NULL, '2023-11-14 10:33:42', '2023-11-14 10:33:42');

-- --------------------------------------------------------

--
-- Table structure for table `pswrssvc`
--

CREATE TABLE `pswrssvc` (
  `id` int(11) NOT NULL,
  `pswscuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswscind` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswscdsc` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrssvc`
--

INSERT INTO `pswrssvc` (`id`, `pswscuid`, `pswscind`, `pswscdsc`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(5, 'WS000013', 'SKL', 'National Car', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(6, 'WS000013', 'SVC', 'Towing', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(7, 'WS000018', 'SKL', 'National Car', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(8, 'WS000018', 'SVC', 'Towing', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(12, 'WS000043', 'SVC', '0', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(13, 'WS000043', 'SKL', '0', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(17, 'WS000044', 'SVC', '0', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(18, 'WS000044', 'SVC', '1', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(19, 'WS000044', 'SKL', '0', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(20, 'WS000048', 'SKL', 'National Car', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(21, 'WS000048', 'SVC', 'Towing', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(51, 'WS000085', 'SVC', '0', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(52, 'WS000085', 'SKL', '0', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(53, 'WS000091', 'SVC', '0', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(54, 'WS000091', 'SKL', '0', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(83, 'WS000095', 'SVC', 'FLAT', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(84, 'WS000095', 'SVC', 'BAT', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(85, 'WS000095', 'SVC', 'BRAKE', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(86, 'WS000095', 'CMK', 'HONDA', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(87, 'WS000095', 'CMK', 'QUINTON3', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(88, 'WS000095', 'CMK', 'AUDI', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(89, 'WS000095', 'SKL', 'KRNCAR', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(90, 'WS000106', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(91, 'WS000106', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(92, 'WS000107', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(93, 'WS000107', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(94, 'WS000108', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(95, 'WS000108', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(96, 'WS000109', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(97, 'WS000109', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(98, 'WS000110', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:45:07', '2023-09-12 09:45:07'),
(99, 'WS000110', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:45:07', '2023-09-12 09:45:07'),
(100, 'WS000111', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(101, 'WS000111', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(102, 'WS000112', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(103, 'WS000112', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(104, 'WS000113', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(105, 'WS000113', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(106, 'WS000114', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(107, 'WS000114', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(108, 'WS000115', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(109, 'WS000115', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(110, 'WS000116', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(111, 'WS000116', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(112, 'WS000117', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(113, 'WS000117', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(114, 'WS000118', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(115, 'WS000118', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(116, 'WS000119', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(117, 'WS000119', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(118, 'WS000120', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(119, 'WS000120', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(120, 'WS000121', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(121, 'WS000121', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(122, 'WS000122', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(123, 'WS000122', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(124, 'WS000123', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(125, 'WS000123', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(126, 'WS000124', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(127, 'WS000124', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(128, 'WS000125', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(129, 'WS000125', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(130, 'WS000126', 'SKL', 'National Car', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(131, 'WS000126', 'SVC', 'Towing', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(132, 'WS000135', 'CMK', 'ALFAROMEO', 'quintonpyx', 'quintonpyx', '2023-09-21 10:01:17', '2023-09-21 10:01:17'),
(133, 'WS000034', 'CMK', 'AUDI', 'quintonpyx', 'quintonpyx', '2023-09-26 03:43:57', '2023-09-26 03:43:57'),
(134, 'WS000034', 'CMK', 'HONDA', 'quintonpyx', 'quintonpyx', '2023-09-26 03:43:57', '2023-09-26 03:43:57'),
(135, 'WS00003400', 'CMK', 'FERRARI', 'quintonpyx', 'quintonpyx', '2023-09-26 03:47:20', '2023-09-26 03:47:20'),
(136, 'WS00003400', 'CMK', 'PROTON', 'quintonpyx', 'quintonpyx', '2023-09-26 03:47:20', '2023-09-26 03:47:20'),
(137, 'WS000147', 'SVC', 'BLOW', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(138, 'WS000147', 'CMK', 'AUDI', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(172, 'WS000150', 'SVC', 'AURP', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(173, 'WS000150', 'SVC', 'BLOW', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(174, 'WS000150', 'SVC', 'BRAKE', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(175, 'WS000150', 'SVC', 'DIAGN', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(176, 'WS000150', 'SVC', 'ENGINE', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(177, 'WS000150', 'CMK', 'ALFAROMEO', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(178, 'WS000150', 'CMK', 'AUDI', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(179, 'WS000150', 'CMK', 'FERRARI', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(180, 'WS000150', 'CMK', 'FORD', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(181, 'WS000150', 'CMK', 'HONDA', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(182, 'WS000150', 'CMK', 'HYUNDAI', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(183, 'WS000150', 'CMK', 'KIA', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(184, 'WS000150', 'CMK', 'LEXUS', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(185, 'WS000150', 'SKL', 'SKL', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(202, 'WS000152', 'SVC', 'AURP', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(203, 'WS000152', 'SVC', 'BLOW', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(204, 'WS000152', 'SVC', 'BRAKE', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(205, 'WS000152', 'SVC', 'ENGINE', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(206, 'WS000152', 'SVC', 'DIAGN', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(207, 'WS000152', 'SVC', 'OIL', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(208, 'WS000152', 'SVC', 'PARTS', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(209, 'WS000152', 'SVC', 'TYRE', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(210, 'WS000152', 'SVC', 'WIPER', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(211, 'WS000152', 'CMK', 'HONDA', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(212, 'WS000152', 'CMK', 'HYUNDAI', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(213, 'WS000152', 'CMK', 'KIA', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(214, 'WS000152', 'CMK', 'MITSU', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(215, 'WS000152', 'CMK', 'Nissan', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(216, 'WS000152', 'CMK', 'PERODUA', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(217, 'WS000152', 'CMK', 'PROTON', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(218, 'WS000152', 'CMK', 'TOYOTA', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(219, 'WS000152', 'SKL', 'SKL', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(220, 'WS000154', 'SVC', 'OIL', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(221, 'WS000154', 'SVC', 'PARTS', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(222, 'WS000154', 'SVC', 'TYRE', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(223, 'WS000154', 'SVC', 'ENGINE', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(224, 'WS000154', 'CMK', 'HONDA', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(225, 'WS000154', 'CMK', 'TOYOTA', 'admin', 'admin', '2023-09-26 09:53:06', '2023-09-26 09:53:06'),
(226, 'WS000950', 'SVC', 'ENGINE', 'quintonpyx', 'quintonpyx', '2023-11-14 07:29:00', '2023-11-14 07:29:00'),
(227, 'WS000950', 'CMK', 'Honda', 'quintonpyx', 'quintonpyx', '2023-11-14 07:29:00', '2023-11-14 07:29:00');

-- --------------------------------------------------------

--
-- Table structure for table `pswrswkh`
--

CREATE TABLE `pswrswkh` (
  `id` int(11) NOT NULL,
  `pswscuid` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswkhtyp` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswkhstt` varchar(4) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswkhent` varchar(4) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pswkhoff` varchar(1) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crtuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mntuser` varchar(25) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime NOT NULL,
  `updatedAt` datetime NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `pswrswkh`
--

INSERT INTO `pswrswkh` (`id`, `pswscuid`, `pswkhtyp`, `pswkhstt`, `pswkhent`, `pswkhoff`, `crtuser`, `mntuser`, `createdAt`, `updatedAt`) VALUES
(5, 'WS000013', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(6, 'WS000013', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(7, 'WS000013', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(8, 'WS000013', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(9, 'WS000013', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(10, 'WS000013', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(11, 'WS000013', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-08-15 09:59:37', '2023-08-15 09:59:37'),
(19, 'WS000018', 'MON', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(20, 'WS000018', 'TUE', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(21, 'WS000018', 'WED', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(22, 'WS000018', 'THU', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(23, 'WS000018', 'FRI', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(24, 'WS000018', 'SAT', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(25, 'WS000018', 'SUN', '0100', '0200', '', 'admin', 'admin', '2023-08-21 08:41:08', '2023-08-21 08:41:08'),
(40, 'WS000033', 'MON', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(41, 'WS000033', 'TUE', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(42, 'WS000033', 'WED', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(43, 'WS000033', 'THU', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(44, 'WS000033', 'FRI', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(45, 'WS000033', 'SAT', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(46, 'WS000033', 'SUN', '10am', '10pm', 'Y', 'admin', 'admin', '2023-08-23 06:35:43', '2023-08-23 06:35:43'),
(124, 'WS000043', 'MON', '1200', '1200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(125, 'WS000043', 'TUE', '1200', '1200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(126, 'WS000043', 'WED', '1200', '1200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(127, 'WS000043', 'THU', '1200', '1200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(128, 'WS000043', 'FRI', '1200', '1200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(129, 'WS000043', 'SAT', '1000', '2200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(130, 'WS000043', 'SUN', '1000', '2200', 'Y', 'cwq', 'cwq', '2023-08-29 14:20:08', '2023-08-29 14:20:08'),
(145, 'WS000044', 'MON', '1300', '1300', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(146, 'WS000044', 'TUE', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(147, 'WS000044', 'WED', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(148, 'WS000044', 'THU', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(149, 'WS000044', 'FRI', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(150, 'WS000044', 'SAT', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(151, 'WS000044', 'SUN', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:04:08', '2023-08-30 02:04:08'),
(152, 'WS000048', 'MON', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(153, 'WS000048', 'TUE', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(154, 'WS000048', 'WED', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(155, 'WS000048', 'THU', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(156, 'WS000048', 'FRI', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(157, 'WS000048', 'SAT', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(158, 'WS000048', 'SUN', '0100', '0200', 'Y', 'admin', 'admin', '2023-08-30 02:04:55', '2023-08-30 02:04:55'),
(159, 'WS000047', 'MON', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(160, 'WS000047', 'TUE', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(161, 'WS000047', 'WED', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(162, 'WS000047', 'THU', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(163, 'WS000047', 'FRI', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(164, 'WS000047', 'SAT', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(165, 'WS000047', 'SUN', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:06:43', '2023-08-30 02:06:43'),
(166, 'WS000049', 'MON', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(167, 'WS000049', 'TUE', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(168, 'WS000049', 'WED', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(169, 'WS000049', 'THU', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(170, 'WS000049', 'FRI', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(171, 'WS000049', 'SAT', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(172, 'WS000049', 'SUN', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:12:05', '2023-08-30 02:12:05'),
(173, 'WS000050', 'MON', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(174, 'WS000050', 'TUE', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(175, 'WS000050', 'WED', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(176, 'WS000050', 'THU', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(177, 'WS000050', 'FRI', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(178, 'WS000050', 'SAT', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(179, 'WS000050', 'SUN', '1000', '2200', 'Y', 'admin', 'admin', '2023-08-30 02:13:49', '2023-08-30 02:13:49'),
(269, 'WS000067', 'MON', '0007', '1000', 'N', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(270, 'WS000067', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(271, 'WS000067', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(272, 'WS000067', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(273, 'WS000067', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(274, 'WS000067', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(275, 'WS000067', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 03:49:03', '2023-09-06 03:49:03'),
(332, 'WS000073', 'MON', '0007', '1600', 'N', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(333, 'WS000073', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(334, 'WS000073', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(335, 'WS000073', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(336, 'WS000073', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(337, 'WS000073', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(338, 'WS000073', 'SUN', '0707', '1207', 'N', 'cwq', 'cwq', '2023-09-06 04:29:04', '2023-09-06 04:29:04'),
(339, 'WS000074', 'MON', '0001', '0700', 'N', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(340, 'WS000074', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(341, 'WS000074', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(342, 'WS000074', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(343, 'WS000074', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(344, 'WS000074', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(345, 'WS000074', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:33:51', '2023-09-06 04:33:51'),
(346, 'WS000080', 'MON', '0700', '2300', 'N', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(347, 'WS000080', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(348, 'WS000080', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(349, 'WS000080', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(350, 'WS000080', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(351, 'WS000080', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(352, 'WS000080', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:01', '2023-09-06 04:39:01'),
(353, 'WS000081', 'MON', '0700', '2300', 'N', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(354, 'WS000081', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(355, 'WS000081', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(356, 'WS000081', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(357, 'WS000081', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(358, 'WS000081', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(359, 'WS000081', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(367, 'WS000083', 'MON', '0700', '2300', 'N', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(368, 'WS000083', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(369, 'WS000083', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(370, 'WS000083', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(371, 'WS000083', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(372, 'WS000083', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(373, 'WS000083', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 04:39:02', '2023-09-06 04:39:02'),
(374, 'WS000084', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(375, 'WS000084', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(376, 'WS000084', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(377, 'WS000084', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(378, 'WS000084', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(379, 'WS000084', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(380, 'WS000084', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-06 05:36:28', '2023-09-06 05:36:28'),
(423, 'WS000085', 'MON', '0900', '1700', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(424, 'WS000085', 'TUE', '0900', '1700', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(425, 'WS000085', 'WED', '0900', '1700', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(426, 'WS000085', 'THU', '0900', '1700', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(427, 'WS000085', 'FRI', '1000', '1700', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(428, 'WS000085', 'SAT', '1000', '1300', 'N', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(429, 'WS000085', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-06 07:56:13', '2023-09-06 07:56:13'),
(430, 'WS000091', 'MON', '0930', '1600', 'N', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(431, 'WS000091', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(432, 'WS000091', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(433, 'WS000091', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(434, 'WS000091', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(435, 'WS000091', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(436, 'WS000091', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-06 08:08:33', '2023-09-06 08:08:33'),
(437, 'WS000041', 'MON', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(438, 'WS000041', 'TUE', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(439, 'WS000041', 'WED', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(440, 'WS000041', 'THU', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(441, 'WS000041', 'FRI', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(442, 'WS000041', 'SAT', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(443, 'WS000041', 'SUN', '1000', '2200', 'N', 'admin', 'admin', '2023-09-06 12:25:14', '2023-09-06 12:25:14'),
(486, 'WS000061', 'MON', '0117', '1413', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(487, 'WS000061', 'TUE', '1000', '2200', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(488, 'WS000061', 'WED', '1000', '2200', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(489, 'WS000061', 'THU', '1000', '2200', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(490, 'WS000061', 'FRI', '1000', '2200', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(491, 'WS000061', 'SAT', '1000', '2200', 'N', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(492, 'WS000061', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-06 12:54:19', '2023-09-06 12:54:19'),
(535, 'WS000094', 'MON', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(536, 'WS000094', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(537, 'WS000094', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(538, 'WS000094', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(539, 'WS000094', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(540, 'WS000094', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(541, 'WS000094', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:36:57', '2023-09-07 07:36:57'),
(542, 'WS000095', 'MON', '1000', '1700', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(543, 'WS000095', 'TUE', '1000', '1700', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(544, 'WS000095', 'WED', '1000', '1700', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(545, 'WS000095', 'THU', '1000', '1700', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(546, 'WS000095', 'FRI', '1000', '1700', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(547, 'WS000095', 'SAT', '1000', '1300', 'N', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(548, 'WS000095', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-07 07:37:06', '2023-09-07 07:37:06'),
(570, 'WS000096', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(571, 'WS000096', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(572, 'WS000096', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(573, 'WS000096', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(574, 'WS000096', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(575, 'WS000096', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(576, 'WS000096', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-07 09:24:47', '2023-09-07 09:24:47'),
(584, 'WS000034', 'MON', '1200', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(585, 'WS000034', 'TUE', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(586, 'WS000034', 'WED', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(587, 'WS000034', 'THU', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(588, 'WS000034', 'FRI', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(589, 'WS000034', 'SAT', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(590, 'WS000034', 'SUN', '10am', '10pm', 'N', 'admin', 'admin', '2023-09-07 10:56:48', '2023-09-07 10:56:48'),
(591, 'WS000101', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(592, 'WS000101', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(593, 'WS000101', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(594, 'WS000101', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(595, 'WS000101', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(596, 'WS000101', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(597, 'WS000101', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:31:49', '2023-09-11 03:31:49'),
(598, 'WS000102', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(599, 'WS000102', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(600, 'WS000102', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(601, 'WS000102', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(602, 'WS000102', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(603, 'WS000102', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(604, 'WS000102', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:08', '2023-09-11 03:32:08'),
(605, 'WS000103', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(606, 'WS000103', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(607, 'WS000103', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(608, 'WS000103', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(609, 'WS000103', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(610, 'WS000103', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(611, 'WS000103', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-11 03:32:48', '2023-09-11 03:32:48'),
(612, 'WS000106', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(613, 'WS000106', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(614, 'WS000106', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(615, 'WS000106', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(616, 'WS000106', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(617, 'WS000106', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(618, 'WS000106', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:02:01', '2023-09-12 08:02:01'),
(619, 'WS000107', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(620, 'WS000107', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(621, 'WS000107', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(622, 'WS000107', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(623, 'WS000107', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(624, 'WS000107', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(625, 'WS000107', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 08:06:49', '2023-09-12 08:06:49'),
(626, 'WS000108', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(627, 'WS000108', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(628, 'WS000108', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(629, 'WS000108', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(630, 'WS000108', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(631, 'WS000108', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(632, 'WS000108', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:35:45', '2023-09-12 09:35:45'),
(633, 'WS000109', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(634, 'WS000109', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(635, 'WS000109', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(636, 'WS000109', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(637, 'WS000109', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(638, 'WS000109', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(639, 'WS000109', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:42:06', '2023-09-12 09:42:06'),
(640, 'WS000110', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:07', '2023-09-12 09:45:07'),
(641, 'WS000110', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(642, 'WS000110', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(643, 'WS000110', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(644, 'WS000110', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(645, 'WS000110', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(646, 'WS000110', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:45:08', '2023-09-12 09:45:08'),
(647, 'WS000111', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(648, 'WS000111', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(649, 'WS000111', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(650, 'WS000111', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(651, 'WS000111', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(652, 'WS000111', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(653, 'WS000111', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:49:26', '2023-09-12 09:49:26'),
(654, 'WS000112', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(655, 'WS000112', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(656, 'WS000112', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(657, 'WS000112', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(658, 'WS000112', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(659, 'WS000112', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(660, 'WS000112', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:51:50', '2023-09-12 09:51:50'),
(661, 'WS000113', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(662, 'WS000113', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(663, 'WS000113', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(664, 'WS000113', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(665, 'WS000113', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(666, 'WS000113', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(667, 'WS000113', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:53:32', '2023-09-12 09:53:32'),
(668, 'WS000114', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(669, 'WS000114', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(670, 'WS000114', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(671, 'WS000114', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(672, 'WS000114', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(673, 'WS000114', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(674, 'WS000114', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:10', '2023-09-12 09:55:10'),
(675, 'WS000115', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(676, 'WS000115', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(677, 'WS000115', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(678, 'WS000115', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(679, 'WS000115', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(680, 'WS000115', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(681, 'WS000115', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 09:55:32', '2023-09-12 09:55:32'),
(682, 'WS000116', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(683, 'WS000116', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(684, 'WS000116', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(685, 'WS000116', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(686, 'WS000116', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(687, 'WS000116', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(688, 'WS000116', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:15:13', '2023-09-12 10:15:13'),
(689, 'WS000117', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(690, 'WS000117', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(691, 'WS000117', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(692, 'WS000117', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(693, 'WS000117', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(694, 'WS000117', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(695, 'WS000117', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:16:02', '2023-09-12 10:16:02'),
(696, 'WS000118', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(697, 'WS000118', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(698, 'WS000118', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(699, 'WS000118', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(700, 'WS000118', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(701, 'WS000118', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(702, 'WS000118', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:19:39', '2023-09-12 10:19:39'),
(703, 'WS000119', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(704, 'WS000119', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(705, 'WS000119', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(706, 'WS000119', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(707, 'WS000119', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(708, 'WS000119', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(709, 'WS000119', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:21:35', '2023-09-12 10:21:35'),
(710, 'WS000120', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(711, 'WS000120', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(712, 'WS000120', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(713, 'WS000120', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(714, 'WS000120', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(715, 'WS000120', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(716, 'WS000120', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:23:33', '2023-09-12 10:23:33'),
(717, 'WS000121', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(718, 'WS000121', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(719, 'WS000121', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(720, 'WS000121', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(721, 'WS000121', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(722, 'WS000121', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(723, 'WS000121', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:25:29', '2023-09-12 10:25:29'),
(724, 'WS000122', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(725, 'WS000122', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(726, 'WS000122', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(727, 'WS000122', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(728, 'WS000122', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(729, 'WS000122', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(730, 'WS000122', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:32:50', '2023-09-12 10:32:50'),
(731, 'WS000123', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(732, 'WS000123', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(733, 'WS000123', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(734, 'WS000123', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(735, 'WS000123', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(736, 'WS000123', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(737, 'WS000123', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:35:08', '2023-09-12 10:35:08'),
(738, 'WS000124', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(739, 'WS000124', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(740, 'WS000124', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(741, 'WS000124', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(742, 'WS000124', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(743, 'WS000124', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(744, 'WS000124', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:36:49', '2023-09-12 10:36:49'),
(745, 'WS000125', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(746, 'WS000125', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(747, 'WS000125', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(748, 'WS000125', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(749, 'WS000125', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(750, 'WS000125', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(751, 'WS000125', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:39:29', '2023-09-12 10:39:29'),
(752, 'WS000126', 'MON', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(753, 'WS000126', 'TUE', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(754, 'WS000126', 'WED', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(755, 'WS000126', 'THU', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(756, 'WS000126', 'FRI', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(757, 'WS000126', 'SAT', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(758, 'WS000126', 'SUN', '0100', '0200', 'Y', 'cwq', 'cwq', '2023-09-12 10:40:29', '2023-09-12 10:40:29'),
(759, 'WS000133', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(760, 'WS000133', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(761, 'WS000133', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(762, 'WS000133', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(763, 'WS000133', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(764, 'WS000133', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(765, 'WS000133', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-20 10:30:32', '2023-09-20 10:30:32'),
(766, 'WS000134', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(767, 'WS000134', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(768, 'WS000134', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(769, 'WS000134', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(770, 'WS000134', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(771, 'WS000134', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(772, 'WS000134', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-21 00:09:42', '2023-09-21 00:09:42'),
(773, 'WS000135', 'MON', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(774, 'WS000135', 'TUE', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(775, 'WS000135', 'WED', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(776, 'WS000135', 'THU', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(777, 'WS000135', 'FRI', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(778, 'WS000135', 'SAT', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(779, 'WS000135', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-21 04:41:41', '2023-09-21 04:41:41'),
(780, 'WS000136', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(781, 'WS000136', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(782, 'WS000136', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(783, 'WS000136', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(784, 'WS000136', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(785, 'WS000136', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(786, 'WS000136', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:38:57', '2023-09-24 14:38:57'),
(787, 'WS000137', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(788, 'WS000137', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(789, 'WS000137', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(790, 'WS000137', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(791, 'WS000137', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(792, 'WS000137', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(793, 'WS000137', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-24 14:42:01', '2023-09-24 14:42:01'),
(794, 'WS000138', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(795, 'WS000138', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(796, 'WS000138', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(797, 'WS000138', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(798, 'WS000138', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(799, 'WS000138', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(800, 'WS000138', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:24:01', '2023-09-25 02:24:01'),
(801, 'WS000139', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(802, 'WS000139', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(803, 'WS000139', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(804, 'WS000139', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(805, 'WS000139', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(806, 'WS000139', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(807, 'WS000139', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:25:09', '2023-09-25 02:25:09'),
(808, 'WS000140', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(809, 'WS000140', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(810, 'WS000140', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(811, 'WS000140', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(812, 'WS000140', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(813, 'WS000140', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(814, 'WS000140', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-25 02:27:08', '2023-09-25 02:27:08'),
(815, 'WS000147', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(816, 'WS000147', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(817, 'WS000147', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(818, 'WS000147', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(819, 'WS000147', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(820, 'WS000147', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(821, 'WS000147', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 03:48:55', '2023-09-26 03:48:55'),
(836, 'WS000150', 'MON', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(837, 'WS000150', 'TUE', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(838, 'WS000150', 'WED', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(839, 'WS000150', 'THU', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(840, 'WS000150', 'FRI', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(841, 'WS000150', 'SAT', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(842, 'WS000150', 'SUN', '', '', 'Y', 'leeck', 'leeck', '2023-09-26 04:23:29', '2023-09-26 04:23:29'),
(850, 'WS000152', 'MON', '0900', '1730', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(851, 'WS000152', 'TUE', '0900', '1730', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(852, 'WS000152', 'WED', '0900', '1730', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(853, 'WS000152', 'THU', '0900', '1730', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(854, 'WS000152', 'FRI', '0900', '1730', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(855, 'WS000152', 'SAT', '1000', '1330', 'N', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(856, 'WS000152', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-26 07:18:31', '2023-09-26 07:18:31'),
(857, 'WS000153', 'MON', '1555', '1555', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(858, 'WS000153', 'TUE', '1555', '1555', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(859, 'WS000153', 'WED', '1555', '1555', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(860, 'WS000153', 'THU', '1555', '1555', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(861, 'WS000153', 'FRI', '1556', '1556', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(862, 'WS000153', 'SAT', '1556', '1556', 'N', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(863, 'WS000153', 'SUN', '', '', 'Y', 'admin', 'admin', '2023-09-26 07:57:12', '2023-09-26 07:57:12'),
(864, 'WS000154', 'MON', '1752', '1752', 'N', 'quintonpyx', 'admin', '2023-09-26 09:13:01', '2023-09-26 09:53:07'),
(865, 'WS000154', 'TUE', '1752', '1752', 'N', 'quintonpyx', 'admin', '2023-09-26 09:13:01', '2023-09-26 09:53:07'),
(866, 'WS000154', 'WED', '1752', '1752', 'N', 'quintonpyx', 'admin', '2023-09-26 09:13:01', '2023-09-26 09:53:07'),
(867, 'WS000154', 'THU', '1752', '1753', 'N', 'quintonpyx', 'admin', '2023-09-26 09:13:01', '2023-09-26 09:53:07'),
(868, 'WS000154', 'FRI', '1753', '1753', 'N', 'quintonpyx', 'admin', '2023-09-26 09:13:01', '2023-09-26 09:53:07'),
(869, 'WS000154', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 09:13:01', '2023-09-26 09:13:01'),
(870, 'WS000154', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-26 09:13:01', '2023-09-26 09:13:01'),
(871, 'WS000156', 'MON', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(872, 'WS000156', 'TUE', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(873, 'WS000156', 'WED', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(874, 'WS000156', 'THU', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(875, 'WS000156', 'FRI', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(876, 'WS000156', 'SAT', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(877, 'WS000156', 'SUN', '', '', 'Y', 'cwq', 'cwq', '2023-09-26 09:59:28', '2023-09-26 09:59:28'),
(878, 'WS000163', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(879, 'WS000163', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(880, 'WS000163', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(881, 'WS000163', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(882, 'WS000163', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(883, 'WS000163', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(884, 'WS000163', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:07', '2023-09-27 01:38:07'),
(885, 'WS000164', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(886, 'WS000164', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(887, 'WS000164', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(888, 'WS000164', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(889, 'WS000164', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(890, 'WS000164', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(891, 'WS000164', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:38:40', '2023-09-27 01:38:40'),
(892, 'WS000165', 'MON', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(893, 'WS000165', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(894, 'WS000165', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(895, 'WS000165', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(896, 'WS000165', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(897, 'WS000165', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(898, 'WS000165', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-09-27 01:50:02', '2023-09-27 01:50:02'),
(899, 'WS000950', 'MON', '0103', '0403', 'N', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:29:00'),
(900, 'WS000950', 'TUE', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07'),
(901, 'WS000950', 'WED', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07'),
(902, 'WS000950', 'THU', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07'),
(903, 'WS000950', 'FRI', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07'),
(904, 'WS000950', 'SAT', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07'),
(905, 'WS000950', 'SUN', '', '', 'Y', 'quintonpyx', 'quintonpyx', '2023-11-14 07:28:07', '2023-11-14 07:28:07');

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
  `logincom` mediumtext COLLATE utf8mb4_unicode_ci,
  `logoutgg` mediumtext COLLATE utf8mb4_unicode_ci,
  `logcallr` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logparty` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `logctype` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `logstats` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `logcdate` datetime DEFAULT '2023-06-08 03:39:04',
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
(1, 'VCH', '100201', '2023-06-09 14:06:37', '2023-10-02 05:33:11'),
(2, 'CIF', '100027', '2023-06-09 14:06:37', '2023-09-21 10:38:39'),
(3, 'VEN', '100031', '2023-06-09 14:06:37', '2023-09-25 03:48:11'),
(4, 'TSR', '96', '2023-06-25 12:56:56', '2023-09-01 04:23:25'),
(5, 'WS', '977', '2023-08-15 09:34:11', '2023-11-14 10:33:42');

-- --------------------------------------------------------

--
-- Table structure for table `usrlgnpf`
--

CREATE TABLE `usrlgnpf` (
  `id` int(11) NOT NULL,
  `psusrunm` varchar(25) COLLATE utf8mb4_unicode_ci NOT NULL,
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
(1, 'admin', 1, '2023-11-14 02:48:33', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwicHN1c3J1bm0iOiJhZG1pbiIsImlhdCI6MTY5OTkzMDExMzc0MH0.YeibedROS2QAPLLJiO2m2D_nwAsWpWJ_BVn_KbXWcJY', '2023-06-08 05:44:19', '2023-11-14 02:48:33'),
(2, 'leeck', 1, '2023-11-15 02:29:52', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTMsInBzdXNydW5tIjoibGVlY2siLCJpYXQiOjE3MDAwMTUzOTIxMDd9.cCKIwxegpIurVF9UNvw1ueFoGYR9ECWptHmvl1L1KnA', '2023-06-08 06:02:56', '2023-11-15 02:29:52'),
(3, 'cwq', 1, '2023-09-29 08:23:02', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjAsInBzdXNydW5tIjoiY3dxIiwiaWF0IjoxNjk1OTc1NzgyOTg1fQ.IFMoowpbrTT5gcgC60uRoNSS-wPWXO8pOgSIlFzfuSA', '2023-06-12 03:02:48', '2023-09-29 08:23:02'),
(4, 'quinton', 1, '2023-06-13 08:50:50', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjgsInBzdXNydW5tIjoicXVpbnRvbiIsImlhdCI6MTY4NjY0NjI1MDk2MH0.BDx0wK1XuWvV6OtzFyPcf8nXOmPAY6Y7n16KjnGtfKw', '2023-06-12 04:00:29', '2023-06-13 08:50:50'),
(5, 'admin1', 1, '2023-09-19 04:42:43', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTEsInBzdXNydW5tIjoiYWRtaW4xIiwiaWF0IjoxNjk1MDk4NTYzODMwfQ.KsOvUKIk5YvCtIuvgk3vq4oqi85WymKsw8fq65SMoew', '2023-06-14 03:29:01', '2023-09-19 04:42:43'),
(6, 'james', 1, '2023-09-24 14:56:32', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTcsInBzdXNydW5tIjoiamFtZXMiLCJpYXQiOjE2OTU1NjczOTI2ODR9.gR2nKUh_oMkMejPYVnCmLdIeBXdnOxT4NudXB9Zs448', '2023-06-14 03:48:12', '2023-09-24 14:56:32'),
(7, 'quintonpyx', 1, '2023-11-14 13:26:36', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjksInBzdXNydW5tIjoicXVpbnRvbnB5eCIsImlhdCI6MTY5OTk2ODM5Njg1MH0.cQHCbg9uPthN_S_1eUY2pYhaXdkMaVWq_cAaCAP781w', '2023-09-19 01:07:29', '2023-11-14 13:26:36'),
(8, 'thiru', 1, '2023-09-20 07:39:03', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzQsInBzdXNydW5tIjoidGhpcnUiLCJpYXQiOjE2OTUxOTU1NDMyODd9.ZXenuibAABguhTvCXeGcuXYE1BU0xUFLKGq8Om7Z29w', '2023-09-19 08:07:01', '2023-09-20 07:39:03'),
(9, 'aqilah', 1, '2023-10-06 07:46:43', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTgsInBzdXNydW5tIjoiYXFpbGFoIiwiaWF0IjoxNjk2NTc4NDAzODY1fQ.VWR0eIUa4yNMelx54j3YY0YpKkzY0GBHl_r1xZO9Jo4', '2023-09-19 08:07:50', '2023-10-06 07:46:43'),
(10, 'joetan', 1, '2023-09-20 09:53:42', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzYsInBzdXNydW5tIjoiam9ldGFuIiwiaWF0IjoxNjk1MjAzNjIyMTMzfQ.RmN3wPgkn3eq-QeejV4d0mDDqoTn-qnwPCZK2FQx0ik', '2023-09-19 12:32:39', '2023-09-20 09:53:42'),
(11, 'jacky', 1, '2023-09-20 08:44:29', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NDEsInBzdXNydW5tIjoiamFja3kiLCJpYXQiOjE2OTUxOTk0Njk2ODl9._Hsrr39biizWifhnXw9e-UGA646SKRLo63f-MqXfLvM', '2023-09-20 03:11:55', '2023-09-20 08:44:29'),
(12, 'anson', 1, '2023-09-20 03:17:09', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzIsInBzdXNydW5tIjoiYW5zb24iLCJpYXQiOjE2OTUxNzk4Mjk3MzJ9.9CUH54SZpBS8S66q42MtC5k39GypU_JUTWHE1IRhJ8k', '2023-09-20 03:13:48', '2023-09-20 03:17:09'),
(14, 'yzh', 1, '2023-09-21 09:36:55', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzAsInBzdXNydW5tIjoieXpoIiwiaWF0IjoxNjk1Mjg5MDE1MzEwfQ.S8x2GbFTD3wJlS7qyVF3Dq74B0OlOC8wPRr2KvOJYik', '2023-09-21 09:36:55', '2023-09-21 09:36:55'),
(15, 'janice', 1, '2023-09-26 06:23:36', NULL, 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MzMsInBzdXNydW5tIjoiamFuaWNlIiwiaWF0IjoxNjk1NzA5NDE2OTA5fQ.-h5sTNovMk6Ue2s4Wk_9rCydXHRYIwfSp96WBlZuLJc', '2023-09-26 02:57:58', '2023-09-26 06:23:36');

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
-- Indexes for table `pscarmdl`
--
ALTER TABLE `pscarmdl`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscarmke`
--
ALTER TABLE `pscarmke`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscarsrs`
--
ALTER TABLE `pscarsrs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pscifmas`
--
ALTER TABLE `pscifmas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_name` (`pscifnme`);

--
-- Indexes for table `psdocmas`
--
ALTER TABLE `psdocmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psepotrx`
--
ALTER TABLE `psepotrx`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pslogpar`
--
ALTER TABLE `pslogpar`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrnot`
--
ALTER TABLE `psmbrnot`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psmbrprf`
--
ALTER TABLE `psmbrprf`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psrstpwd`
--
ALTER TABLE `psrstpwd`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pstblkey`
--
ALTER TABLE `pstblkey`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pstblmas`
--
ALTER TABLE `pstblmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pstrxmas`
--
ALTER TABLE `pstrxmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pstrxrat`
--
ALTER TABLE `pstrxrat`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psupddtl`
--
ALTER TABLE `psupddtl`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psupddtr`
--
ALTER TABLE `psupddtr`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`psupduid`);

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
-- Indexes for table `psvchmas`
--
ALTER TABLE `psvchmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `psvenmas`
--
ALTER TABLE `psvenmas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`psvenuid`);

--
-- Indexes for table `psvensvc`
--
ALTER TABLE `psvensvc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswrsact`
--
ALTER TABLE `pswrsact`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswrsacv`
--
ALTER TABLE `pswrsacv`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswrsfrc`
--
ALTER TABLE `pswrsfrc`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key` (`pswrsuid`,`psfrccde`);

--
-- Indexes for table `pswrsmas`
--
ALTER TABLE `pswrsmas`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswrssvc`
--
ALTER TABLE `pswrssvc`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pswrswkh`
--
ALTER TABLE `pswrswkh`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `routelog`
--
ALTER TABLE `routelog`
  ADD PRIMARY KEY (`id`);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `prfuncde`
--
ALTER TABLE `prfuncde`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT for table `prgencde`
--
ALTER TABLE `prgencde`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1811;

--
-- AUTO_INCREMENT for table `prgentyp`
--
ALTER TABLE `prgentyp`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=300;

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `pscarmdl`
--
ALTER TABLE `pscarmdl`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=103;

--
-- AUTO_INCREMENT for table `pscarmke`
--
ALTER TABLE `pscarmke`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `pscarsrs`
--
ALTER TABLE `pscarsrs`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `pscifmas`
--
ALTER TABLE `pscifmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `psdocmas`
--
ALTER TABLE `psdocmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=514;

--
-- AUTO_INCREMENT for table `psepotrx`
--
ALTER TABLE `psepotrx`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pslogpar`
--
ALTER TABLE `pslogpar`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `psmbrnot`
--
ALTER TABLE `psmbrnot`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psmbrprf`
--
ALTER TABLE `psmbrprf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `psrstpwd`
--
ALTER TABLE `psrstpwd`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `pstblkey`
--
ALTER TABLE `pstblkey`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `pstblmas`
--
ALTER TABLE `pstblmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `pstrxmas`
--
ALTER TABLE `pstrxmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT for table `pstrxrat`
--
ALTER TABLE `pstrxrat`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `psupddtl`
--
ALTER TABLE `psupddtl`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=584;

--
-- AUTO_INCREMENT for table `psupddtr`
--
ALTER TABLE `psupddtr`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=60;

--
-- AUTO_INCREMENT for table `psusrprf`
--
ALTER TABLE `psusrprf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=49;

--
-- AUTO_INCREMENT for table `psusrscb`
--
ALTER TABLE `psusrscb`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `psvchmas`
--
ALTER TABLE `psvchmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT for table `psvenmas`
--
ALTER TABLE `psvenmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `psvensvc`
--
ALTER TABLE `psvensvc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=206;

--
-- AUTO_INCREMENT for table `pswrsact`
--
ALTER TABLE `pswrsact`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `pswrsacv`
--
ALTER TABLE `pswrsacv`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT for table `pswrsfrc`
--
ALTER TABLE `pswrsfrc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=102;

--
-- AUTO_INCREMENT for table `pswrsmas`
--
ALTER TABLE `pswrsmas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=112;

--
-- AUTO_INCREMENT for table `pswrssvc`
--
ALTER TABLE `pswrssvc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=228;

--
-- AUTO_INCREMENT for table `pswrswkh`
--
ALTER TABLE `pswrswkh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=906;

--
-- AUTO_INCREMENT for table `routelog`
--
ALTER TABLE `routelog`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `syrnsqpf`
--
ALTER TABLE `syrnsqpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `usrlgnpf`
--
ALTER TABLE `usrlgnpf`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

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
