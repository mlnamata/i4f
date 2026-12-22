#!/usr/bin/env bash
# Zkusí migraci a testy v prázdné databázi. Připojení určuje PGHOST, PGUSER a PGPASSWORD.
set -euo pipefail
cd "$(dirname "$0")/.."
db="i4f_test_$$"
createdb "$db"
trap 'dropdb "$db"; psql -qd postgres -c "drop role if exists anon, authenticated, service_role"' EXIT
psql -qX -v ON_ERROR_STOP=1 -d "$db" -f tests/stub.sql
for migration in migrations/*.sql; do psql -qX -v ON_ERROR_STOP=1 -d "$db" -f "$migration"; done
psql -qXAt -d "$db" -f tests/schema.sql
