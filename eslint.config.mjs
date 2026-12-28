import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-config-prettier/flat'

const vitestGlobals = Object.fromEntries(
  [
    'describe',
    'it',
    'test',
    'expect',
    'vi',
    'beforeEach',
    'afterEach',
    'beforeAll',
    'afterAll',
  ].map((name) => [name, 'readonly']),
)

export default defineConfig([
  ...nextVitals,
  {
    files: ['**/*.test.{js,jsx}', 'src/test/**'],
    languageOptions: { globals: vitestGlobals },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts']),
  prettier,
])
