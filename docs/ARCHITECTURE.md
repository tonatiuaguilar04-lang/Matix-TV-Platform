# Arquitectura MATIX TV

## Principios
- Aplicación web en español, identidad premium deportiva (azul eléctrico, negro y blanco).
- Operación local-first: producción utilizable sin internet.
- Un único panel web de Control para operación habitual.
- Una salida Broadcast independiente para OBS Studio / PRISM Desktop.
- Servicios locales para cámara/capturadora, almacenamiento audiovisual y comunicación con software de producción.
- Sincronización LAN en tiempo real; nube opcional para respaldos y sincronización autorizada.

## Monorepo
- `apps/control`: panel central React + TypeScript.
- `apps/broadcast`: salida gráfica transparente para software de producción.
- `apps/api`: API local NestJS.
- `packages`: contratos y componentes compartidos.
- `infra`: servicios Docker, inicialmente PostgreSQL.
- `docs`: arquitectura, instalación, operación, seguridad e integraciones.

## Datos y almacenamiento
PostgreSQL es la base de datos principal. SQLite queda reservado para almacenamiento auxiliar/offline cuando se implemente la capa local y su reconciliación. Grabaciones, clips y medios permanecen en almacenamiento local por defecto; nube opcional.

## Integraciones
OBS Studio y PRISM Desktop conservan la responsabilidad de capturar y emitir vídeo. MATIX TV proporciona gráficos y control mediante interfaces oficialmente soportadas. La compatibilidad con GoPro depende del modelo, salida HDMI y capturadora.

## Seguridad
Claves de emisión y credenciales nunca deben almacenarse en el frontend ni en el repositorio. Autenticación, roles, permisos, sesiones, auditoría y recuperación deben implementarse en backend antes de producción.
