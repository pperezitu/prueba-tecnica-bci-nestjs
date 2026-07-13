# Prueba Técnica BCI - NestJS BFF

## Descripción

Este proyecto implementa un **Backend for Frontend (BFF)** construido con **NestJS** que expone un endpoint migrado desde una arquitectura **Express**. La aplicación retorna una lista de elementos simulados (personajes de One Piece) en formato JSON estructurado.

## Cambios Principales vs Express

### Arquitectura
| Aspecto | Express | NestJS |
|--------|---------|--------|
| **Estructura** | Rutas simples (routes/controllers) | Módulos organizados |
| **Controladores** | Funciones middleware | Clases con decoradores |
| **Validación** | Manual con validadores | DTOs con tipos TypeScript |
| **Inyección de dependencias** | No nativa | Integrada |
| **Tipos** | JavaScript con comentarios | TypeScript strict mode |
| **CORS** | `app.use(cors())` | `app.enableCors()` en main.ts |
| **Estructura de carpetas** | Flat (`routes/`, `controllers/`) | Modular (`modules/[nombre]/`) |

## Requisitos

- **Node.js**: v18+ (recomendado v21.0.0+)
- **npm**: v8+
- **NestJS CLI**: `npm install -g @nestjs/cli` (opcional pero recomendado)

## Instalación

```bash
# Clonar el repositorio (si aplica)
git clone <repo-url>
cd prueba-tecnica-bci-nestjs

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

## Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
NODE_ENV=development
```

Ver `.env.example` para más detalles.

## Ejecución

### Modo Desarrollo
```bash
npm run start:dev
```

El servidor se ejecutará en `http://localhost:3000`

### Modo Producción
```bash
npm run build
npm run start:prod
```

### Modo Debug
```bash
npm run start:debug
```

## Pruebas

```bash
# Pruebas unitarias
npm run test

# Pruebas en modo watch
npm run test:watch

# Cobertura de pruebas
npm run test:cov

# Pruebas e2e
npm run test:e2e
```

## Linting y Formato

```bash
# Ejecutar linting con fixes automáticos
npm run lint

# Formatear código
npm run format
```

## Endpoints

### GET /api/v1/elements

Obtiene todos los elementos (personajes de One Piece) disponibles.

**Respuesta exitosa (200 OK):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Monkey D Luffy",
      "size": "174cm",
      "age": "19 ans",
      "bounty": "3.000.000.000",
      "crew": {
        "id": 1,
        "name": "The Chapeau de Paille crew",
        "description": null,
        "status": "assets",
        "number": "10",
        "roman_name": "Mugiwara no Ichimi",
        "total_prime": "3.161.000.100",
        "is_yonko": true
      },
      "fruit": {
        "id": 196,
        "name": "Hito Hito no Mi, Nika model",
        "description": "...",
        "type": "Zoan Mythique",
        "roman_name": "Hito Hito no Mi, Moderu: Nika"
      },
      "job": "Captain",
      "status": "vivant"
    }
    // ... más elementos
  ],
  "count": 9
}
```

## Estructura del Proyecto

```
src/
├── app.controller.ts          # Controlador principal
├── app.module.ts              # Módulo raíz (importa ElementsModule)
├── app.service.ts             # Servicio principal
├── main.ts                     # Punto de entrada (CORS configurado)
└── modules/
    └── elements/
        ├── dtos/
        │   └── element.dto.ts  # DTOs y tipos
        ├── elements.controller.ts   # Controlador de elementos
        ├── elements.service.ts      # Lógica de negocio
        └── elements.module.ts       # Módulo registrado
test/                          # Tests unitarios y e2e
.env                           # Variables de entorno (local)
.env.example                   # Plantilla de variables
package.json                   # Dependencias del proyecto
tsconfig.json                  # Configuración TypeScript
```

## Documentación Completa

Para documentación detallada de los endpoints, ver [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

## Recursos Útiles

- [Documentación NestJS](https://docs.nestjs.com)
- [Discord NestJS](https://discord.gg/G7Qnnhy)
- [Videos de NestJS](https://courses.nestjs.com/)

## Licencia

UNLICENSED

## Autor

Pedro Perez Iturriaga
Co-Authored-By: Oz <oz-agent@warp.dev>
