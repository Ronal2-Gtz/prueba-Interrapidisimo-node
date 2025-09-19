# School Backend

Este es un backend simple para un sistema escolar desarrollado con **Node.js**, **Express**, **TypeScript** y **MySQL**.

## 🚀 Características
- API REST para gestión de estudiantes y materias.
- Asignación de materias a estudiantes.
- Integración con MySQL utilizando docker-compose.
- Estructura modular con rutas y controladores.

## 📂 Estructura del proyecto
```
.
├── src
│   ├── index.ts          # Punto de entrada
│   ├── routes            # Rutas de la API
│   │   ├── students.ts
│   │   └── subjects.ts
│   ├── controllers       # Controladores
│   └── ...
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

## 🛠️ Requisitos
- Node.js v18+
- Docker y Docker Compose

## ⚙️ Configuración

1. Clonar el repositorio:
   ```bash
   git clone <url-del-repo>
   cd school-backend
   ```

2. Crear archivo **.env** en la raíz del proyecto:
   ```env
   DB_HOST=mysql
   DB_USER=root
   DB_PASSWORD=example
   DB_NAME=schooldb
   DB_PORT=3306
   ```

3. Levantar los contenedores con Docker Compose:
   ```bash
   docker-compose up --build
   ```

4. La API estará disponible en:
   ```
   http://localhost:8080
   ```

## 📌 Endpoints principales

### Estudiantes
- `GET /students` → Listar estudiantes
- `POST /students` → Crear estudiante
- `POST /students/:id/subjects` → Asignar materias a un estudiante

### Materias
- `GET /subjects` → Listar materias
- `GET /subjects/:id/students` → Listar estudiantes de una materia

## 📦 Scripts disponibles
- `npm run dev` → Iniciar en modo desarrollo con ts-node-dev.
- `npm run build` → Compilar TypeScript a JavaScript en carpeta `dist`.
- `npm start` → Ejecutar la versión compilada.

## 🐳 Docker
El proyecto está preparado para ejecutarse con Docker:
- **mysql** → Base de datos MySQL con datos persistentes.
- **app** → Backend Node.js en modo desarrollo.

## 📝 Licencia
Este proyecto se distribuye bajo la licencia MIT.
