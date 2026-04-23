#!/bin/bash
set -e

DB="postgresql://even:even_secret@localhost:5432/even_healthcare"

echo "▶ Running schema migration..."
psql "$DB" -f migrations/001_init.sql
echo "✅ Schema created"

echo "▶ Running seed data..."
psql "$DB" -f migrations/002_seed.sql
echo "✅ Seed data inserted"

echo ""
echo "Verification:"
psql "$DB" -c "SELECT COUNT(*) AS facilities FROM facilities;"
psql "$DB" -c "SELECT COUNT(*) AS tests FROM tests;"
psql "$DB" -c "SELECT COUNT(*) AS doctors FROM doctors;"
psql "$DB" -c "SELECT COUNT(*) AS slots FROM slots;"
psql "$DB" -c "SELECT COUNT(*) AS upsell_rules FROM upsell_rules;"