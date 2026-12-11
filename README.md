# Pulso Abierto

Aplicación web para consultar cotizaciones de criptomonedas, buscar activos, visualizar sus detalles y guardar criptomonedas favoritas.

**Aplicación publicada:** https://pulso-abierto-react.netlify.app

**Repositorio:** https://github.com/MarkitosLaBaja/pulso-abierto-react

## Tecnologías utilizadas

- React 19
- TypeScript
- Vite
- React Router
- Zustand
- Zod
- Vitest
- React Testing Library
- ESLint

## Funcionalidades

- Consulta de cotizaciones de criptomonedas.
- Selección de moneda: USD, EUR y ARS.
- Búsqueda y validación de criptomonedas.
- Navegación hacia páginas de detalle mediante rutas dinámicas.
- Gestión de criptomonedas favoritas.
- Persistencia de favoritos al actualizar la página.
- Diseño adaptable a dispositivos móviles y escritorio.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/MarkitosLaBaja/pulso-abierto-react.git
```

Ingresar a la carpeta:

```bash
cd pulso-abierto-react
```

Instalar dependencias:

```bash
npm install
```

## Comandos disponibles

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Ejecutar los tests:

```bash
npm run test:run
```

Ejecutar ESLint:

```bash
npm run lint
```

Generar la versión de producción:

```bash
npm run build
```

Previsualizar la versión de producción:

```bash
npm run preview
```

## Variables de entorno

El proyecto no requiere variables de entorno adicionales para su configuración actual.

No se deben publicar claves privadas, contraseñas ni credenciales en el repositorio.

## Mejora de mantenibilidad realizada

**Problema identificado:**

En `HomePage.tsx` se encontraba una definición del tipo de estado de la aplicación repetida mediante una unión de valores (`initial`, `loading`, `success`, `empty` y `error`).

**Cambio realizado:**

Se reutilizó el tipo `AppStatus`, centralizado en `src/types/app.ts`, mediante su importación en `HomePage.tsx`.

**Beneficio:**

Se evita duplicar definiciones, se facilita el mantenimiento del código y se mantiene una única referencia para los estados de la aplicación.

**Verificaciones de regresión:**

Se ejecutaron las pruebas automatizadas y se comprobó que la modificación no afectara el funcionamiento existente.

## Verificación final

Fecha de verificación: 11/12/2026.

- Tests automatizados: 6 de 6 aprobados.
- Build de producción: ejecutado correctamente.
- ESLint: comando ejecutado.
- Preview local: funcionamiento comprobado.
- Despliegue en Netlify: realizado correctamente.
- Aplicación publicada: funcionamiento comprobado manualmente.
- Navegación, búsqueda, favoritos y selección de moneda: verificados.
- Diseño adaptable: comprobado en escritorio y móvil.

## Despliegue

La aplicación está publicada mediante Netlify y conectada al repositorio de GitHub.

**URL pública:**

https://pulso-abierto-react.netlify.app

El despliegue se actualiza automáticamente cuando se realizan cambios y se publican en la rama `main` del repositorio.