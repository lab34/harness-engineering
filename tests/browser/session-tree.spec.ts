import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('changes conversation branches independently of the simulated file', async ({ page }) => {
    await page.goto('/fr/#session-tree');
    const tree = page.locator('#session-tree');
    const branchB = tree.getByRole('link', { name: /B · Garder/ });
    const file = tree.getByRole('heading', { name: /Fichier sur disque/ }).locator('..');
    await expect(file).toContainText('Correctif A');
    await branchB.press('Enter');
    await expect(branchB).toHaveAttribute('aria-current', 'true');
    await expect(file).toContainText('Correctif A');
    await expect(tree.getByRole('status')).toContainText('Version du fichier · Correctif A');

    await tree.getByRole('button', { name: 'Restaurer le fichier initial' }).press('Enter');
    await expect(file.locator('pre:visible')).toContainText("return raw || 'Untitled';");
    await expect(branchB).toHaveAttribute('aria-current', 'true');
    const apply = tree.getByRole('button', { name: 'Appliquer le correctif actif' });
    await apply.press('Space');
    await expect(file.locator('pre:visible')).toContainText('raw.trim().length === 0');
    await tree.getByRole('link', { name: /Point commun/ }).press('Enter');
    await expect(file.locator('pre:visible')).toContainText('raw.trim().length === 0');
    await expect(apply).toHaveAttribute('aria-disabled', 'true');
});

test('preserves a branch link across languages with reduced motion on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await page.goto('/fr/#session-preserve');
    const tree = page.locator('#session-tree');
    await expect(tree.locator('#session-preserve')).toHaveAttribute('aria-current', 'true');
    await page.getByRole('link', { name: 'English' }).click();
    await expect(page).toHaveURL(/\/en\/#session-preserve$/);
    await expect(tree.getByRole('status')).toContainText('File version · Fix A');
    await tree.locator('#session-trim').click();
    await expect(tree.locator('[data-left-edge]')).toHaveCSS('animation-name', 'none');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
        360,
    );
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('shows the tree and all three file versions as readable content', async ({ page }) => {
        await page.goto('/en/#session-tree');
        const tree = page.locator('#session-tree');
        await expect(tree.locator('pre:visible')).toHaveCount(3);
        await expect(tree.getByRole('button')).toHaveCount(0);
        await expect(tree.getByText('Isolate the experiments')).toBeVisible();
        const codex = tree
            .getByRole('listitem')
            .filter({ hasText: /Codex opens a separate conversation thread/ });
        await expect(codex.getByRole('link')).toHaveAttribute(
            'href',
            'https://arxiv.org/pdf/2609.00006v1#page=42',
        );
    });
});
