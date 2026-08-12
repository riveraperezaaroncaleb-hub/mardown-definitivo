# Arquitectura del Sistema

Este documento describe las decisiones técnicas de diseño, el stack tecnológico y los diagramas de la Intranet Escolar. Explica el porqué de cada decisión y no solo el qué.

## Decisiones de Diseño

### Aplicación web de una sola página (SPA)

Se eligió una SPA para ofrecer una experiencia fluida a docentes y familias, quienes consultan calificaciones con frecuencia. Al no recargar la página completa, la intranet se siente más rápida incluso en conexiones limitadas de colegios públicos.

### Separación cliente-servidor

El frontend y el backend se mantienen como capas independientes. Esto permite desplegar la API por separado, probar cada capa con sus propias herramientas y reutilizar el backend para futuros consumidores móviles.

### Autenticación por tokens (JWT)

Se emplean tokens firmados en lugar de sesiones en servidor para permitir que la API sea stateless. De este modo, cualquier instancia del backend puede validar una solicitud sin depender de un estado compartido, lo que facilita la escalabilidad.

### Contraseñas con hash y sal

Las credenciales nunca se guardan en texto plano. Se aplica `bcrypt` para generar un hash con sal aleatoria, de manera que dos usuarios con la misma contraseña no compartan el mismo hash y un compromiso de la base de datos no exponga las contraseñas originales.

### Accesibilidad desde el diseño

Las pautas de contraste, navegación por teclado y etiquetas explícitas se incorporan desde el inicio porque la audiencia incluye familias con distintos niveles de acceso tecnológico. Corregir accesibilidad al final es más costoso que diseñarla desde el principio.

## Stack Tecnológico

| Capa | Tecnología | Propósito |
| :--- | :--- | :--- |
| Frontend | React + Vite | Interfaz de usuario en componentes funcionales. |
| Estado | React Context | Distribución de sesión y permisos del usuario. |
| Backend | Node.js + Express | API REST con control de acceso por roles. |
| Base de datos | SQLite | Persistencia local simple para el prototipo. |
| Autenticación | JWT + bcrypt | Tokens de sesión y hash seguro de contraseñas. |
| Control de versiones | Git | Historial progresivo de commits. |

## Diagrama de Componentes

```mermaid
graph TD
  A[Cliente Web] -->|HTTPS + JSON| B[API REST]
  B --> C[Servicio de Autenticación]
  B --> D[Servicio Académico]
  B --> E[Servicio de Comunicados]
  C --> F[(Base de datos)]
  D --> F
  E --> F
```

## Diagrama de Secuencia: Inicio de Sesión

```mermaid
sequenceDiagram
  participant U as Usuario
  participant F as Frontend
  participant A as API
  participant DB as Base de datos

  U->>F: Ingresa credenciales
  F->>A: POST /api/auth/login
  A->>DB: Consulta usuario por nombre
  DB-->>A: Usuario con rol y hash
  A->>A: Verifica hash con bcrypt
  A-->>F: Token JWT con rol
  F->>F: Almacena sesión y aplica permisos
```

## Modelo de Datos

```sql
CREATE TABLE usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre_usuario TEXT NOT NULL UNIQUE,
  hash_contrasena TEXT NOT NULL,
  rol TEXT NOT NULL CHECK (rol IN ('administrador', 'docente', 'estudiante', 'familia'))
);

CREATE TABLE cursos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  docente_id INTEGER REFERENCES usuarios(id)
);

CREATE TABLE calificaciones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  estudiante_id INTEGER NOT NULL REFERENCES usuarios(id),
  curso_id INTEGER NOT NULL REFERENCES cursos(id),
  periodo INTEGER NOT NULL,
  calificacion REAL NOT NULL,
  UNIQUE (estudiante_id, curso_id, periodo)
);

CREATE TABLE comunicados (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  contenido TEXT NOT NULL,
  rol_destino TEXT,
  publicado_por INTEGER REFERENCES usuarios(id),
  fecha_publicacion TEXT NOT NULL
);
```

## Diagrama de Modelo de Datos

```mermaid
erDiagram
  USUARIOS ||--o{ CURSOS : dicta
  USUARIOS ||--o{ CALIFICACIONES : recibe
  CURSOS ||--o{ CALIFICACIONES : tiene
  USUARIOS ||--o{ COMUNICADOS : publica
```

## Control de Acceso por Roles (RBAC)

| Recurso | Administrador | Docente | Estudiante/Familia |
| :--- | :---: | :---: | :---: |
| Gestión de usuarios | Sí | No | No |
| Registro de calificaciones | Sí | Sí | No |
| Consulta de calificaciones | Sí | Sí | Sí |
| Publicar comunicados | Sí | Sí | No |
| Configuración global | Sí | No | No |

## Protección de Datos de Menores

- Los datos personales de estudiantes no se muestran en la interfaz pública.
- Solo el rol autorizado consulta calificaciones vinculadas a su identidad.
- Los nombres de usuario sustituyen identificadores directos en las vistas.
- Las contraseñas se almacenan exclusivamente como hash con sal.

## Consideraciones de Despliegue

- El prototipo se ejecuta localmente con `npm run dev`.
- La base de datos SQLite no requiere servidor adicional.
- Las variables sensibles se cargan desde el archivo `.env` que no se versiona.
- El historial de Git se mantiene desde el inicio de la implementación.
