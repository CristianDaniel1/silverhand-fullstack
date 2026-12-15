import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Libraries that only infrastructure and presentation may use. */
const FRAMEWORK_IMPORTS = [
  'express',
  '@prisma/*',
  'cloudinary',
  'nodemailer',
  'jsonwebtoken',
  'bcryptjs',
  'pino*',
  'multer',
  'zod',
];

// Rules from the typescript-code-style skill. They start as warnings because the existing code
// predates them; they become errors as the refactor stages (6 and 4) bring each area up to date.
const codeStyleRules = {
  'func-style': ['warn', 'expression'],
  'prefer-arrow-callback': 'warn',
  'arrow-body-style': ['warn', 'as-needed'],
  '@typescript-eslint/consistent-type-definitions': ['warn', 'interface'],
  '@typescript-eslint/consistent-type-imports': 'warn',
  '@typescript-eslint/no-non-null-assertion': 'warn',
  '@typescript-eslint/no-explicit-any': 'warn',
  '@typescript-eslint/no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' },
  ],
};

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      'server/src/generated/**',
      'client/public/**',
      '.claude/**',
    ],
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx,js}'],
    rules: codeStyleRules,
  },
  {
    files: ['client/**/*.{ts,tsx}'],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    files: ['server/**/*.ts', 'scripts/**/*.ts', '*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
  {
    // The server was refactored in stage 4: the code style rules are mandatory there.
    files: ['server/**/*.ts'],
    rules: Object.fromEntries(
      Object.entries(codeStyleRules).map(([rule, setting]) => [
        rule,
        Array.isArray(setting) ? ['error', ...setting.slice(1)] : 'error',
      ]),
    ),
  },
  {
    // Clean Architecture boundaries: the domain depends on nothing; the application only on
    // the domain and its own ports. Frameworks and adapters stay in infrastructure/presentation.
    files: ['server/src/domain/**/*.ts', 'server/src/application/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/infrastructure/**',
                '**/presentation/**',
                '**/main/**',
                '**/config/**',
                '**/generated/**',
              ],
              message: 'Domain and application code must not depend on outer layers.',
            },
            {
              group: FRAMEWORK_IMPORTS,
              message: 'Frameworks belong to infrastructure or presentation; use a port instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['server/src/domain/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '**/application/**',
                '**/infrastructure/**',
                '**/presentation/**',
                '**/main/**',
              ],
              message: 'The domain must not depend on other layers.',
            },
            {
              group: FRAMEWORK_IMPORTS,
              message: 'The domain is framework-free.',
            },
          ],
        },
      ],
    },
  },
  prettier,
);
