module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'babel-plugin-styled-components',
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@': './src',
          '@Mdatas': './src/assets/datas',
        },
      },
    ],
    'react-native-reanimated/plugin',
  ],
};
