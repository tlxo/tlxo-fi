export default {
  plugins: {
    'postcss-preset-env': {
      stage: 2, // Use stage 2 features (stable but not fully adopted)
      features: {
        'nesting-rules': true,
        'custom-media-queries': true,
        'media-query-ranges': true,
        'custom-properties': true,
        'color-functional-notation': true,
      },
    },
    'postcss-nesting': {},
    'postcss-custom-media': {},
    autoprefixer: {},
  },
};
