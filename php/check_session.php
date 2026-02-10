
<?php
session_start();
header('Content-Type: application/json');
// Este script verifica si el usuario ha iniciado sesión y retorna un JSON con esa información (incluye el nombre si está disponible)

// Crea un arreglo con dos datos: si el usuario ha iniciado sesión y su nombre si está disponible
$response = [
    // 'logged_in' será true si existe una sesión con 'user_id', false si no
    'logged_in' => isset($_SESSION['user_id']),

    // 'user_name' mostrará el nombre del usuario si está guardado en la sesión, de lo contrario será null
    'user_name' => isset($_SESSION['user_name']) ? $_SESSION['user_name'] : null
];

echo json_encode($response);
exit;
?>
