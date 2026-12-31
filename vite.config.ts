import { resolve } from 'node:path';
import { renderSite } from './tools/site-render.ts';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, normalizePath } from 'vite';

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

function readSiteOrigin(value: string | undefined) {
    if (!value) return undefined;
    const url = new URL(value);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
        throw new Error('SITE_ORIGIN must use HTTP or HTTPS');
    }
    if (url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
        throw new Error('SITE_ORIGIN must contain only the site origin');
    }
    return url.origin;
}

function readBasePath(value: string | undefined) {
    if (!value) return '/';
    if (!/^\/(?:[\w.-]+\/)*[\w.-]*$/.test(value) || /(?:^|\/)\.\.?(?:\/|$)/.test(value)) {
        throw new Error('SITE_BASE_PATH must be a site-relative path starting with /');
    }
    return value.endsWith('/') ? value : value + '/';
}

const base = readBasePath(process.env['SITE_BASE_PATH']);
const englishEntry = normalizePath(resolve(import.meta.dirname, 'en/index.html'));

const siteOrigin = readSiteOrigin(process.env['SITE_ORIGIN']);

export default defineConfig({
    base,
    build: {
        rolldownOptions: {
            input: ['index.html', 'fr/index.html', 'en/index.html'].map((file) =>
                resolve(import.meta.dirname, file),
            ),
        },
    },
    plugins: [
        {
            name: 'localized-guide',
            transformIndexHtml: {
                order: 'post',
                handler(html, context) {
                    return renderSite(
                        html,
                        normalizePath(context.filename) === englishEntry ? 'en' : 'fr',
                        { base, origin: siteOrigin },
                    );
                },
            },
        },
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
