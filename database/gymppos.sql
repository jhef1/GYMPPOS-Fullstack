-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 10-02-2026 a las 03:15:13
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gymppos`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `fecha_registro` datetime DEFAULT current_timestamp(),
  `rol` varchar(20) DEFAULT 'usuario',
  `reset_token` varchar(64) DEFAULT NULL,
  `reset_expiry` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `email`, `password`, `fecha_registro`, `rol`, `reset_token`, `reset_expiry`) VALUES
(1, 'jheferson blanco', 'jhefersonblanco00@gmail.com', '$2y$10$vFde0lTrQUjAqaS1vfjpue172/PeurU3GYNiBn9L3.L/w08fzII0G', '2025-04-30 23:33:22', 'admin', 'c98966440a267ca89ce1f27ea2c87dc4bdde87989bb32c51f9ab87a503ee2e1d', '2025-05-02 02:04:58'),
(7, 'luis', 'adrian@gmail.com', '$2y$10$rF9tahK5gqm6/317IUjllOJ/2gZ7GHjNZqjdFAUf5bVMcanXozqsy', '2025-05-02 20:27:43', 'usuario', NULL, NULL),
(8, 'luisangel', 'luisangel@gmail.com', '$2y$10$zBh/5v.n4Q6TvB22kFNjh.47/028lE8uRFOiyj4WCD5CFJ2uvPNVq', '2025-05-02 21:49:43', 'usuario', NULL, NULL),
(9, 'justin', 'justinm@gmail.com', '$2y$10$TPWQjQDoKowFPE0tEUWPYeyjFuVw41X9nxzdLY8CW1ngtjjttPaea', '2025-05-03 08:41:10', 'usuario', NULL, NULL),
(11, 'david', 'jheheh@gmail.com', '$2y$10$FdXIJhjSpr3tUGM/bcS9beyvAF.EuFrxcW/h15W.daZSQO0Y.l8O6', '2025-05-03 10:14:27', 'usuario', NULL, NULL),
(12, 'jheferson blanco', 'jhefer@gmail.com', '$2y$10$IIu7lAonQ/fss89nCAkfMOQeDWIhuzUsimQD0YMLWMVgcusQ1E/5a', '2026-02-02 21:00:32', 'usuario', NULL, NULL);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
