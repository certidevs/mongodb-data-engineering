# Módulo 09. Seguridad y producción

| Lección | Carpeta |
|---|---|
| Autenticación en MongoDB | [`01-autenticacion`](01-autenticacion/) |
| Autorización y RBAC en MongoDB | [`02-autorizacion-rbac`](02-autorizacion-rbac/) |
| TLS, cifrado en reposo y auditoría en MongoDB | [`03-tls-cifrado-auditoria`](03-tls-cifrado-auditoria/) |
| Cifrado de campos en el cliente | [`04-cifrado-de-campos`](04-cifrado-de-campos/) |
| Copias de seguridad y restauración | [`05-backup-restore`](05-backup-restore/) |
| Monitorización de MongoDB en producción | [`06-monitorizacion`](06-monitorizacion/) |
| Versiones y actualización | [`07-versiones-actualizacion`](07-versiones-actualizacion/) |

Antes de ejecutar nada, desde la carpeta del repositorio:

```bash
uv sync
uv run python datos/descargar.py
docker compose up -d --wait
docker compose exec mongodb mongosh --quiet --file /datos/cargar.js
```

La explicación de cada lección está en el curso. Además de las lecciones,
esta carpeta tiene `practicas/`: prácticas nuevas para rellenar, con su solución en `practicas/soluciones/`.
Cuando un módulo tiene sintaxis que pesa, también tiene su `chuleta.md`.
