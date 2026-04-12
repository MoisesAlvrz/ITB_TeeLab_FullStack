# TeeLab FullStack · M09

TeeLab es una plataforma de comercio electrónico centrada en la venta de camisetas con diseños artísticos. El proyecto implementa una solución full stack compuesta por una API REST desarrollada con Node.js y Express, y un cliente frontend en JavaScript Vanilla (ES6+).

---

## 📁 Estructura del proyecto

El repositorio se organiza en dos directorios principales:

- **/backend**  
  Contiene el servidor Express, los controladores, la lógica de negocio (servicios) y el almacenamiento de datos en memoria.

- **/frontend**  
  Incluye la interfaz de usuario, hojas de estilo CSS y la lógica del cliente.

---

## 🚀 Puesta en marcha

### Backend

1. Accede al directorio del servidor:
   ```bash
   cd backend
   ```

2. Instala las dependencias (incluyendo Express):
   ```bash
   npm install
   ```

3. Inicia el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

El servidor quedará disponible en:  
👉 http://localhost:3000

> ⚠️ Nota: La carpeta `node_modules` no está incluida en el repositorio remoto, por lo que es necesario ejecutar `npm install` antes de iniciar el servidor.

---

### Frontend

1. Abre la carpeta `/frontend` en tu editor de código.
2. Ejecuta `index.html` utilizando un servidor local (recomendado: extensión *Live Server* en VS Code).
3. Asegúrate de que el backend esté en ejecución para permitir la comunicación mediante `fetch`.

---

## 🖼️ Capturas de pantalla

### Página principal
![Página principal](./screenshots/home.png)

### Filtros
![Filtros](./screenshots/filter.png)

### Carrito
![Carrito](./screenshots/cart.png)

---

## 🔗 API Endpoints

La comunicación cliente-servidor se realiza a través de las siguientes rutas:

### Productos

- `GET /api/tshirts`  
  Recupera el catálogo de productos.  
  Soporta:
  - `size` → filtro por talla  
  - `color` → filtro por color  
  - `q` → búsqueda por texto  
  - paginación

- `GET /api/tshirts/:id`  
  Devuelve el detalle de un producto por su identificador.

### Pedidos

- `GET /api/orders`  
  Lista todos los pedidos registrados.

- `POST /api/orders`  
  Crea un nuevo pedido.  
  Requiere un cuerpo JSON con:
  - datos del cliente
  - dirección de envío
  - artículos del carrito

---

## ⚙️ Implementación técnica

El proyecto sigue los requisitos técnicos de la asignatura:

- **Persistencia de datos**  
  Uso de `localStorage` para gestionar el carrito y almacenar el ticket tras la compra.

- **Comunicación asíncrona**  
  Implementación de `fetch` con `async/await`.

- **Gestión de errores**  
  Uso de bloques `try/catch` para controlar fallos de red o respuestas inválidas.

- **Arquitectura del código**  
  - Funciones de responsabilidad única  
  - Máximo de ~15 líneas por función  
  - Código modular y legible  

- **Punto de entrada**  
  Cada página inicia su ejecución mediante una función `init()`.

- **CORS**  
  Middleware configurado en el backend para permitir peticiones desde el frontend.

- **Dependencias principales**
  - `express` → framework para la API REST
  - otras dependencias gestionadas con npm

---

## 🧭 Flujo de usuario

- **Catálogo**  
  Visualización dinámica de productos con actualización de imágenes según el color seleccionado.

- **Carrito**  
  Gestión completa de artículos (añadir, eliminar, vaciar) con cálculo automático de totales.

- **Checkout**  
  Simulación de compra con envío de datos de cliente y dirección.

- **Ticket**  
  Generación de identificador único de pedido y visualización del resumen tras la compra.
