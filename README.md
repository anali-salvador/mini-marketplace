# Mini Marketplace

Tienda en línea sencilla de productos de tecnología, con inicio de sesión y roles.

- **Backend:** API REST con Express + Sequelize + MySQL.
- **Frontend:** Next.js (App Router) + Tailwind CSS, con diseño estilo Pinterest.

Los clientes pueden ver y buscar productos por categoría. Los administradores, además, pueden crear, editar y eliminar productos desde el panel `/admin`.

## Estructura

```
mini-marketplace/
├── backend-marketplace/    API (Express + Sequelize + MySQL)
│   ├── src/
│   │   ├── config/         conexión a la base de datos
│   │   ├── controllers/    lógica de cada ruta
│   │   ├── middlewares/    autenticación (JWT) y roles
│   │   ├── models/         Product, Category, User, Role
│   │   └── routes/         /api/auth, /api/products, /api/categories
│   └── scripts/            datos de prueba (seed)
└── frontend-marketplace/   App web (Next.js)
    └── src/
        ├── app/            páginas: inicio, detalle, login, registro, admin
        ├── components/     componentes de la interfaz
        └── lib/            sesión, llamadas a la API y utilidades
```

## Requisitos

- Node.js 18 o superior
- Una base de datos MySQL

## Cómo correr el backend

```bash
cd backend-marketplace
npm install
cp .env.example .env      # luego completa tus datos de MySQL y un JWT_SECRET
npm run dev
```

Queda en **http://localhost:3001**. Al arrancar crea las tablas y los roles `ADMIN` y `CUSTOMER`.

Para cargar datos de prueba (con el `.env` ya configurado):

```bash
npm run seed:users       # crea los usuarios de prueba
npm run seed:products    # crea 6 categorías y 18 productos (borra los productos y categorías actuales)
```

## Cómo correr el frontend

```bash
cd frontend-marketplace
npm install
cp .env.example .env.local   # usa el MISMO JWT_SECRET que el backend
npm run dev
```

Queda en **http://localhost:3002**. El backend debe estar corriendo.

## Usuarios de prueba

| Rol      | Email                    | Contraseña  |
|----------|--------------------------|-------------|
| ADMIN    | admin@productstore.com   | Admin123*   |
| CUSTOMER | cliente@productstore.com | Cliente123* |

Se crean con `npm run seed:users`. Son solo para desarrollo: no los uses en producción.
