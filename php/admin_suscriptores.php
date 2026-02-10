<?php
$conexion = mysqli_connect("localhost", "root", "", "db_suscribirce");

if (!$conexion) {
    die("Error de conexión: " . mysqli_connect_error());
}

$sql = "SELECT * FROM suscribirse";
$resultado = mysqli_query($conexion, $sql);
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Panel de Suscriptores</title>
    <link rel="stylesheet" href="../styles/admin.css">
</head>
<body>

<h1 class="titulo">Lista de Suscriptores</h1>

<table class="tabla">
    <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Tipo Documento</th>
        <th>Número Documento</th>
        <th>Correo</th>
        <th>Acciones</th>
    </tr>

    <?php while ($fila = mysqli_fetch_assoc($resultado)) { ?>
        <tr>
            <td><?php echo $fila['id']; ?></td>
            <td><?php echo $fila['Nombre']; ?></td>
            <td><?php echo $fila['tipo_documento']; ?></td>
            <td><?php echo $fila['numero_documento']; ?></td>
            <td><?php echo $fila['correo']; ?></td>
            <td>
                <a class="btn-editar" href="editar.php?id=<?php echo $fila['id']; ?>">Editar</a>
                <a class="btn-eliminar" href="eliminar.php?id=<?php echo $fila['id']; ?>" onclick="return confirm('¿Estás seguro de eliminar este registro?');">Eliminar</a>
            </td>
        </tr>
    <?php } ?>

</table>

<?php mysqli_close($conexion); ?>

</body>
</html>
