# Requerimientos del Proyecto

## 1. Requerimientos Funcionales

### Catálogo de Productos
- **Categorías y Subcategorías**: Soporte para categorización anidada (ej. Tecnología -> Smartphones, Hogar -> Muebles).
- **Búsqueda Avanzada**: Búsqueda por texto, con filtros por precio, marca, categoría y valoraciones.
- **Detalle de Producto**: Página con múltiples imágenes, descripción, especificaciones técnicas, precio, y disponibilidad (stock).
- **Reseñas y Calificaciones**: Los usuarios pueden dejar opiniones sobre los productos que compraron.

### Carrito y Checkout
- **Carrito de Compras**: Añadir, eliminar y modificar cantidad de productos.
- **Cálculo de Envío**: Estimación de costos de envío basados en la dirección.
- **Pasarela de Pago**: Integración con pagos por tarjeta de crédito/débito y otros métodos locales.

### Gestión de Usuarios
- **Autenticación**: Registro e inicio de sesión (email/contraseña + OAuth como Google/Facebook).
- **Perfil de Usuario**: Historial de pedidos, direcciones guardadas, métodos de pago.
- **Lista de Deseos (Wishlist)**: Guardar productos para compras futuras.

### Panel de Administración (Backoffice)
- **Gestión de Inventario**: CRUD de productos, categorías y control de stock.
- **Gestión de Pedidos**: Ver, actualizar estados y gestionar devoluciones.
- **Gestión de Clientes**: Ver información de usuarios y métricas básicas de ventas.

## 2. Requerimientos No Funcionales
- **Rendimiento**: Tiempo de carga de páginas inferior a 2 segundos.
- **Diseño Responsivo (Mobile-First)**: La tienda debe verse y funcionar perfectamente en dispositivos móviles.
- **Seguridad**: Encriptación de contraseñas (bcrypt), protección contra ataques CSRF/XSS, y cumplimiento de normativas de privacidad (ej. GDPR, dependiendo de la región).
- **Escalabilidad**: Capacidad para manejar picos de tráfico (ej. Black Friday o Cyber Monday).
- **SEO**: Optimización para motores de búsqueda (etiquetas meta, URLs amigables, sitemap).
