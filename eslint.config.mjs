import tseslint from 'typescript-eslint'
import astroParser from 'astro-eslint-parser'

export default tseslint.config(
  {
    // dist/ and .astro/ are generated output — never lint them (CI runs `eslint .`)
    ignores: ['node_modules/', 'mockups/', 'docs/', 'dist/', '.astro/']
  },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.astro'],
    languageOptions: {
      parser: astroParser
    }
  }
)
