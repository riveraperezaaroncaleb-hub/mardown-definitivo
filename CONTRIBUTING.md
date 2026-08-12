# Guía de Contribución

Gracias por colaborar con el proyecto Intranet Escolar. Este documento define los flujos de trabajo, las políticas de ramas, los commits y las Pull Requests que debe seguir todo colaborador.

## Flujo de Trabajo

1. Crea una rama a partir de `develop` para cada tarea.
2. Realiza cambios pequeños y verificables.
3. Ejecuta las pruebas y el lint antes de cada commit.
4. Abre una Pull Request hacia `develop` cuando la tarea esté completa.
5. Solicita revisión de al menos un colaborador.

## Política de Ramas

- `main` - Rama de producción. Contiene únicamente versiones estables y probadas.
- `develop` - Rama de integración. Recibe los cambios de las ramas de características.
- `feature/*` - Rama para una nueva funcionalidad. Ejemplo: `feature/modulo-notas`.
- `fix/*` - Rama para corrección de errores. Ejemplo: `fix/contraste-accesibilidad`.
- `docs/*` - Rama para actualizaciones de documentación. Ejemplo: `docs/readme`.

## Convención de Commits

Los mensajes de commit siguen la convención Conventional Commits.

```text
<tipo>(<alcance>): <descripcion>
```

Tipos permitidos:

- `feat` - Nueva funcionalidad.
- `fix` - Corrección de un error.
- `docs` - Cambios en documentación.
- `style` - Cambios de formato que no afectan el código.
- `refactor` - Cambios internos sin alterar comportamiento.
- `test` - Adición o modificación de pruebas.

### Ejemplos

```bash
feat(auth): agrega inicio de sesión por rol

fix(notas): corrige cálculo de promedio en periodo bimensual

docs(readme): actualiza guía de instalación
```

## Criterios para un Commit Válido

- [x] Cada commit se asocia a un cambio específico y probado.
- [x] El mensaje describe la intención del cambio, no el mecanismo.
- [x] No se incluyen archivos generados ni secretos.
- [x] Las pruebas pasan antes de confirmar el commit.

## Pull Requests

### Plantilla de Pull Request

```markdown
## Descripción

Resumen del cambio realizado.

## Tipo de cambio

- [ ] Nueva funcionalidad
- [ ] Corrección de errores
- [ ] Documentación
- [ ] Refactor

## Cómo probar

1. Ejecutar `npm run dev`.
2. Ingresar con el rol correspondiente.
3. Verificar el flujo modificado.

## Checklist

- [ ] Pruebas ejecutadas correctamente.
- [ ] Lint sin errores.
- [ ] Documentación actualizada si corresponde.
```

### Reglas de Revisión

- La rama debe estar actualizada con `develop`.
- Los conflictos deben resolverse antes de la revisión.
- Toda aprobación requiere al menos una revisión positiva.
- No se permite el merge directo a `main`.

## Reporte de Errores

1. Verifica que el problema no esté reportado previamente.
2. Describe el paso a paso para reproducirlo.
3. Incluye el entorno, la versión y las capturas de pantalla.
4. Propón una solución si es posible.
seef