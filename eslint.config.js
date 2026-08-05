'use strict';

const js = require('@eslint/js');
const globals = require('globals');
const eslintConfigPrettier = require('eslint-config-prettier');
const { defineConfig } = require('eslint/config');

module.exports = defineConfig([
  {
    ignores: ['node_modules/**', 'data/**'],
  },
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
    },
  },
  {
    files: ['public/js/**/*.js'],
    languageOptions: {
      globals: {
        ...globals.browser,
        Api: 'readonly',
        bootstrap: 'readonly',
      },
    },
  },
  {
    files: ['server.js', 'src/**/*.js', 'tests/**/*.js', 'eslint.config.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^next$' }],
    },
  },
  {
    files: ['public/js/api.js'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
  eslintConfigPrettier,
]);
