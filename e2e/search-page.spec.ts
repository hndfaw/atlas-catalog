import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Atlas Catalog search page', () => {
  test('loads the seeded catalog and accessible search controls', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Search datasets' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: 'Search datasets' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Search results' })).toBeVisible();
    await expect(page.getByRole('article')).toHaveCount(20);
  });

  test('updates the search URL and empty state after a debounced query', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('searchbox', { name: 'Search datasets' }).fill('query-with-no-matching-datasets');
    await expect(page.getByText('No datasets found')).toBeVisible();
    await expect(page).toHaveURL(/q=query-with-no-matching-datasets/);
  });

  test('keeps facet controls labeled and exposes a polite result-count announcement', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('group', { name: 'Tags' })).toBeVisible();
    await expect(page.locator('.search-count')).toHaveAttribute('aria-live', 'polite');
    await expect(page.getByRole('checkbox').first()).toHaveAccessibleName(/\(\d+\)/);
  });

  test('has no serious accessibility violations on the initial results page', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('article').first()).toBeVisible();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''))
      .map((violation) => violation.id)).toEqual([]);
  });
});
