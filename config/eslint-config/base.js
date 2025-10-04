/** @type {import('eslint').Linter.Config} */

module.exports = {
  extends: ['@rockeats/eslint-config/react'],
  plugins:['simple-import-sort'],
  rules: {
    'simple-import-sort/imports': 'error',
  }
};