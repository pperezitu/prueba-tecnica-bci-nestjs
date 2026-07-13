# Documentación de API - Prueba Técnica BCI NestJS BFF

## Tabla de Contenidos

1. [Información General](#información-general)
2. [Autenticación](#autenticación)
3. [Endpoints](#endpoints)
4. [Códigos de Estado HTTP](#códigos-de-estado-http)
5. [Ejemplos de Uso](#ejemplos-de-uso)
6. [Estructura de Respuestas](#estructura-de-respuestas)

## Información General

- **Base URL**: `http://localhost:3000`
- **Versión de API**: v1
- **Formato de respuesta**: JSON
- **CORS**: Habilitado (acepta solicitudes de cualquier origen)

## Autenticación

La API actual **no requiere autenticación**. Todos los endpoints son públicos.

## Endpoints

### 1. Obtener Todos los Elementos

**Descripción**: Retorna una lista de todos los elementos (personajes de One Piece) disponibles.

#### Solicitud

```
GET /api/v1/elements
```

**Método HTTP**: `GET`

**URL**: `/api/v1/elements`

**Parámetros**: Ninguno

**Headers recomendados**:
```
Content-Type: application/json
Accept: application/json
```

#### Respuesta Exitosa

**Status Code**: `200 OK`

**Body**:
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
        "description": "Hito Hito no Mi, Nika model, is a Mythical Zoan Demon Fruit that enables its user to transform into Nika, the \"God of the Sun\".",
        "type": "Zoan Mythique",
        "roman_name": "Hito Hito no Mi, Moderu: Nika"
      },
      "job": "Captain",
      "status": "vivant"
    },
    {
      "id": 2,
      "name": "Roronoa Zoro",
      "size": "181cm",
      "age": "21 ans",
      "bounty": "1.101.000.000",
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
      "job": "Right-hand man",
      "status": "living"
    }
  ],
  "count": 9
}
```

#### Estructura de Respuesta

**Campos principales**:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `success` | boolean | Indica si la solicitud fue exitosa |
| `data` | array | Array de elementos (personajes) |
| `count` | number | Número total de elementos retornados |

**Estructura de cada elemento**:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID único del personaje |
| `name` | string | Nombre del personaje |
| `size` | string | Altura del personaje (ej: "174cm") |
| `age` | string | Edad del personaje (ej: "19 ans") |
| `bounty` | string | Recompensa del personaje en Berris |
| `crew` | object | Información del equipo (crew) |
| `fruit` | object (opcional) | Información de la fruta del diablo si aplica |
| `job` | string | Rol/profesión del personaje |
| `status` | string | Estado del personaje ("vivant" o "living") |

**Estructura del crew**:

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID único del crew |
| `name` | string | Nombre del crew |
| `description` | string \| null | Descripción del crew |
| `status` | string | Estado del crew |
| `number` | string | Número de miembros |
| `roman_name` | string | Nombre romanizado del crew |
| `total_prime` | string | Recompensa total del crew |
| `is_yonko` | boolean | Si es un Yonko (emperador) |

**Estructura de la fruta** (opcional):

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | number | ID único de la fruta |
| `name` | string | Nombre de la fruta |
| `description` | string | Descripción de la fruta |
| `type` | string | Tipo de fruta ("Paramecia", "Zoan", "Logia", etc.) |
| `roman_name` | string | Nombre romanizado |
| `filename` | string (opcional) | URL de la imagen de la fruta |

## Códigos de Estado HTTP

| Código | Descripción |
|--------|-------------|
| `200 OK` | Solicitud exitosa |
| `400 Bad Request` | Solicitud inválida |
| `404 Not Found` | Recurso no encontrado |
| `500 Internal Server Error` | Error interno del servidor |

## Ejemplos de Uso

### cURL

**Obtener todos los elementos**:
```bash
curl -X GET http://localhost:3000/api/v1/elements \
  -H "Content-Type: application/json" \
  -H "Accept: application/json"
```

**Con output formateado**:
```bash
curl -X GET http://localhost:3000/api/v1/elements | jq .
```

### JavaScript (Fetch API)

```javascript
async function getAllElements() {
  try {
    const response = await fetch('http://localhost:3000/api/v1/elements', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Elementos:', data);
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

getAllElements();
```

### JavaScript (Axios)

```javascript
const axios = require('axios');

async function getAllElements() {
  try {
    const response = await axios.get('http://localhost:3000/api/v1/elements');
    console.log('Elementos:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

getAllElements();
```

### Python

```python
import requests
import json

def get_all_elements():
    try:
        response = requests.get('http://localhost:3000/api/v1/elements')
        response.raise_for_status()  # Raise an error for bad status codes
        data = response.json()
        print(json.dumps(data, indent=2))
        return data
    except requests.exceptions.RequestException as error:
        print(f'Error: {error}')

if __name__ == '__main__':
    get_all_elements()
```

### Postman

1. **Crear nueva solicitud**:
   - Método: `GET`
   - URL: `http://localhost:3000/api/v1/elements`

2. **Headers** (opcional):
   - `Content-Type`: `application/json`
   - `Accept`: `application/json`

3. **Click en "Send"**

### Thunder Client (VS Code Extension)

1. **Crear nueva solicitud**:
   - Método: `GET`
   - URL: `http://localhost:3000/api/v1/elements`

2. **Click en "Send"**

## Estructura de Respuestas

### Respuesta Exitosa

```json
{
  "success": true,
  "data": [...],
  "count": 9
}
```

### Posibles Respuestas de Error

**Error 404 (No encontrado)**:
```json
{
  "success": false,
  "message": "Ruta no encontrada"
}
```

**Error 500 (Error interno del servidor)**:
```json
{
  "success": false,
  "message": "Error al obtener los elementos"
}
```

## Notas Importantes

- Los datos retornados son **simulados** y no provienen de una base de datos real.
- En una implementación de producción, estos datos deberían venir de una base de datos.
- CORS está habilitado, permitiendo solicitudes desde cualquier origen.
- No hay límite de tasa (rate limiting) implementado actualmente.
- No se requiere autenticación para acceder a los endpoints.

## Datos de Prueba

El endpoint retorna una lista de 9 personajes de One Piece:

1. Monkey D Luffy
2. Roronoa Zoro
3. Nami
4. Usopp
5. Sanji
6. Tony-Tony Chopper
7. Nico Robin
8. Franky
9. Brook

Cada personaje tiene información detallada incluyendo su crew, fruta del diablo (si aplica), rol y estado.

---

**Versión de Documentación**: 1.0.0  
**Última actualización**: 2026-07-13  
**Autor**: Pedro Perez Iturriaga  
Co-Authored-By: Oz <oz-agent@warp.dev>
