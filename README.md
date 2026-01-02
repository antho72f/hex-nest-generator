# Hex Nest Generator
## ¿Qué hace este proyecto?
Genera, a partir de un `schema.prisma`, la estructura de un **módulo** siguiendo la **arquitectura hexagonal** para proyectos NestJS. El objetivo es acelerar la creación del **CRUD básico** (tablas + endpoints) y los artefactos necesarios: entidades, DTOs, puertos, servicios, repositorios (Prisma), controladores y módulos.

> Enfoque: **solo CRUD básico y tablas**. No se generan vistas, funciones de base de datos ni lógica de negocio avanzada — eso lo hace el desarrollador.

---

## Tecnologías
- Node.js
- NestJS
- Prisma (@prisma/client)
- PostgreSQL (Docker Compose)
- Swagger (`@nestjs/swagger`)

---

## Inicio rápido
1. Instalar dependencias:

```bash
npm install
```

2. Levantar DB (Postgres + pgAdmin):

```bash
docker-compose up -d
```

3. Ejecutar generador:

```bash
node generate-hexagonal-architecture/main.js
```

4. Arrancar API (desarrollo):

```bash
npm run start:dev
```

5. Abrir Swagger en `http://localhost:3000/api` (si está configurado).

---

## Estructura que genera por modelo
- `domain/entities` → entidad TypeScript con fábrica `create()`
- `application/dto` → `create`, `update`, `response`
- `application/ports` → interfaz de servicio
- `application/services` → implementación (checks básicos: existencia, unicidad)
- `domain/repositories` → interfaz
- `infrastructure/repositories/prisma` → implementación Prisma (CRUD)
- `infrastructure/http/dtos` → DTOs HTTP con validación y Swagger
- `infrastructure/controllers` → endpoints CRUD
- `infrastructure/<entity>.module.ts` → módulo Nest

---

## Ejemplo de salida (estructura)
```text
src/modules/
└─ usuarios/
   ├─ application/
   │  ├─ dto/
   │  │  ├ create-usuarios.dto.ts
   │  │  ├ usuarios-response.dto.ts
   │  │  └ update-usuarios.dto.ts
   │  ├─ ports/
   │  │  └ usuarios.service.ts
   │  └─ services/
   │     └ usuarios.service.impl.ts
   ├─ domain/
   │  ├─ entities/usuarios.entity.ts
   │  ├─ exceptions/usuarios.exceptions.ts
   │  └─ repositories/usuarios.repository.ts
   └─ infrastructure/
      ├─ controllers/usuarios.controller.ts
      ├─ http/dtos/
      └─ repositories/prisma/usuarios.prisma.repository.ts
```

---

## Ejemplo de fragmento (controller)
```ts
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Get()
  async findAll() { return this.usuariosService.getAllUsuarios(); }

  @Post()
  async create(@Body() dto: CreateUsuariosHttpDto) { return this.usuariosService.createUsuarios(dto); }
}
```

---

## Notas y decisiones
- El generador se centra en **CRUD básico** y tablas; la lógica empresarial compleja no se crea automáticamente.
- Excepciones de dominio: se generan como `Error` y se mapean en el filtro global a respuestas HTTP.
- Manejo de `Decimal`: el generador evita romper la compilación; el desarrollador puede ajustar tipado y convertidores si lo desea.
- `app.module.ts` se modifica automáticamente pero siempre se crea una copia de seguridad antes de editar.

---

## Recomendaciones futuras
- Añadir tests unitarios para `modelParser` y pruebas de integración para el generador.
- Agregar flags CLI (`--dry-run`, `--force`, `--minimal`).

---

**Autor:** Thony DEV • Herramienta para acelerar la creación de la base y el CRUD de APIs con NestJS + Prisma.
