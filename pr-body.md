## Summary
- Initialize Bun project and dependencies (Elysia, Drizzle ORM, mysql2)
- Add `/health` endpoint and basic route structure
- Add Drizzle config + example schema and migration scripts
- Add README, `.env.example`, and `.gitignore`

## Test plan
- bun install
- bun run dev (then GET /health)
- bun run db:generate

