import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      'no-underscore-dangle': ['error', { allow: ['_id'] }],
      'no-unused-vars': ['error', { argsIgnorePattern: 'next' }],
    },
  },
];
