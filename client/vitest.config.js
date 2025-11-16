module.exports = {
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
    coverage: {
      provider: 'c8',
      reporter: ['text','lcov'],
      all: true,
      include: ['client/src/**/*'],
      exclude: ['**/*.d.ts', 'node_modules/**', 'dist/**', 'coverage/**'],
      statements: 100,
      branches: 100,
      functions: 100,
      lines: 100
    }
  }
};
