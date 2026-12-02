# Inventory & Orders API

API REST para administrar productos de inventario, construida con Node.js, Express, TypeScript, PostgreSQL y Prisma ORM 8. Actualmente permite comprobar el estado del servidor y consultar o crear productos.

## Requisitos

- Node.js y npm.
- PostgreSQL 15 o posterior.
- Una base de datos PostgreSQL accesible por la aplicación.

## Configuración y ejecución

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea un archivo `.env` en la raíz del proyecto y configura la conexión:

   ```env
   DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/inventory"
   ```

   Cambia usuario, contraseña, host y nombre de base de datos según tu instalación. La aplicación carga esta variable al iniciar.

3. Inicializa las tablas de la base de datos con Prisma:

   ```bash
   npx prisma db init
   ```

4. Inicia el servidor en modo desarrollo:

   ```bash
   npm run dev
   ```

Por defecto, el servidor escucha en `http://localhost:3000`. Puedes cambiar el puerto definiendo `PORT` en el entorno.

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor en modo desarrollo con recarga automática. |
| `npm run build` | Compila TypeScript. |
| `npm run contract:emit` | Regenera los archivos del contrato Prisma. |
| `npm run health` | Consulta el endpoint de salud; requiere que el servidor esté activo. |
| `npm run req` | Consulta la lista de productos; requiere que el servidor esté activo. |

## Endpoints

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/health` | Indica que el servidor está activo. |
| `GET` | `/products` | Devuelve todos los productos. |
| `POST` | `/products` | Crea un producto. `name` y `price` son obligatorios; `description` y `stock` son opcionales. |

Ejemplo para crear un producto:

```bash
curl -X POST http://localhost:3000/products \
  -H 'Content-Type: application/json' \
  -d '{"name":"Teclado","description":"Teclado mecánico","price":49.99,"stock":10}'
```

El recurso `Product` contiene `id`, `name`, `description`, `price`, `stock`, `createdAt` y `updatedAt`. `stock` tiene valor predeterminado `0` y `description` es opcional.

## Contrato de datos

El modelo está definido en [`src/prisma/contract.prisma`](src/prisma/contract.prisma). Después de modificarlo, regenera los artefactos del contrato:

```bash
npm run contract:emit
```

La conexión de Prisma CLI se configura en [`prisma.config.ts`](prisma.config.ts), y el cliente de base de datos se inicializa en [`src/prisma/db.ts`](src/prisma/db.ts).

## Estado del proyecto

La API implementa actualmente operaciones básicas para productos. La gestión de órdenes, autenticación, validación avanzada de solicitudes y pruebas automatizadas aún no están implementadas.