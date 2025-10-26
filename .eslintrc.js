module.exports = {
  root: true,
  extends: ['@react-native/eslint-config'],
  parserOptions: {
    requireConfigFile: false,
  },
  settings: {
    'import/resolver': {
      typescript: {
        project: './tsconfig.json',
      },
      'babel-module': {},
    },
  },
};
