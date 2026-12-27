import tseslint from 'typescript-eslint'
import astroParser from 'astro-eslint-parser'

export default tseslint.config(
  {
    ignores: ['node_modules/', 'mockups/', 'docs/', '.astro/', 'dist/']
  },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.astro'],
    languageOptions: {
      parser: astroParser
    }
  }
)
