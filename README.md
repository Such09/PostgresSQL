# PostgresSQL

A small Node.js API that demonstrates PostgreSQL CRUD operations with Express and Prisma.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** PostgreSQL
- **ORM:** Prisma 7
- **Database adapter:** Prisma Neon adapter
- **Configuration:** dotenv
- **Languages:** JavaScript and TypeScript

## Project Structure

```text
.
├── app.js                         # Express app and middleware
├── index.js                       # Server entry point
├── prisma7.config.ts              # Prisma datasource configuration
├── package.json                   # Dependencies and scripts
└── src
    ├── router.js                  # API route definitions
    ├── config
    │   └── prismaConnection.js    # Prisma and Neon setup
    └── controller
        └── CRUD.js                # User CRUD handlers
```

## Prerequisites

- Node.js
- npm
- A PostgreSQL database connection string

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:DATABASE
PORT=4000
```

`DATABASE_URL` is required by the Prisma Neon adapter. `PORT` is optional and defaults to `4000`.

3. Start the development server:

```bash
npm test
```

The project currently maps the `test` script to `nodemon -r dotenv/config index.js`.

## API Routes

All routes are mounted under `/prizma`.

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/prizma/create` | Create a user |
| `GET` | `/prizma/fetch` | Fetch all users |
| `PATCH` | `/prizma/update` | Update a user's name |

### Create a user

```bash
curl -X POST http://localhost:4000/prizma/create \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"secret"}'
```

### Fetch users

```bash
curl http://localhost:4000/prizma/fetch
```

### Update a user

```bash
curl -X PATCH http://localhost:4000/prizma/update \
  -H "Content-Type: application/json" \
  -d '{"id":1,"name":"Janet"}'
```

## Notes

- Prisma schema and generated client paths referenced by the configuration are not currently present in the visible repository tree.
- The delete controller exists but is not exposed by `src/router.js`.
- There is no separate automated test suite in the current repository.
