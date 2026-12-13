# FACRIX — Tienda Streetwear Premium

FACRIX es una tienda web de ropa urbana enfocada en polos y poleras oversize con una estética moderna y minimalista.

El proyecto ofrece un catálogo interactivo, gestión de carrito, recomendador de tallas, simulación de pago, panel administrativo y compatibilidad como aplicación web instalable (PWA).

## Funcionalidades

- Catálogo de polos y poleras con filtros por categoría.
- Vista detallada con galería de imágenes, colores, tallas y disponibilidad.
- Recomendador **Facrix Fit** según estatura, peso y ajuste preferido.
- Carrito persistente con control de cantidades y eliminación de productos.
- Checkout con datos de entrega y opciones de pago por tarjeta o Yape/Plin.
- Confirmación de pedido y actualización automática del stock.
- Panel administrativo para:
  - Buscar y revisar pedidos.
  - Cambiar estados de compra.
  - Consultar datos de clientes e items adquiridos.
  - Actualizar el inventario por talla.
- Diseño responsive adaptable a dispositivos móviles y escritorio.
- Manifest y service worker para instalación y funcionamiento tipo PWA.

## Tecnologías

- HTML5 y JavaScript ES Modules.
- CSS moderno y diseño responsive.
- Vite como entorno de desarrollo y empaquetado.
- `localStorage` para persistencia local de productos, carrito y pedidos.
- Firebase Hosting para publicación.
- Service Worker para caché de recursos.

## Requisitos

- Node.js 18 o superior.
- npm.
- Opcional: Firebase CLI para desplegar con Firebase Hosting.

## Instalación y uso

1. Clona el repositorio:

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre la URL que muestra Vite, normalmente `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la versión construida. |

## Panel administrativo

Desde el icono de candado de la barra de navegación se puede abrir el acceso administrativo.

**Credenciales de demostración:**

- Usuario: `admin`
- Contraseña: `facrix2026`

> Esta autenticación es solamente una demostración local. Para un entorno real se debe reemplazar por un sistema seguro de autenticación, autorización y backend.

## Datos y persistencia

La aplicación guarda la siguiente información en el navegador mediante `localStorage`:

- `facrix_products`: catálogo e inventario.
- `facrix_cart`: productos añadidos al carrito.
- `facrix_orders`: pedidos realizados.

Los datos pueden restablecerse desde las herramientas de desarrollo del navegador borrando el almacenamiento local del sitio.

## Despliegue en Firebase Hosting

1. Instala Firebase CLI si todavía no está disponible:

```bash
npm install -g firebase-tools
```

2. Construye la aplicación:

```bash
npm run build
```

3. Inicia sesión y despliega:

```bash
firebase login
firebase deploy
```

La configuración de Firebase publica el directorio `dist/`.

## Consideraciones

- Los pagos son una simulación visual y no procesan cobros reales.
- Los datos de pedidos y productos se almacenan únicamente en el navegador.
- La aplicación no incluye actualmente una API, base de datos remota ni autenticación segura.
- Para un sistema de producción se recomienda integrar una base de datos, pasarela de pagos certificada y panel administrativo protegido.

## Estructura principal

```text
FACRIX/
├── index.html          # Interfaz principal
├── firebase.json       # Configuración de Firebase Hosting
├── package.json        # Dependencias y scripts
├── public/
│   ├── assets/         # Recursos públicos de imágenes
│   ├── manifest.json   # Configuración PWA
│   └── sw.js           # Service Worker
├── src/
│   ├── main.js         # Catálogo, carrito, checkout y administración
│   ├── style.css       # Estilos de la interfaz
│   ├── counter.js      # Módulo auxiliar
│   └── assets/         # Recursos fuente
└── dist/               # Compilación generada por Vite
```
