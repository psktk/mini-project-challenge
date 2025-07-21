# Backend with PostgreSQL Database

This directory contains the Docker Compose configuration for running the loan application backend with a PostgreSQL database.

## Quick Start

1. **Start the services:**

   ```bash
   docker-compose up -d
   ```

2. **Stop the services:**

   ```bash
   docker-compose down
   ```

3. **Stop and remove volumes (clean restart):**
   ```bash
   docker-compose down -v
   ```

## Services

### PostgreSQL Database

- **Container Name:** `loan_app_postgres`
- **Port:** `30050` (maps to container port 5432)
- **Database:** `loan_app`
- **Username:** `loan_user`
- **Password:** `loan_password`

### Backend API

- **Container Name:** `loan_app_backend`
- **Port:** `30090` (maps to container port 8080)
- **Health Check:** `http://localhost:30090/health`

## Database Schema

The database includes a `loans` table with the following structure:

- `id` (Primary Key)
- `application_id` (Unique identifier for each loan application)
- `full_name`
- `monthly_income`
- `loan_amount`
- `loan_purpose`
- `age`
- `phone_number`
- `email`
- `eligible` (Boolean indicating loan approval status)
- `reason` (Approval/rejection reason)
- `created_at` / `updated_at` (Timestamps)

## Environment Variables

The following environment variables are configured for the backend:

- `DB_HOST=postgres`
- `DB_PORT=5432`
- `DB_NAME=loan_app`
- `DB_USER=loan_user`
- `DB_PASSWORD=loan_password`
- `DB_SSLMODE=disable`

## Development

### Accessing the Database

You can connect to the PostgreSQL database using any PostgreSQL client:

```bash
# Using psql
docker-compose exec postgres psql -U loan_user -d loan_app

# Or connect from host machine (if psql is installed)
psql -h localhost -p 30050 -U loan_user -d loan_app
```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f postgres
docker-compose logs -f backend
```

### Rebuilding the Backend

```bash
docker-compose up --build backend
```

### Rebuilding PostgreSQL (Schema Changes)

When you modify the database schema in `init.sql`, you need to recreate the PostgreSQL container and volumes:

#### Option 1: Complete Reset (Recommended for Development)

```bash
# Stop all services and remove volumes
docker-compose down -v

# Remove the PostgreSQL container if it exists
docker-compose rm -f postgres

# Start services again (will recreate database with new schema)
docker-compose up -d
```

#### Option 2: Rebuild Only PostgreSQL

```bash
# Stop services
docker-compose down

# Remove PostgreSQL volume specifically
docker volume rm backend_postgres_data

# Start services again
docker-compose up -d
```

#### Option 3: Manual Database Reset

```bash
# Connect to the running PostgreSQL container
docker-compose exec postgres psql -U loan_user -d loan_app

# Drop and recreate the database (inside psql)
DROP DATABASE IF EXISTS loan_app;
CREATE DATABASE loan_app;
\q

# Restart PostgreSQL to re-run init.sql
docker-compose restart postgres
```

#### Option 4: Apply Schema Changes Manually

```bash
# If you want to keep existing data and apply incremental changes
docker-compose exec postgres psql -U loan_user -d loan_app -f /docker-entrypoint-initdb.d/init.sql
```

**Note:** The init.sql script only runs when the database is first created. For schema changes, you'll need to either reset the database or apply changes manually.

## Production Considerations

For production deployment, consider:

1. **Security:**

   - Change default passwords
   - Use environment files for sensitive data
   - Enable SSL/TLS for database connections

2. **Performance:**

   - Configure PostgreSQL settings for your workload
   - Set up proper resource limits
   - Use persistent volumes for data

3. **Monitoring:**
   - Add logging and monitoring containers
   - Configure health checks
   - Set up backup strategies
