#!/bin/bash

# =====================================================
# DankDeals Database Setup Script
# =====================================================

set -e

echo "🚀 DankDeals Database Setup"
echo "================================"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ Error: .env.local file not found"
    echo "Please create .env.local with your Supabase credentials"
    exit 1
fi

# Source environment variables
export $(cat .env.local | grep -v '^#' | xargs)

# Check if required variables are set
if [ -z "$NEXT_PUBLIC_SUPABASE_URL" ] || [ -z "$SUPABASE_SERVICE_ROLE_KEY" ]; then
    echo "❌ Error: Missing Supabase credentials in .env.local"
    echo "Required: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY"
    exit 1
fi

echo "✅ Environment variables loaded"
echo "📍 Supabase URL: $NEXT_PUBLIC_SUPABASE_URL"
echo ""

# Extract project reference from URL
PROJECT_REF=$(echo $NEXT_PUBLIC_SUPABASE_URL | sed -n 's/.*https:\/\/\([^.]*\).*/\1/p')

if [ -z "$PROJECT_REF" ]; then
    echo "❌ Error: Could not extract project reference from URL"
    exit 1
fi

echo "📦 Project Reference: $PROJECT_REF"
echo ""

# Function to execute SQL file
execute_sql_file() {
    local file=$1
    local filename=$(basename "$file")

    echo "📝 Executing: $filename"

    # Use curl to post SQL to Supabase
    response=$(curl -s -X POST \
        "https://$PROJECT_REF.supabase.co/rest/v1/rpc/exec_sql" \
        -H "apikey: $SUPABASE_SERVICE_ROLE_KEY" \
        -H "Authorization: Bearer $SUPABASE_SERVICE_ROLE_KEY" \
        -H "Content-Type: application/json" \
        -d "{\"sql\": $(jq -Rs . < "$file")}" \
        2>&1)

    if [ $? -eq 0 ]; then
        echo "   ✅ Completed"
    else
        echo "   ⚠️  Warning: $response"
        echo "   💡 You may need to run this migration in Supabase SQL Editor"
    fi
    echo ""
}

echo "🔄 Running migrations..."
echo "================================"
echo ""

# Run each migration file in order
for migration in supabase/migrations/*.sql; do
    if [ -f "$migration" ]; then
        execute_sql_file "$migration"
    fi
done

echo "================================"
echo "✅ Database setup complete!"
echo ""
echo "📋 Next steps:"
echo "   1. Visit your Supabase dashboard: https://supabase.com/dashboard/project/$PROJECT_REF"
echo "   2. Go to SQL Editor to verify tables were created"
echo "   3. Run 'npm run dev' to start the application"
echo ""
echo "💡 If any migrations failed, you can:"
echo "   - Copy the SQL from supabase/migrations/*.sql"
echo "   - Paste and run it in Supabase SQL Editor"
echo "   - Or use: psql 'your-connection-string' -f supabase/migrations/001_initial_schema.sql"
echo ""
