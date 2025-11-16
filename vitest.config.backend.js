module.exports = {
  test: {
    environment: 'node',
    coverage: {
      provider: 'c8',
      reporter: ['text', 'lcov'],
      all: true,
      include: ['server/**/*', 'shared/**/*'],
      exclude: ['**/*.d.ts', 'node_modules/**', 'dist/**', 'coverage/**'],
      statements: 100,
      branches: 100,
      functions: 100,
      lines: 100
    }
  }
};
