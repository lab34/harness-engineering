import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('distinguishes approval and containment and preserves a scenario step across languages', async ({
    page,
}) => {
    await page.goto('/fr/#edge-cases');
    const permissions = page.locator('#permissions');
    await permissions.locator('summary').press('Enter');
    const next = permissions.getByRole('button', { name: 'Étape suivante' });
    await next.press('Enter');
    await expect(permissions.getByRole('status')).toContainText('Action approuvée');
    await next.press('Enter');
    await expect(permissions.getByRole('status')).toContainText('Écriture bloquée');
    await expect(page).toHaveURL(/#permissions-step-3$/);
    await page.getByRole('link', { name: 'English' }).click();
    await expect(permissions.getByRole('status')).toContainText('Write blocked by the sandbox');
    await expect(permissions.getByRole('heading', { name: 'OpenCode' })).toBeVisible();
    await expect(page).toHaveURL(/\/en\/#permissions-step-3$/);
});

test('keeps variant steps independent and fits the expanded case on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/en/#edge-cases');
    const editing = page.locator('#editing');
    await editing.locator('summary').click();
    await editing.getByRole('button', { name: 'Next step' }).click();
    await expect(editing.getByRole('status')).toContainText('Edit rejected');
    const context = page.locator('#context');
    await context.locator('summary').click();
    await expect(editing.getByRole('status')).toBeHidden();
    await expect(context.getByRole('status')).toContainText('Context is nearing its limit');
    await context.getByRole('button', { name: 'Next step' }).click();
    await expect(context.getByRole('status')).toContainText('History condensed');
    await editing.locator('summary').click();
    await expect(editing.getByRole('status')).toContainText('Edit rejected');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        360,
    );
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('opens the briefing and shows all of its evidence', async ({ page }) => {
        await page.goto('/fr/#edge-cases');
        const context = page.locator('#context');
        await context.locator('summary').click();
        await expect(context.locator('.step-detail').last()).toBeVisible();
        await expect(context.getByRole('heading', { name: 'Gemini CLI' })).toBeVisible();
    });
});
