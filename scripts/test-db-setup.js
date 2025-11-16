/**
 * Starts a Postgres container via Testcontainers (if available) and runs schema setup.
 * Writes container id to .testdb_container for teardown.
 */
const fs = require('fs');
(async () => {
  try {
    const { GenericContainer } = require('testcontainers');
    console.log('Starting Postgres container via Testcontainers...');
    const container = await new GenericContainer('postgres', '16')
      .withEnv('POSTGRES_USER', 'test')
      .withEnv('POSTGRES_PASSWORD', 'test')
      .withEnv('POSTGRES_DB', 'app_test')
      .withExposedPorts(5432)
      .start();
    const host = container.getHost();
    const port = container.getMappedPort(5432);
    const url = `postgres://test:test@${host}:${port}/app_test`;
    fs.writeFileSync('.testdb_container', container.getId());
    process.env.DATABASE_URL = url;
    console.log('TEST DB URL:', url);

    // Attempt to run server's DB init if present
    try {
      require('../server/src/db-init').run(url);
    } catch (e) {
      console.log('No server/src/db-init or it failed to run automatically:', e.message || e);
    }
  } catch (e) {
    console.warn('Testcontainers failed or not available. Falling back to existing DATABASE_URL if provided.');
    console.warn(e.message || e);
  }
})();
