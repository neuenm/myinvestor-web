## Getting Started

Install dependencies:

```bash
npm i
```

Setup .env file with:

```bash
NEXT_PUBLIC_API_URL="http://localhost:3000"
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) with your browser to see the result.

## Decisiones técnicas tomadas:

- El proyecto esta desarrollado en NextJS v15 con TypeScript.

- Rutas:
  App Router.

- Requests:
  fetch nativo para server components + react-query para client components

- Formularios:
  React Hook Form + Yup para validacion de datos

- Estilos y UI:
  Tailwind

- Testing:
  Jest + RTL.

## Arquitectura:

app/: Páginas y rutas (App Router)

components/: Componentes reutilizables organizados por dominio

services/: Lógica de negocio y llamadas a API

lib/: Utilidades

## Funcionalidades implementadas:

- Listado de fondos de inversion con paginacion
- Listado de portfolio
- Compra de fondos, con validacion de formulario y conversion automatica entre monto/unidades y viceverza.

## Qué mejorarías si tuvieras más tiempo:

- Conversion de divisas (hay fondos en diferentes divisas)
- Graficos
- Mas tests
- Libreria de iconos
- Errores mas amigables (toast)
- Filtros y búsqueda
