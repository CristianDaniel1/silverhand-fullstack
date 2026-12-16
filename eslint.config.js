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

// Rules from the typescript-code-style skill: errors in the refactored code (server in stage 4,
// client in stage 6), warnings only for root scripts and configs.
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

/** Client layers (frontend-architecture skill): app → pages → features → shared. */
const clientBoundary = (patterns) => ({
  'no-restricted-imports': ['error', { patterns: [...patterns, REMOVED_LEGACY_UI] }],
});

/** The pre-design-system components were removed in stage 7; keep them from coming back. */
const REMOVED_LEGACY_UI = {
  group: ['**/legacy-ui/**'],
  message: 'Use the design system in @/shared/components/ui.',
};

/** Public entry points are the files at a feature's root (index.ts, forms.ts…), not its folders. */
const FEATURE_INTERNALS = {
  group: ['@/features/*/*/**'],
  message:
    'Import a feature through its public entry points (@/features/<name> or a file at its root), not its folders.',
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
    files: ['server/**/*.ts', 'client/**/*.{ts,tsx}'],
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
  {
    files: ['client/src/shared/**/*.{ts,tsx}'],
    rules: clientBoundary([
      {
        group: ['@/features/**', '@/pages/**', '@/app/**', '**/features/**', '**/pages/**'],
        message: 'Shared code is business-neutral: it must not import features, pages or the app.',
      },
    ]),
  },
  {
    files: ['client/src/features/**/*.{ts,tsx}'],
    rules: clientBoundary([
      {
        group: ['@/features/**', '@/pages/**', '@/app/**', '**/pages/**', '**/app/**'],
        message:
          'A feature must not import other features, pages or the app; compose them in a page. Inside the feature, use relative imports.',
      },
    ]),
  },
  {
    files: ['client/src/pages/**/*.{ts,tsx}'],
    rules: clientBoundary([
      FEATURE_INTERNALS,
      { group: ['@/app/**', '**/app/**'], message: 'Pages must not import the app layer.' },
    ]),
  },
  {
    files: ['client/src/app/**/*.{ts,tsx}'],
    rules: clientBoundary([FEATURE_INTERNALS]),
  },
  prettier,
  {
    // Playwright fixtures receive a `use` callback that is not React's hook.
    files: ['client/e2e/**/*.ts'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
);
