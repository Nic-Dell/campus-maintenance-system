const os = require('node:os');
const path = require('node:path');
const { defineConfig } = require('vitest/config');

require('dotenv').config({ path: '.env.test', override: true });

process.env.DB_DRIVER = 'sqlite';
process.env.DB_SKIP_ADMIN_SEED = '1';
process.env.DB_PATH = path.join(os.tmpdir(), `unifix-lab2-${process.pid}-${Date.now()}.sqlite`);
process.env.SESSION_SECRET = process.env.SESSION_SECRET || 'test-only-secret-not-for-production';

module.exports = defineConfig({
  test: {
    globals: true,
    environment: 'node',
    fileParallelism: false,
    testTimeout: 15000,
    globalSetup: ['./tests/setup/reset-test-db.js'],
    include: ['tests/**/*.test.js']
  }
});
