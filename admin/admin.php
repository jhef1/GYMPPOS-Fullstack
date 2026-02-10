<?php
session_start(); // Inicia la sesión para acceder a variables de sesión

// Verifica si el usuario ha iniciado sesión y si su rol es 'admin'
if (!isset($_SESSION['user_id']) || $_SESSION['user_role'] !== 'admin') {
    header("Location: ../login.php");// Si no es admin o no ha iniciado sesión, lo redirige al login
    exit();// Detiene la ejecución del script
}

require_once '../php/config.php';// Incluye la configuración para conectar a la base de datos

// Consulta todos los usuarios ordenados por ID descendente (últimos registrados primero)
$stmt = $pdo->query("SELECT * FROM usuarios ORDER BY id DESC");
$usuarios = $stmt->fetchAll();// Almacena los resultados en un array
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Panel de Administración - GymPpos</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="admin.css">
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
</head>
<body class="bg-dark">
    <div class="container mt-5">
        <div class="card shadow">
            <div class="card-body">
                <h2 class="text-center mb-4">Panel de Administración</h2>
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Email</th>
                            <th>Rol</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Se recorren todos los usuarios y se muestra uno por fila -->
                        <?php foreach($usuarios as $usuario): ?>
                        <tr>
                            <td><?php echo $usuario['id']; ?></td>
                            <td><?php echo htmlspecialchars($usuario['nombre']); ?></td>
                            <td><?php echo htmlspecialchars($usuario['email']); ?></td>
                            <td><?php echo $usuario['rol']; ?></td>
                            <td>
                                <a href="editar.php?id=<?php echo $usuario['id']; ?>" class="btn btn-sm btn-primary">Editar</a>
                                <button onclick="confirmarEliminar(<?php echo $usuario['id']; ?>)" class="btn btn-sm btn-danger">Eliminar</button>
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
                <a href="../php/logout.php" class="btn btn-danger float-end">Cerrar Sesión</a>
            </div>
        </div>
    </div>

    <script>
        // Función que muestra un cuadro de confirmación antes de eliminar un usuario
    function confirmarEliminar(id) {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                window.location.href = '../php/delete_user.php?id=' + id;// Redirige al script que elimina
            }
        });
    }

    // Mostrar mensaje de éxito si existe
    <?php if(isset($_SESSION['success'])): ?>
        Swal.fire({
            icon: 'success',
            title: '¡Éxito!',
            text: '<?php echo $_SESSION['success']; ?>'
        });
        <?php unset($_SESSION['success']); ?>
    <?php endif; ?>

    // Mostrar mensaje de error si existe
    <?php if(isset($_SESSION['error'])): ?>
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: '<?php echo $_SESSION['error']; ?>'
        });
        <?php unset($_SESSION['error']); ?>
    <?php endif; ?>
    </script>
</body>
</html>