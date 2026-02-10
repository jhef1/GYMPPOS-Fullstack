<?php
$conexion = mysqli_connect("localhost", "root", "", "db_suscribirce");

if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}

$id = $_GET['id'];

$sql = "DELETE FROM suscribirse WHERE id = $id";

if (mysqli_query($conexion, $sql)) {
    header("Location: admin_suscriptores.php");
} else {
    echo "Error al eliminar: " . mysqli_error($conexion);
}

mysqli_close($conexion);
?>
