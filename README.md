# Capacitor + Vite + Vue + Tailwind CSS + Drizzle ORM

A starter template for building cross-platform mobile applications using **Capacitor**, **Vue 3**, **Vite**, **Tailwind CSS**, and **Drizzle ORM**.

This template provides a starting point for developing Android applications with a modern frontend stack and local SQLite database support.

## Tech Stack

- **[Vue 3](https://vuejs.org/)** – Frontend framework.
- **[Vite](https://vite.dev/)** – Development server and build tool.
- **[TypeScript](https://www.typescriptlang.org/)** – Static type checking.
- **[Tailwind CSS](https://tailwindcss.com/)** – Utility-first CSS framework.
- **[Capacitor](https://capacitorjs.com/)** – Native runtime for building mobile applications.
- **[SQLite](https://www.sqlite.org/)** – Local relational database.
- **[Drizzle ORM](https://orm.drizzle.team/)** – TypeScript ORM for database queries and schema management.

## Features

- Vue 3 with Composition API.
- TypeScript support.
- Tailwind CSS integration.
- Capacitor Android integration.
- Local SQLite database.
- Drizzle ORM for type-safe database operations.
- Database schema and migration support.
- Vite development environment.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Android Studio (for Android development)

### Installation

Clone the repository:

```bash
git clone https://github.com/AymanAhmadKori/Capacitor-vite-vue-tailwind-drizzle-template.git
```

Navigate to the project directory:

```bash
cd Capacitor-vite-vue-tailwind-drizzle-template
```

Install dependencies:

```bash
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

### Build & Sync

Build the application, check TypeScript types, and sync the generated build with the Android project:

```bash
npm run sync
```

This script executes the following commands sequentially:

```bash
vue-tsc -b
vite build
cap sync android
```

### Android

Add the Android platform if it is not already configured:

```bash
npx cap add android
```

Open the Android project in Android Studio:

```bash
npx cap open android
```

## Database

This template uses SQLite for local data storage and Drizzle ORM for database operations.

You can define your database schema using Drizzle and manage schema changes through migrations.

Refer to the [Drizzle ORM documentation](https://orm.drizzle.team/) for more information.

## Project Status

This template is a starting point for developers. You can customize the architecture, add features, and extend it according to your application requirements.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.