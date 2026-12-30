# Software Dynamic Project Template

An AI-assisted Next.js template covering the full software development life cycle (SDLC). Start with requirements and optional UI design, turn specifications into implementation plans, then test, review and deploy. Health checks, database migrations and rollback guidance support ongoing maintenance.

[MIT License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)

Base para productos personales con Next.js 16, TypeScript, Tailwind 4, shadcn/ui, PostgreSQL, Drizzle, Better Auth y Codex. La pantalla de notas privadas muestra el flujo completo y se puede reemplazar.

## Primera ejecución en macOS
Usa Node 24.10 o posterior de la serie 24, npm, Git y Docker Desktop abierto. Descomprime, entra en la carpeta y ejecuta los tres primeros comandos solo si todavía no es un repositorio.

```sh
git init -b main
git add .
git commit -m "chore: initialize Software Dynamic template"
npm ci
npx playwright install chromium
npm run check
npm run test:e2e
npm run dev
```

Abre la URL que imprime el comando. Crea una cuenta local con correo ficticio y contraseña de prueba. No requiere claves de Google. Al reiniciar el servidor vuelve a entrar. Los datos permanecen en el volumen. Detén dev con Ctrl+C antes de E2E o build en esa carpeta porque comparten el directorio de Next. Ejecuta npm run db:stop al terminar para detener los dos contenedores del directorio sin borrar datos.

## Codex
Instala Codex CLI con npm install -g @openai/codex y ejecuta codex login con ChatGPT. Abre codex desde la raíz. Confía en el proyecto solo después de revisar .codex y scripts. Comprueba /skills, /mcp y /hooks. Si el entorno bloquea Docker, inicia npm run dev desde tu terminal. No desactives globalmente los permisos.
Invoca $setup-project para personalizar un producto. Ejemplo de primer mensaje:

> $grill-with-docs Quiero poder archivar una nota y recuperarla después. Prepara el intent para que lo revise.

## Diseño opcional antes del Spec

Al revisar el Intent de un cambio visible puedes elegir una de estas respuestas.

- «Apruebo el Intent. Quiero revisar el diseño». Codex ejecuta `$ui-design` y te pasa un enlace local del worktree. Prueba el flujo con datos ficticios, pide ajustes o responde «Apruebo el diseño v1» indicando la versión que viste.
- «Apruebo el Intent. Omite el diseño». Codex pasa directamente al Spec. Los cambios sin interfaz siguen este camino automáticamente.

Puedes aportar un diseño existente. Si solicitas revisión, Codex debe esperar tu aprobación de la versión vigente antes del Spec. El prototipo, las capturas y las decisiones se guardan en `docs/designs/<clave>/`. La URL es temporal. Para retomarlo pide «$ui-design vuelve a mostrarme la última versión de <clave>». La revisión final del navegador compara el resultado con el diseño aprobado.

Estas pausas dependen de las instrucciones del agente. Tras resolver el diseño, el agente crea spec, plan y pruebas sin pausas rutinarias. Para revisar una spec concreta, pide que se detenga en ella. Al retomar una tarea, menciona la clave o la incidencia y usa $handoff al cerrar. Consulta AGENTS.md. Los hooks previenen algunos errores comunes, no sustituyen permisos ni protección del servidor.

## Dos funcionalidades simultáneas
Desde la raíz, abre una terminal por línea de trabajo. Estos comandos crean ramas con nombre y directorios hermanos.

```sh
git worktree add -b feat/archive ../sd-archive main
git worktree add -b feat/search ../sd-search main
```

En otra terminal entra en ../sd-archive y ejecuta npm ci y después codex. Repite en ../sd-search. También puedes usar codex --worktree con una versión compatible y ejecutar npm ci dentro del nuevo directorio. Cada copia necesita las dependencias. Si preparaste documentos antes de crear ramas, incluye su commit en la base o llévalos a la rama correspondiente.
Cada ruta tiene base de desarrollo y base de pruebas separadas. Docker selecciona el puerto de PostgreSQL y Node solicita un puerto libre para la web. npm run info muestra la última URL de desarrollo. Si otro proceso toma el puerto durante el arranque, reinicia el comando.
Antes de retirar un worktree ejecuta npm run db:stop dentro de él. Conserva sus volúmenes mientras necesites sus datos. En máquinas sin Docker, SD_DEV_DATABASE_URL y SD_E2E_DATABASE_URL admiten conexiones PostgreSQL en 127.0.0.1, sin parámetros; asigna bases únicas y termina el nombre de la base de pruebas en _e2e. En este modo tú gestionas el aislamiento y el apagado.

## Navegador
Las pruebas Playwright son automáticas. Para la segunda revisión instala [Playwright MCP Bridge](https://github.com/microsoft/playwright-mcp/tree/main/packages/extension) en un perfil separado de Chrome o Edge. Abre el navegador, inicia Codex en la raíz tras npm ci, confirma browser_review en /mcp y usa $browser-check. Acepta la conexión solo en el perfil de pruebas. No guardes tokens de extensión en el repositorio. La prueba manual necesita tu navegador conectado.

## Cambios de esquema
Edita features/<dominio>/schema.ts. Ejecuta npm run db:generate y revisa SQL y metadatos en drizzle/. npm run dev y npm run test:e2e aplican las migraciones locales. Integra de una en una las ramas que alteran el esquema. Actualiza la segunda desde main antes de generar su migración definitiva. Si ya aplicaste una versión provisional en local, valida la definitiva en una base nueva. No borres migraciones publicadas.
GitHub Actions verifica tipos, Biome, Vitest, historial de migraciones, Playwright y compilación. Consulta docs/agents/issue-tracker.md para vincular GitHub Projects con gh. El comando board añade una incidencia existente. No crea un tablero ni cambia su configuración.

## Publicación opcional
1. Usa nombres únicos en render.yml y actualiza la referencia fromDatabase. El Blueprint define un servicio y una base PostgreSQL 17 de pago en Ohio. Revisa precio y región antes de crear recursos.
2. Crea un cliente web de Google OAuth. Registra https://TU-DOMINIO/api/auth/callback/google como redirección exacta. Configura la pantalla de consentimiento y usuarios de prueba si procede. El acceso de producción permite a cualquier cuenta admitida por la aplicación de Google entrar en su propio espacio. Añade reglas de acceso antes de usarlo como intranet.
3. En Render crea un Blueprint desde el repositorio y pon render.yml en Blueprint Path. Introduce GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET en Render. El secreto de Better Auth se genera allí. Se usa RENDER_EXTERNAL_URL salvo que definas BETTER_AUTH_URL con tu dominio HTTPS. Ajusta el callback si cambia la URL.
4. Revisa el primer despliegue, /api/health y el inicio y cierre de sesión. Las siguientes publicaciones son manuales desde main. El paso previo aplica migraciones. Usa migraciones aditivas que permitan volver al código previo. Al revertir una versión no se deshacen automáticamente los cambios de datos.

No subas secretos, cookies ni datos reales. Las licencias de terceros están en THIRD_PARTY_NOTICES.md.
