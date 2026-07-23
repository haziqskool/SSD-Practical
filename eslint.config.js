const security = require('eslint-plugin-security');
const globals = require('globals');

module.exports = [
  {
    ignores: [
      'node_modules/**',
      'backend/node_modules/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  {
    ...security.configs.recommended,
    files: ['backend/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: globals.node,
    },
  },
  {
    ...security.configs.recommended,
    files: ['nginx/html/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: globals.browser,
    },
  },
  {
    ...security.configs.recommended,
    files: ['tests/**/*.js', 'playwright.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: globals.node,
    },
  },
];
