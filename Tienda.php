<?php
session_start();
// Agregar verificación de sesión
$logged_in = isset($_SESSION['user_id']);

// Para depuración
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Verificar el estado de la sesión
if($logged_in) {
    error_log('Usuario logueado: ' . $_SESSION['user_id']);
} else {
    error_log('Usuario no logueado');
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gymppos</title>
    <link rel="stylesheet" href="styles/styles.css">
    <link rel="stylesheet" href="styles/user-menu.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>

    <header>
        <div class="logo">
            <img src="img/logo.jpg" alt="Gymppos Logo">
        </div>
        <nav>
            <div class="menu-toggle" id="menu-toggle">☰</div>
            <ul id="menu">
                <li><a href="index.html">Inicio</a></li>
                <li><a href="Sobre_nosotros.html">Sobre nosotros</a></li>
                <li><a href="Servicios.html">Servicios</a></li>
                <li><a href="Planes.html">Planes</a></li>
                <li><a href="Tienda.php">Tienda</a></li>
                <li><a href="Contacto.html">Contacto</a></li>
                <li><a href="<?php echo $logged_in ? 'perfil.php' : 'login.php'; ?>" id="userIcon" class="user-icon">
                    <i class="fas fa-user"></i> <?php echo $logged_in ? 'Mi Perfil' : 'Mi Cuenta'; ?>
                </a></li>

               <li id="carritoBtn">
                 <a href="#" class="carrito-icon">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="carrito-contador">0</span>
                  </a>
                </li>
            </ul>
        </nav>
    </header>

    <!-- Menú desplegable de usuario -->
    <?php if($logged_in): ?>
    <div id="userMenu" class="user-menu">
        <a href="perfil.php">Ver perfil</a>
        <a href="editar_perfil.php">Editar datos</a>
        <a href="php/logout.php">Cerrar sesión</a>
    </div>
    <?php endif; ?>

    <div class="tienda-content">
        <div class="tienda-left">
            <div class="tienda-hero">
                <div class="hero-content">
                    <h1>🛒 Equípate con lo mejor</h1>
                    <p>Encuentra proteínas, suplementos, accesorios y más para potenciar tu entrenamiento. ¡Haz tu pedido ahora!</p>
                    <a href="#productos" class="btn-hero">Explorar Productos</a>
                </div>
            </div>
            
            <section class="tienda-info">
                <div class="info-container">
                    <div class="info-left">
                        <img src="img/entrenador con proteina.png" alt="Atleta con proteína">
                    </div>
                    <div class="info-right">
                        <h2>PROTEÍNAS LIMPIAS</h2>
                        <p>Las proteínas limpias de alta calidad provienen de fuentes naturales, como suero de leche (Whey protein), caseína, huevo y soja. Ayudan en la recuperación y crecimiento muscular.</p>
                        <div class="info-icons">
                            <div class="icon-item">
                                <i class="fas fa-check-circle"></i>
                                <span>Calidad Garantizada</span>
                            </div>
                            <div class="icon-item">
                                <i class="fas fa-truck"></i>
                                <span>Envío Rápido</span>
                            </div>
                            <div class="icon-item">
                                <i class="fas fa-shield-alt"></i>
                                <span>Seguridad en Compras</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        
    </div>
    
    
    
    <section class="productos">
        <h2>PROTEÍNAS DISPONIBLES</h2>
        <div class="productos-grid">
            
            <div class="producto">
                <img src="img/BE ONE GNM.jpg" alt="Be One GNM">
                <h3>BE ONE GNM</h3>
                <p class="precio">Desde <span>$149.900</span></p>
                <button class="boton-compra" data-id="1">Ver opciones $149.900</button>
            </div>
    
            <div class="producto">
                <img src="img/LA WEY FITMAFIA.jpg" alt="La Wey FitMafia">
                <h3>LA WEY FITMAFIA</h3>
                <p class="precio">Desde <span>$24.900</span></p>
                <button class="boton-compra" data-id="2">Ver opciones $24.900</button>
            </div>
    
            <div class="producto">
                <img src="img/ISOPURE ZERO LOW CARB.jpg" alt="Isopure Zero">
                <h3>ISOPURE ZERO LOW CARB</h3>
                <p class="precio">Desde <span>$125.000</span></p>
                <button class="boton-compra" data-id="3">Ver opciones $125.000</button>
            </div>
    
            <div class="producto">
                <img src="img/ISO SENSATION 93.jpg" alt="ISO Sensation 93">
                <h3>ISO SENSATION 93</h3>
                <p class="precio">Desde <span>$209.000</span></p>
                <button class="boton-compra" data-id="4">Ver opciones $209.000</button>
            </div>
    
            <div class="producto">
                <img src="img/PROTON WHEY SMARTMUSCLE.jpg" alt="Proton Whey SmartMuscle">
                <h3>PROTON WHEY SMARTMUSCLE</h3>
                <p class="precio">Desde <span>$150.000</span></p>
                <button class="boton-compra" data-id="5">Ver opciones $150.000</button>
            </div>
    
            <div class="producto">
                <img src="img/PROSTAR WHEY ULTIMATE NUTRITION.jpg" alt="Prostar Whey">
                <h3>PROSTAR WHEY ULTIMATE NUTRITION</h3>
                <p class="precio">Desde <span>$195.000</span></p>
                <button class="boton-compra" data-id="6">Ver opciones $195.000</button>
            </div>
    
            <div class="producto">
                <img src="img/shopping.webp" alt="Gold Standard 100% Whey">
                <h3>GOLD STANDARD 100% WHEY</h3>
                <p class="precio">Desde <span>$215.600</span></p>
                <button class="boton-compra" data-id="7">Ver opciones $215.600</button>
            </div>
    
            <div class="producto">
                <img src="img/shopping (2).webp" alt="Gold Standard 100% Whey Optimum">
                <h3>GOLD STANDARD 100% WHEY OPTIMUM</h3>
                <p class="precio">Desde <span>$169.000</span></p>
                <button class="boton-compra" data-id="8">Ver opciones $169.000</button>
            </div>
        </div>
    </section>



    
    <!-- Modal del Producto -->
    <div id="productoModal" class="modal">
        <div class="modal-content">
            <span class="close">&times;</span>
            <div class="modal-left">
                <img id="modal-imagen" src="" alt="">
            </div>
            <div class="modal-right">
                <h2 id="modal-titulo"></h2>
                <p id="modal-precio"></p>
                <ul id="modal-caracteristicas"></ul>
                <button id="agregarAlCarritoBtn" class="btn-agregar">Agregar al Carrito</button>
            </div>
        </div>
    </div>



    <!-- Modal del Carrito -->
    <div id="carritoModal" class="modal">
        <div class="modal-content">
            <button class="cerrar-carrito">×</button>
            <h2>Tu Carrito</h2>
            <div id="carritoItems">
                <!-- Aquí se mostrarán los items del carrito dinámicamente -->
            </div>
            <div class="carrito-total">
                <strong>Total:</strong>
                <span id="carritoTotal">$0.00</span>
            </div>
            <div class="carrito-acciones">
                <button onclick="vaciarCarrito()">Vaciar Carrito</button>
                <button onclick="procesarCompra()">Proceder al Pago</button>
            </div>
        </div>
    </div>

   


    <footer class="footer">
        <div class="footer-container">
            <div class="footer-section about-section">
                <h3>Sobre GymPepos</h3>
                <p>GymPepos es más que un gimnasio, es una comunidad donde llevamos tu entrenamiento al siguiente nivel. Únete a nosotros y transforma tu vida.</p>
                <div class="footer-contact">
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>+57 123 456 7890</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>info@gympepos.com</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>Calle Principal #123, Ciudad</span>
                    </div>
                </div>
            </div>
            
            <div class="footer-section">
                <h3>Enlaces Rápidos</h3>
                <ul class="footer-links">
                    <li><a href="index.html">Inicio</a></li>
                    <li><a href="Planes.html">Planes</a></li>
                    <li><a href="Tienda.php">Tienda</a></li>
                    <li><a href="Contacto.html">Contacto</a></li>
                    <li><a href="Sobre_nosotros.html">Sobre Nosotros</a></li>
                    <li><a href="Servicios.html">Servicios</a></li>
                </ul>
            </div>
            
            <div class="footer-section">
                <h3>Síguenos</h3>
                
                <div class="social-icons">
                    <a href="https://www.facebook.com/share/1ESALMJDWy/" target="_blank" class="social-icon facebook">
                        <i class="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://www.instagram.com/j.blancosanchez?igsh=MW9kaG5rYWZ5ZTY1OQ==" target="_blank" class="social-icon instagram">
                        <i class="fab fa-instagram"></i>
                    </a>
                    
                    <a href="https://whatsapp.com/channel/0029Vb5qv8VFMqrPxpme1S3L" target="_blank" class="social-icon whatsapp">
                        <i class="fab fa-whatsapp"></i>
                    </a>
                </div>
            </div>
            
        </div>
        <div class="footer-bottom">
            <div class="footer-bottom-content">
                <p>&copy; 2025 GymPepos - Todos los derechos reservados</p>
                <div class="footer-bottom-links">
                    <a href="terminos.html">Términos y Condiciones</a>
                    <a href="privacidad.html">Política de Privacidad</a>
                </div>
            </div>
        </div> 
 </footer>
    <script src="Scripts/menu.js"></script>
    <script src="Scripts/modal.js"></script>
    <script src="Scripts/carrito.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    
    
</body>
</html>

