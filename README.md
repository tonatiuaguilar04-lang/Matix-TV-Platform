# MATIX TV — Plataforma integral de producción deportiva

**Identidad:** DEPORTES • ENTREVISTAS • PASIÓN  
**Versión objetivo:** 1.0.0 · Temporada 2027.1  
**Estado:** estructura inicial en desarrollo.

MATIX TV es una plataforma web local-first para producción deportiva de fútbol 7 y fútbol 11. Reúne marcador, gráficos, operación audiovisual, torneos, estadísticas, contenidos, administración y herramientas comerciales en una arquitectura modular.

## Estructura del repositorio

- `apps/control`: panel web central React + TypeScript.
- `apps/broadcast`: salida gráfica independiente para OBS Studio y PRISM Desktop.
- `apps/api`: backend Node.js + NestJS.
- `infra`: infraestructura local Docker, inicialmente PostgreSQL.
- `docs`: arquitectura, decisiones y plan integral.

## Requisitos de desarrollo

- Node.js 20.11 o superior.
- npm 10.2 o superior.
- Docker Desktop o Docker Engine para PostgreSQL local.

## Navegador principal: Google Chrome

MATIX TV Control se abre en Google Chrome. Durante desarrollo, el panel Vite se sirve en `http://localhost:5173`; la salida Broadcast se sirve en `http://localhost:5174`. En la instalación local final, el acceso previsto será `http://localhost`. No abras los archivos HTML directamente desde el explorador (`file://`): utiliza el servidor local.

## Inicio rápido en Windows

Con Node.js 20.11 o superior instalado, descarga el repositorio, extrae la carpeta y ejecuta `start-matix-windows.bat`. El script instala dependencias si hace falta, inicia API, Broadcast y Control en ventanas separadas y abre automáticamente Google Chrome en `http://localhost:5173`. No cierres las ventanas de los servicios mientras uses MATIX TV.

## Inicio de desarrollo

1. Copiar `.env.example` a `.env` y cambiar las credenciales locales.
2. Instalar dependencias desde la raíz: `npm install`.
3. Iniciar PostgreSQL: `docker compose -f infra/docker-compose.yml up -d`.
4. Iniciar panel Control: `npm run dev:control`.
5. Iniciar salida Broadcast: `npm run dev:broadcast`.

El panel Control se abre en Chrome en `http://localhost:5173` y la salida gráfica limpia en `http://localhost:5174`. Ambos se conectan al API local mediante Socket.IO en el puerto `3001`. En OBS Studio o PRISM Desktop, agrega la URL de Broadcast como fuente de navegador. Mantén los tres servicios activos durante la producción.
6. Iniciar API: `npm run dev:api`.

Los comandos anteriores son la configuración objetivo de desarrollo; cada servicio debe validarse al completar su implementación.

## Principios de arquitectura

- Un solo panel central para la operación diaria.
- Broadcast separado como fuente limpia para el software de transmisión.
- Producción local sin depender de internet; servicios cloud opcionales.
- PostgreSQL como base principal; SQLite auxiliar/offline planificado.
- Grabaciones y medios guardados localmente por defecto.
- OBS/PRISM gestionan la captura y emisión; MATIX TV se integra mediante interfaces soportadas.
- Claves de emisión y secretos fuera del repositorio.

## Documentación

- [Arquitectura](docs/ARCHITECTURE.md)
- [Plan integral](docs/ROADMAP.md)
- [Decisiones del proyecto](docs/DECISIONS.md)

La versión 1.0.0 tiene alcance integral. La implementación se organiza por fases para poder integrar y probar cada componente sin retirar módulos del alcance aprobado.
