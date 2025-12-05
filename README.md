# Sistema de Reserva de Citas Medicas

Sistema simple de gestion de citas medicas con API REST y frontend.

## Requisitos

- Node.js (version 18 o superior)
- npm

## Instalacion

1. Instalar dependencias:
```bash
npm install
```

2. Instalar navegadores de Playwright:
```bash
npx playwright install
```

## Ejecucion

### Iniciar el servidor
```bash
npm start
```

El servidor estara disponible en http://localhost:3000

### Modo desarrollo
```bash
npm run dev
```

## Ejecutar Pruebas E2E

```bash
npm test
```

Para ver las pruebas ejecutandose en el navegador:
```bash
npm run test:headed
```

## Estructura del Proyecto

```
ReservaCitas/
├── server.js              # API REST y servidor
├── public/                # Frontend
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── tests/                 # Pruebas E2E
│   └── citas.spec.js
├── .github/workflows/     # GitHub Actions
│   └── tests.yml
├── playwright.config.js   # Configuracion de Playwright
├── CASOS_PRUEBA.md       # Documentacion de casos de prueba
└── package.json
```

## Funcionalidades

### API REST
- POST /api/pacientes - Registrar paciente
- GET /api/pacientes - Listar pacientes
- GET /api/doctores - Listar doctores
- POST /api/citas - Crear cita
- GET /api/citas - Listar citas activas
- DELETE /api/citas/:id - Cancelar cita

### Frontend
- Formulario de registro de pacientes
- Formulario de agendamiento de citas
- Lista de citas agendadas
- Cancelacion de citas

## Validaciones Implementadas

- Email con formato valido
- Telefono de 10 digitos
- No solapamiento de horarios por doctor
- Campos obligatorios
- Email unico por paciente

## CI/CD

El proyecto incluye un workflow de GitHub Actions que ejecuta automaticamente las pruebas E2E en cada push o pull request.
