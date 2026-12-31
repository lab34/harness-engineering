import { expect, test } from '@playwright/test';

test('walks through the simulation with keyboard controls and restores linked steps', async ({
    page,
}) => {
    await page.goto('/en/#step-2');
    const next = page.getByRole('button', { name: 'Next step' });
    const previous = page.getByRole('button', { name: 'Previous step' });
    await expect(page.getByRole('link', { name: /Request an action/ })).toHaveAttribute(
        'aria-current',
        'step',
    );
    await next.press('Enter');
    await expect(page.locator('#loop').getByRole('status')).toContainText('Action allowed');
    await expect(page).toHaveURL(/#step-3$/);
    await previous.press('Space');
    await expect(page.locator('#loop').getByRole('status')).toContainText('Action proposed');
    await page.getByRole('link', { name: /Verify and finish/ }).click();
    await expect(page.locator('#loop').getByRole('status')).toContainText('Test passed');
    await page.getByRole('button', { name: 'Restart' }).press('Enter');
    await expect(page.locator('#loop').getByRole('status')).toContainText('Context prepared');
    await expect(previous).toHaveAttribute('aria-disabled', 'true');
});

test('moves the signal after an action and respects reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/en/');
    const next = page.getByRole('button', { name: 'Next step' });
    await next.click();
    await expect(page.locator('#loop [data-signal="model"]')).toHaveCSS('animation-name', 'across');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await next.click();
    await expect(page.locator('#loop [data-signal="repo"]')).toHaveCSS('animation-name', 'none');
    await expect(page.locator('#loop').getByRole('status')).toContainText('Action allowed');
});
