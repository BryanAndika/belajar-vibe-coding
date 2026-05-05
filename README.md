# belajar-vibe-coding

Backend starter menggunakan **Bun** + **ElysiaJS** + **Drizzle ORM** + **MySQL**.

## Requirements
- Bun terinstall
- MySQL tersedia (local atau Docker)

## Setup
1. Copy env file:

Windows (CMD):

```bat
copy .env.example .env
```

macOS / Linux:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
bun install
```

## Run
Development (watch):

```bash
bun run dev
```

Health check:

Windows (CMD):

```bat
curl http://localhost:3000/health
```

macOS / Linux:

```bash
curl http://localhost:3000/health
```

## Database (Drizzle)
Generate migrations dari schema:

```bash
bun run db:generate
```

Jalankan migrations ke database:

```bash
bun run db:migrate
```
