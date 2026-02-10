<?php
session_start();
require_once 'config.php';

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    
    try {
        $stmt = $pdo->prepare("DELETE FROM usuarios WHERE id = ?");
        $stmt->execute([$id]);
        
        $_SESSION['success'] = "Usuario eliminado correctamente";
    } catch(PDOException $e) {
        $_SESSION['error'] = "Error al eliminar el usuario";
    }
}

header("Location: ../admin/admin.php");
exit();
?>