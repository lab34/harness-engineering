import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import sonarjs from 'eslint-plugin-sonarjs';
import globals from 'globals';
import ts from 'typescript-eslint';

export default defineConfig(
    globalIgnores(['dist/', 'coverage/', 'playwright-report/', 'test-results/', '.cache/']),
    js.configs.recommended,
    ts.configs.strictTypeChecked,
    ts.configs.stylisticTypeChecked,
    {
        plugins: { sonarjs },
        rules: {
            complexity: ['error', 10],
            'sonarjs/cognitive-complexity': ['error', 15],
        },
        languageOptions: {
            parserOptions: {
                project: ['./tsconfig.json', './tsconfig.node.json'],
                tsconfigRootDir: import.meta.dirname,
            },
        },
    },
    { files: ['src/**'], languageOptions: { globals: globals.browser } },
    {
        files: ['*.config.{ts,js}', 'tests/**', 'tools/**'],
        languageOptions: { globals: globals.node },
    },
    {
        // Plain browser script shared by the docs pages; not part of the TypeScript project.
        files: ['docs/**/*.js'],
        extends: [ts.configs.disableTypeChecked],
        languageOptions: { globals: globals.browser, sourceType: 'script' },
    },
    prettier,
);
