const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const astroPlugin = require('eslint-plugin-astro');

module.exports = [
  {
    files: ['**/*.{js,cjs,mjs,ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
    },
    rules: {},
  },
  {
    files: ['**/*.astro'],
    // Use the Astro parser and configure it to use the TypeScript parser
    plugins: {
      astro: astroPlugin,
    },
    languageOptions: {
      parser: require('astro-eslint-parser'),
      parserOptions: {
        // parser to be used for the script blocks inside .astro files
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
    processor: 'astro/astro',
  },
];
