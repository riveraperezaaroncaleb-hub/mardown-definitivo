# CLAUDE.md — Memoria del Agente

## 1. Contexto

Intranet escolar para un colegio público. Permite la comunicación y consulta académica entre administración, docentes, estudiantes y familias.

## 2. Requerimientos

- Sistema de autenticación con control de acceso basado en roles (RBAC).
- Módulo de carga y consulta de calificaciones.
- Tablón de avisos y noticias institucionales.

## 3. Reglas de Código

- Nombres de archivos y variables en inglés usando camelCase.
- Uso de componentes funcionales y modulares.
- Cada commit debe asociarse a un cambio específico y probado.

## 4. Restricciones

- NO exponer datos personales o sensibles de estudiantes menores de edad en la interfaz.
- NO almacenar contraseñas en texto plano bajo ninguna circunstancia.

## 5. Objetivos

- Prototipo funcional ejecutable localmente.
- Cobertura completa de la documentación técnica en la carpeta `docs/`.

## 6. Memoria del Proyecto

- 2026-03: Definición del modelo de roles (Administrador, Docente, Estudiante/Familia).
- 2026-03: Adopción del estándar GitHub Flavored Markdown (GFM) para toda la documentación.

## 7. Buenas Prácticas

- Documentar las decisiones técnicas explicando el porqué y no solo el qué.
- Mantener mensajes de commit bajo la convención Conventional Commits.
