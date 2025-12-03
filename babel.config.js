module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          'graphql-request': 'graphql-request/build/cjs/index.js',
        },
      },
    ],
  ],
};
