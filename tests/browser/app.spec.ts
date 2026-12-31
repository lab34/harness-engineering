import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('changes language at the same section and credits the pinned paper', async ({ page }) => {
    await page.goto('/fr/#harnesses');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.getByRole('heading', { name: 'Comparer les harness' })).toBeVisible();
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/en\/#harnesses$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', { name: 'Compare the harnesses' })).toBeVisible();
    await expect(page.locator('.credit a').first()).toHaveAttribute(
        'href',
        'https://arxiv.org/abs/2609.00006v1',
    );
    await expect(page.locator('[data-profile]')).toHaveCount(5);
    await expect(page.locator('.other-profile')).toHaveCount(6);
    await expect(page.locator('.sources')).toContainText('Omnigent');
});

test('updates each side of the comparison independently', async ({ page }) => {
    await page.goto('/en/#harnesses');
    const left = page.getByRole('region', { name: 'First harness' });
    const right = page.getByRole('region', { name: 'Second harness' });
    await expect(left).toContainText('Tools loaded on demand');
    await left.getByRole('combobox').selectOption('gemini-cli');
    await expect(left).toContainText('Model routing');
    await expect(right).toContainText('Cross-session memory');
    await right.getByRole('combobox').selectOption('opencode');
    await expect(right).toContainText('Client–server architecture');
    await right.getByRole('link', { name: 'Read the profile' }).click();
    await expect(page).toHaveURL(/#opencode$/);
});

test('follows the system theme and remembers a manual choice across languages', async ({
    page,
}) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/en/');
    const root = page.locator('html');
    const theme = page.getByLabel('Theme');
    await expect(theme).toHaveValue('system');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(21, 27, 24)');
    await theme.selectOption('light');
    await expect(root).toHaveAttribute('data-theme', 'light');
    await page.getByRole('link', { name: 'Français' }).click();
    await expect(page.getByLabel('Thème')).toHaveValue('light');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 245, 238)');
    await page.getByLabel('Thème').selectOption('system');
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(21, 27, 24)');
});

test('supports the theme when local storage is unavailable', async ({ page }) => {
    await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
            get() {
                throw new Error('Storage disabled');
            },
        });
    });
    await page.goto('/en/');
    await page.getByLabel('Theme').selectOption('dark');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('allows local assets and denies inline script in the built page', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto('/en/');
    await expect(page.getByLabel('Theme')).toBeVisible();
    const logo = page.locator('.wordmark img');
    await expect
        .poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth))
        .toBeGreaterThan(0);
    expect(errors).toEqual([]);
    const blocked = await page.evaluate(
        () =>
            new Promise<string>((resolve) => {
                document.addEventListener(
                    'securitypolicyviolation',
                    (event) => {
                        resolve(event.blockedURI);
                    },
                    { once: true },
                );
                const script = document.createElement('script');
                script.textContent = 'document.title = "unexpected"';
                document.head.append(script);
            }),
    );
    expect(blocked).toBe('inline');
    await expect(page).not.toHaveTitle('unexpected');
});

for (const colorScheme of ['light', 'dark'] as const) {
    test(`reflows and passes automated accessibility checks in ${colorScheme}`, async ({
        page,
    }) => {
        await page.emulateMedia({ colorScheme });
        await page.setViewportSize({ width: 360, height: 740 });
        await page.goto('/fr/');
        await expect(page.getByLabel('Thème')).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
            360,
        );
        expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
}

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('keeps both guides, the full sequence and the default comparison readable', async ({
        page,
    }) => {
        await page.goto('/');
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Anatomie/);
        await expect(page.locator('#loop .step-detail')).toHaveCount(5);
        await expect(page.locator('#loop .step-detail').last()).toBeVisible();
        await expect(page.getByRole('button')).toHaveCount(0);
        await expect(page.getByRole('combobox')).toHaveCount(0);
        await page.getByRole('link', { name: 'English' }).click();
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Anatomy/);
        await expect(page.getByRole('region', { name: 'First harness' })).toContainText(
            'Claude Code',
        );
    });
});

test('serves crawler rules on the site origin', async ({ request }) => {
    const response = await request.get('/robots.txt');
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^text\/plain/);
    expect(await response.text()).toMatch(/^User-agent:\s*\*\s*$/m);
});
