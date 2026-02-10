<?php
session_start();
require_once 'config.php';

// Verifica que el formulario fue enviado por POST y que hay un email de recuperación en sesión
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_SESSION['reset_email'])) {
    $password = $_POST['password'];
    $confirm_password = $_POST['confirm_password'];
    
    // Verifica que ambas contraseñas coincidan
    if ($password !== $confirm_password) {
        $_SESSION['error'] = "Las contraseñas no coinciden";
        header("Location: ../nueva_password.php");
        exit();
    }
    
    try {
        // Encripta la nueva contraseña
        $hashed_password = password_hash($password, PASSWORD_DEFAULT);

        // Actualiza la contraseña en la base de datos
        $stmt = $pdo->prepare("UPDATE usuarios SET password = ? WHERE email = ?");
        $stmt->execute([$hashed_password, $_SESSION['reset_email']]);
        
         // Limpia la sesión y muestra mensaje de éxito
        unset($_SESSION['reset_email']);
        $_SESSION['success'] = "Contraseña actualizada correctamente";
        header("Location: ../login.php");
    } catch(PDOException $e) {
        $_SESSION['error'] = "Error al actualizar la contraseña";
        header("Location: ../nueva_password.php");
    }
    exit();
} else {
    header("Location: ../recuperar_password.php");
    exit();
}
?>