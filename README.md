# 🏋️‍♂️ GymPOS - Sistema de Gestión para Gimnasios

Este es un sistema de Punto de Venta (POS) y gestión de socios desarrollado con **PHP nativo** y **MySQL**. El proyecto permite administrar membresías, ventas de productos y perfiles de usuarios de manera eficiente.

## 🚀 Funcionalidades Principales
* **Gestión de Usuarios:** Registro, inicio de sesión y recuperación de contraseña.
* **Tienda Integrada:** Panel para la venta de suplementos o accesorios del gimnasio.
* **Control de Planes:** Visualización y selección de membresías disponibles.
* **Panel Administrativo:** Gestión de datos y servicios desde la carpeta `/admin`.
* **Seguridad:** Validación de formularios y manejo de sesiones de usuario.

## 🛠️ Tecnologías Utilizadas
* **Backend:** PHP (Nativo)
* **Base de Datos:** MySQL (XAMPP)
* **Frontend:** HTML5, CSS3 y JavaScript
* **Diseño:** Estilos personalizados (`/styles`) y tipografías externas.

## 📂 Estructura del Proyecto
* `/admin`: Panel de control para el administrador.
* `/php`: Lógica de conexión y procesamiento de datos.
* `/css` y `/styles`: Archivos de diseño visual.
* `/scripts`: Funcionalidad interactiva con JavaScript.

## 🔧 Instalación (Local)
1. Clona el repositorio o descarga los archivos.
2. Mueve la carpeta a `C:/xampp/htdocs/`.
3. Importa el archivo `.sql` (ubicado en `/database`) en tu **phpMyAdmin**.
4. Configura la conexión en el archivo correspondiente dentro de `/php`.
5. Abre `localhost/proyecto_final_GYMPPOS/index.html` en tu navegador.