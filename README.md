# Cardan Studio

Monorepo de Cardan Studio con pnpm workspaces, Turborepo y Next.js App Router en TypeScript.

| Aplicación | Función | Puerto de desarrollo |
| --- | --- | --- |
| `apps/web` | Web comercial | [3000](http://localhost:3000) |
| `apps/studio` | Panel interno de captación y gestión de clientes | [3001](http://localhost:3001) |
| `apps/interviews` | Aplicación pública de formularios dinámicos | [3002](http://localhost:3002) |

## Desarrollo

Requisitos: Node.js 24 o superior y pnpm 12.23.0.

Desde la raíz, instala las dependencias y arranca las tres aplicaciones:

```bash
pnpm install
pnpm dev
```

Para arrancar una sola aplicación, filtra por su nombre de paquete:

```bash
pnpm --filter @cardan-studio/web dev
pnpm --filter @cardan-studio/studio dev
pnpm --filter @cardan-studio/interviews dev
```

## Compilación

Desde la raíz, compila las tres aplicaciones:

```bash
pnpm build
```
