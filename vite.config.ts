import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

// Ship the policy with the HTML even on static hosts without custom headers.
// Only apply it to builds. Vite's development server injects CSS and uses a socket.
const policy = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
].join('; ');

export default defineConfig({
    plugins: [
        tailwindcss(),
        {
            name: 'production-csp',
            apply: 'build',
            transformIndexHtml() {
                return [
                    {
                        tag: 'meta',
                        attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
                        injectTo: 'head-prepend',
                    },
                ];
            },
        },
    ],
});
