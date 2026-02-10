<?php
session_start();
require_once 'config.php';


// Establece el tipo de contenido de la respuesta como JSON
header('Content-Type: application/json');

// Verifica que el usuario esté autenticado y que su rol sea 'admin'
if (!isset($_SESSION['usuario_id']) || $_SESSION['rol'] !== 'admin') {
    // Si no está autorizado, devuelve un mensaje de error en formato JSON y termina la ejecución
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit();
}

// Obtiene los datos enviados en el cuerpo de la solicitud en formato JSON y los convierte en array
$data = json_decode(file_get_contents('php://input'), true);


// Verifica si se recibió un ID para eliminar
if (isset($data['id'])) {

    // Prepara y ejecuta la consulta SQL para eliminar el usuario con el ID proporcionado
    try {
        $stmt = $pdo->prepare("DELETE FROM usuarios WHERE id = ?");
        $stmt->execute([$data['id']]);
        
        echo json_encode(['success' => true]);
    } catch(PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Error al eliminar usuario']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'ID no proporcionado']);
}
?>