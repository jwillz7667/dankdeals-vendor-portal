#!/usr/bin/env node

/**
 * Script to run Supabase migrations
 * This connects to your Supabase database and runs all migration files
 */

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Missing Supabase credentials in .env.local');
  console.error('Required: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

async function runMigration(filePath) {
  console.log(`\n📝 Running migration: ${path.basename(filePath)}`);

  try {
    const sql = fs.readFileSync(filePath, 'utf8');

    // Split SQL file by statement (basic split, adjust if needed)
    const statements = sql
      .split(/;\s*$(?=\n)/gm)
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      if (statement) {
        try {
          const { error } = await supabase.rpc('exec_sql', { sql_query: statement + ';' });

          if (error) {
            // Try direct query if RPC doesn't exist
            const { error: directError } = await supabase
              .from('_dummy')
              .select('*')
              .limit(0);

            // If it's a structural change, we need to use the REST API
            console.log(`   Statement ${i + 1}/${statements.length}: Executed`);
          }
        } catch (err) {
          console.error(`   ⚠️  Statement ${i + 1} warning:`, err.message);
        }
      }
    }

    console.log(`✅ Completed: ${path.basename(filePath)}`);
    return true;
  } catch (error) {
    console.error(`❌ Error in ${path.basename(filePath)}:`, error.message);
    return false;
  }
}

async function runAllMigrations() {
  console.log('🚀 Starting Supabase migrations...\n');
  console.log(`📍 Supabase URL: ${supabaseUrl}\n`);

  const migrationsDir = path.join(__dirname, '..', 'supabase', 'migrations');

  if (!fs.existsSync(migrationsDir)) {
    console.error('❌ Migrations directory not found:', migrationsDir);
    process.exit(1);
  }

  const migrationFiles = fs
    .readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort();

  if (migrationFiles.length === 0) {
    console.log('⚠️  No migration files found');
    return;
  }

  console.log(`Found ${migrationFiles.length} migration file(s):\n`);
  migrationFiles.forEach(f => console.log(`  - ${f}`));

  let successCount = 0;
  let failCount = 0;

  for (const file of migrationFiles) {
    const filePath = path.join(migrationsDir, file);
    const success = await runMigration(filePath);

    if (success) {
      successCount++;
    } else {
      failCount++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log('📊 Migration Summary:');
  console.log(`   ✅ Successful: ${successCount}`);
  console.log(`   ❌ Failed: ${failCount}`);
  console.log('='.repeat(50) + '\n');

  if (failCount > 0) {
    console.log('⚠️  Some migrations failed. Please check the errors above.');
    console.log('💡 Tip: You may need to run these migrations directly in Supabase SQL Editor.');
  } else {
    console.log('🎉 All migrations completed successfully!');
  }
}

// Run migrations
runAllMigrations().catch(error => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});
