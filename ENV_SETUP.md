# Environment Variables Setup

This guide will help you set up environment variables for the Revolus project.

## Quick Start

1. **Create `.env` file in `apps/api/` directory:**
   ```bash
   cd apps/api
   cp .env.example .env  # If .env.example exists
   # OR create manually
   ```

2. **Add the following variables to `apps/api/.env`:**

```env
# Database Configuration
DATABASE_URL=postgresql://revolus:password123@localhost:5432/revolus_db?schema=public

# API Configuration
PORT=3005
NODE_ENV=development

# Redis Configuration (for BullMQ - optional)
REDIS_HOST=localhost
REDIS_PORT=6379

# DataForSEO API (Optional - for visibility scanning)
DATAFORSEO_LOGIN=your_login_here
DATAFORSEO_PASSWORD=your_password_here
```

## Database Setup

### Using Docker Compose (Recommended)

1. Start PostgreSQL:
   ```bash
   docker-compose up -d postgres
   ```

2. The default connection string matches:
   ```
   postgresql://revolus:password123@localhost:5432/revolus_db?schema=public
   ```

### Manual PostgreSQL Setup

If you're using your own PostgreSQL instance, update `DATABASE_URL`:
```
DATABASE_URL=postgresql://username:password@host:port/database?schema=public
```

### Run Database Migrations

After setting up the database, run Prisma migrations:

```bash
cd packages/database
pnpm db:push
# OR
npx prisma migrate dev
```

## Testing the Connection

Run the test script to verify your database connection:

```bash
node test_prisma_connection.js
```

This will:
- ✅ Check if DATABASE_URL is set
- ✅ Test database connection
- ✅ Run sample queries
- ✅ Display current data

## Environment Variables Reference

| Variable | Required | Description | Default |
|----------|----------|-------------|---------|
| `DATABASE_URL` | ✅ Yes | PostgreSQL connection string | - |
| `PORT` | ❌ No | API server port | `3005` |
| `NODE_ENV` | ❌ No | Environment (development/production) | `development` |
| `REDIS_HOST` | ❌ No | Redis host for BullMQ | `localhost` |
| `REDIS_PORT` | ❌ No | Redis port for BullMQ | `6379` |
| `DATAFORSEO_LOGIN` | ❌ No | DataForSEO API login | - |
| `DATAFORSEO_PASSWORD` | ❌ No | DataForSEO API password | - |

## Security Notes

⚠️ **Important:**
- Never commit `.env` files to version control
- `.env` is already in `.gitignore`
- Use strong passwords in production
- Consider using environment variable management tools for production

## Troubleshooting

### "DATABASE_URL is not set" error
- Make sure `.env` file exists in `apps/api/` directory
- Check that `DATABASE_URL` is set correctly
- Restart the API server after creating/updating `.env`

### Connection refused errors
- Verify PostgreSQL is running: `docker-compose ps`
- Check if port 5432 is available
- Verify credentials in `DATABASE_URL` match your database setup

### Migration errors
- Make sure database exists
- Check user has proper permissions
- Run `npx prisma generate` to regenerate Prisma client













