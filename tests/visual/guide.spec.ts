import { expect, test } from '@playwright/test';

const layouts = [
    { name: 'phone', width: 390, height: 844 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'ultrawide', width: 2560, height: 1080 },
];

for (const { name, width, height } of layouts) {
    test(`guide on ${name}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto('/fr/');
        await page.getByLabel('Thème').selectOption('light');
        await expect(page).toHaveScreenshot(`${name}.png`, { fullPage: true });
    });
}
