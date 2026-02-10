<?php
$conexion = mysqli_connect("localhost", "root", "", "db_suscribirce");

if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}

if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $sql = "SELECT * FROM suscribirse WHERE id = $id";
    $resultado = mysqli_query($conexion, $sql);
    $fila = mysqli_fetch_assoc($resultado);
}

if (isset($_POST['guardar'])) {
    $id = $_POST['id'];
    $nombre = $_POST['nombre'];
    $tipo_documento = $_POST['tipo_documento'];
    $numero_documento = $_POST['numero_documento'];
    $correo = $_POST['correo'];

    $sql = "UPDATE suscribirse SET 
                nombre = '$nombre',
                tipo_documento = '$tipo_documento',
                numero_documento = '$numero_documento',
                correo = '$correo'
            WHERE id = $id";

    if (mysqli_query($conexion, $sql)) {
        header("Location: admin_suscriptores.php");
    } else {
        echo "Error al actualizar: " . mysqli_error($conexion);
    }
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Editar Suscriptor</title>
    <link rel="stylesheet" href="../styles/admin.css">
</head>
<body>

<h1 class="titulo">Editar Suscriptor</h1>

<form method="POST" class="formulario">
    <input type="hidden" name="id" value="<?php echo $fila['id']; ?>">

    <label>Nombre:</label><br>
    <input type="text" name="nombre" value="<?php echo $fila['Nombre']; ?>" required><br><br>

    <label>Tipo de Documento:</label><br>
    <input type="text" name="tipo_documento" value="<?php echo $fila['tipo_documento']; ?>" required><br><br>

    <label>Número de Documento:</label><br>
    <input type="text" name="numero_documento" value="<?php echo $fila['numero_documento']; ?>" required><br><br>

    <label>Correo:</label><br>
    <input type="email" name="correo" value="<?php echo $fila['correo']; ?>" required><br><br>

    <input type="submit" name="guardar" value="Guardar cambios" class="btn-editar">
    <a href="admin_suscriptores.php" class="btn-eliminar">Cancelar</a>
</form>

</body>
</html>
