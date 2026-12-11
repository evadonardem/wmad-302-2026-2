module.exports = function (api) {
  api.cache(true);
  return {
    // babel-preset-expo already adds the Reanimated / Worklets plugin when it is needed,
    // so it must not be listed again here.
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './',
            '@/components': './components',
            '@/context': './context',
            '@/services': './services',
            '@/hooks': './hooks',
            '@/types': './types',
            '@/utils': './utils',
            '@/constants': './constants',
          },
        },
      ],
    ],
  };
};
