# Una feature de principio a fin con Codex

**Ejemplo:** archivar una nota y recuperarla después. Sustituye `42` por el número real de tu incidencia. Los bloques de terminal se ejecutan en tu shell. Los mensajes en cita se pegan dentro de Codex.

**Tú decides** el resultado (Intent), el diseño si lo solicitas y cuándo integrar o desplegar. **Codex prepara** la especificación (Spec), el plan, las pruebas y la implementación. Puedes pedir una pausa en el Spec.

## 1. Abre la incidencia y prepara una carpeta independiente

Parte de un proyecto ya [configurado](../README.md), con Docker abierto. En la raíz del repositorio principal, inicia `codex` y pídele lo siguiente.

> Busca si ya existe una incidencia para archivar y restaurar notas. Si falta, créala en GitHub. Añádela al tablero configurado sin duplicarla y dime su número.

Si falta el tablero o el permiso, consulta [GitHub Projects](agents/issue-tracker.md). Con el número en mano, vuelve a la terminal. Comprueba que estás en `main` y que no tienes cambios pendientes antes de actualizar.

```bash
git status -sb
git worktree list
git pull --ff-only origin main
git worktree add -b feat/42-archivar ../notas-42 main
cd ../notas-42
npm ci
codex
```

Para otra feature, abre otra terminal desde el repositorio principal y cambia la rama y la carpeta. Cada worktree (copia de trabajo) tiene sus propios puertos y bases locales. Evita copiar archivos de entorno entre carpetas.

## 2. Define el resultado y aprueba el Intent

> $grill-with-docs Trabajemos en la incidencia #42. Quiero archivar una nota sin perderla y restaurarla después. Aclara las dudas, prepara el Intent y espera mi aprobación.

Lee el documento en [docs/intent](intent/). Comprueba qué cambia, qué queda fuera y cómo sabrás que funciona. Elige **una** respuesta.

| Si quieres… | Responde en Codex |
| --- | --- |
| Ver un prototipo | «Apruebo el Intent. Quiero revisar el diseño antes del Spec». |
| Usar un diseño existente | «Apruebo el Intent. Usa el diseño adjunto y espera mi aprobación visual». |
| Avanzar sin prototipo | «Apruebo el Intent. Omite el diseño y continúa». |

Para leer la especificación completa, añade «Detente después del Spec». Los cambios sin interfaz omiten el diseño automáticamente.

## 3. Si pediste diseño, pruébalo

Abre el enlace local que te da `$ui-design`. Prueba archivar y restaurar con datos ficticios. Revisa móvil y escritorio. Las versiones quedan en [docs/designs](designs/).

> Al archivar la última nota quiero ver un enlace a Archivadas. Muéstrame la nueva versión.

Cuando estés conforme, indica la versión que viste.

> Apruebo el diseño v2. Continúa con el Spec y la implementación.

## 4. Deja trabajar a Codex y revisa el resultado

Codex resume el [Spec](specs/), escribe el [plan](plans/) y desarrolla con pruebas. Si cambia el resultado acordado, vuelve al Intent. Para revisar el resultado en tu navegador, pide la URL activa de este worktree. `npm run info` muestra la última URL registrada.

> Comprueba que al archivar una nota desaparece de la lista activa, persiste al recargar y vuelve al restaurarla. Verifica que otra cuenta no pueda consultarla. Muéstrame la evidencia y cualquier prueba pendiente.

Codex debe detener el servidor de desarrollo de esta carpeta antes de las pruebas de extremo a extremo y la compilación. Comprueba que pasaron `npm run check`, `npm run test:e2e` y `npm run build`. Para cambios visuales, pide también `$browser-check` con la [extensión conectada](../README.md#navegador). Si falta la conexión, la revisión manual queda pendiente.

**¿Lo dejas para mañana?** Pide `$handoff` antes de cerrar. Al volver, ejecuta `codex` en la misma carpeta y escribe «Retoma #42 desde el último punto guardado. Revisa la rama, los documentos y las aprobaciones pendientes». Si caducó la vista previa, pide `$ui-design` para volver a abrirla.

## 5. Revisa, integra y cierra

> $code-review Revisa #42 contra main y los criterios del Spec. Informa de fallos y pruebas pendientes.

Resuelve los hallazgos y repite las pruebas afectadas. Luego autoriza la publicación de la rama y la solicitud de integración (PR).

> Guarda los cambios de #42 en un commit, sube la rama y abre una PR hacia main con $pr, evidencia y Closes #42. No la fusiones todavía.

Revisa la PR y los resultados de GitHub Actions. Cuando estén en verde y aceptes el resultado, pide «Fusiona la PR de #42 y verifica que se cerró la incidencia y que el tablero refleja el cierre». El despliegue en [Render](../README.md#publicación-opcional) requiere una autorización aparte.

## 6. Retira el worktree después de la fusión

Cierra Codex y detén el servidor de esta feature. Desde la carpeta de la feature, comprueba que `git status --short` no muestra cambios. Si hay trabajo pendiente, consérvalo antes de continuar.

```bash
git status --short
npm run db:stop
```

Desde la raíz del repositorio principal, en `main`, ejecuta lo siguiente.

```bash
git pull --ff-only origin main
git worktree remove ../notas-42
git worktree list
```

Esto conserva los volúmenes locales de PostgreSQL. Si Git rechaza la limpieza, revisa el motivo antes de borrar nada.
