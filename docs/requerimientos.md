# Requerimientos y Tareas

Este documento contiene las listas de verificación de historias de usuario y tareas técnicas de la Intranet Escolar. Cada requerimiento funcional (RF) y no funcional (RNF) del proyecto se descompone aquí en elementos verificables.

## Historias de Usuario

### HU-01 Inicio de sesión por rol

Como usuario del sistema, quiero ingresar con mi cuenta y ver únicamente las opciones de mi rol, para acceder a la información que me corresponde.

Criterios de aceptación:

- [x] El sistema acepta credenciales de administrador, docente y estudiante/familia.
- [x] Cada rol ve una interfaz distinta tras el inicio de sesión.
- [ ] El sistema rechaza credenciales inválidas con un mensaje claro.
- [ ] La sesión caduca tras un periodo de inactividad.

### HU-02 Gestión de usuarios

Como administrador, quiero crear, editar y dar de baja usuarios, para mantener actualizado el padrón de la comunidad educativa.

Criterios de aceptación:

- [ ] El formulario de alta incluye nombre de usuario, rol y contraseña.
- [ ] La contraseña se almacena como hash con sal, nunca en texto plano.
- [ ] La baja de un usuario impide su acceso inmediato.
- [ ] La edición no modifica la contraseña salvo que se solicite.

### HU-03 Registro de calificaciones

Como docente, quiero cargar las notas de mis cursos por periodo, para que las familias consulten el avance académico.

Criterios de aceptación:

- [ ] El docente solo puede cargar notas en los cursos asignados.
- [ ] El periodo seleccionado condiciona la lista de calificaciones.
- [ ] El sistema valida que la calificación esté dentro de la escala permitida.
- [ ] La calificación guardada es visible de inmediato para el estudiante/familia.

### HU-04 Consulta de calificaciones

Como estudiante o familia, quiero ver las notas de mi hijo o las mías, para seguir el desempeño académico.

Criterios de aceptación:

- [ ] La consulta muestra solo calificaciones del usuario autenticado.
- [ ] Los datos personales de terceros no son visibles en ninguna vista.
- [ ] La información se presenta por curso y por periodo.

### HU-05 Tablón de comunicados

Como usuario del sistema, quiero ver las circulares y avisos oficiales, para estar informado de las novedades institucionales.

Criterios de aceptación:

- [ ] Los comunicados se publican con título, contenido y fecha.
- [ ] El contenido se filtra según el rol del usuario.
- [ ] Docentes y administración pueden publicar comunicados.

## Tareas Técnicas

### Configuración del proyecto

- [x] Inicializar el repositorio con Git.
- [x] Crear la estructura de documentación en la raíz y en `docs/`.
- [ ] Configurar el proyecto frontend con Vite y React.
- [ ] Configurar el proyecto backend con Node.js y Express.
- [ ] Definir el archivo `.env.example` con las variables requeridas.

### Autenticación y roles

- [ ] Implementar el endpoint de registro de usuarios con hash `bcrypt`.
- [ ] Implementar el endpoint de inicio de sesión con emisión de JWT.
- [ ] Crear middleware de autorización que valide el rol en cada ruta.
- [ ] Proteger las rutas administrativas frente a otros roles.

### Módulo académico

- [ ] Crear las tablas de cursos, calificaciones y relación con usuarios.
- [ ] Implementar el endpoint de carga de notas restringido a docentes.
- [ ] Implementar el endpoint de consulta de notas para estudiantes/familias.
- [ ] Validar el rango de calificaciones en la capa de backend.
- [ ] Implementar el registro de asistencia por curso y fecha.

### Tablón de comunicados

- [ ] Crear la tabla de comunicados con rol de destino opcional.
- [ ] Implementar el endpoint de publicación para administración y docentes.
- [ ] Implementar el endpoint de consulta filtrada por rol.

### Accesibilidad (RNF-01)

- [ ] Verificar contraste mínimo en todos los estados de la interfaz.
- [ ] Agregar etiquetas explícitas a todos los campos de formulario.
- [ ] Garantizar navegación completa por teclado.
- [ ] Probar la aplicación con lector de pantalla.

### Protección de datos (RNF-02)

- [ ] Ocultar datos personales de menores en todas las vistas.
- [ ] Confirmar que no existe contraseña en texto plano en el repositorio.
- [ ] Verificar que las variables sensibles no estén versionadas.
- [ ] Revisar que los hash de contraseña no se devuelvan en las respuestas.

### Control de versiones (RNF-03)

- [x] Mantener historial de commits desde el inicio de la implementación.
- [ ] Asociar cada commit a un cambio específico y probado.
- [ ] Emplear mensajes de commit bajo la convención Conventional Commits.
- [ ] Registrar versiones y correcciones en `CHANGELOG.md`.

## Matriz de Trazabilidad

| Historia de usuario | Requerimiento asociado |
| :--- | :--- |
| HU-01 Inicio de sesión por rol | RF-01, RF-05 |
| HU-02 Gestión de usuarios | RF-02 |
| HU-03 Registro de calificaciones | RF-03 |
| HU-04 Consulta de calificaciones | RF-03, RF-05 |
| HU-05 Tablón de comunicados | RF-04 |
| Accesibilidad | RNF-01 |
| Protección de datos | RNF-02 |
| Control de versiones | RNF-03 |

## Notas de Decisión

- Se prioriza la consulta de calificaciones por sobre la asistencia para el primer prototipo, porque es la información que las familias consultan con mayor frecuencia.
- El registro de asistencia se planifica como extensión del módulo académico y no bloquea la entrega inicial.
- La documentación acompaña cada fase de implementación para mantener la trazabilidad requerida.
