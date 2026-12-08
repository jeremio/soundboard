import antfu from '@antfu/eslint-config'

export default antfu(
  {
    vue: true,
    typescript: true,
  },
  {
    files: ['**/*.vue'],
    rules: {
      'vue/block-order': ['error', {
        order: [['template', 'script'], 'style'],
      }],
    },
  },
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  {
    // Style de la v10 ecarte : il coupe chaque ternaire et deplie chaque tableau d'un seul objet.
    rules: {
      'antfu/reasonable-newline': 'off',
    },
  },
)
