import { expect, test } from '@playwright/test';

test('reflows the complete guide from ultrawide to a zoomed desktop equivalent', async ({
    page,
}) => {
    await page.goto('/fr/');
    for (const width of [2560, 1440, 768, 320]) {
        await page.setViewportSize({ width, height: 900 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
            width,
        );
    }
});

test.describe('touch layout', () => {
    test.use({ hasTouch: true, deviceScaleFactor: 3, viewport: { width: 390, height: 844 } });

    test('keeps the active step usable across a rotation', async ({ page }) => {
        await page.goto('/fr/');
        await page.getByRole('button', { name: 'Étape suivante' }).tap();
        await expect(page.locator('#loop').getByRole('status')).toContainText('Action proposée');
        await page.setViewportSize({ width: 844, height: 390 });
        await page.getByRole('button', { name: 'Étape suivante' }).tap();
        await expect(page.locator('#loop').getByRole('status')).toContainText('Action autorisée');
    });
});
