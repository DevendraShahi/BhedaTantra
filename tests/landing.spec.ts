import { test, expect } from '@playwright/test'

test.describe('Landing Page', () => {
  test('loads homepage and displays tagline', async ({ page }) => {
    await page.goto('/')
    
    // Check tagline
    await expect(page.getByText('Ideas, debate, and accountability—together.')).toBeVisible()
    
    // Check logo
    await expect(page.getByText('bhedatantra')).toBeVisible()
    
    // Check navigation elements
    await expect(page.getByRole('button', { name: 'Toggle dark mode' })).toBeVisible()
  })

  test('form fields are present and functional', async ({ page }) => {
    await page.goto('/')
    
    // Navigate to form
    await page.getByRole('link', { name: 'Contribute Ideas' }).click()
    
    // Check form fields
    await expect(page.getByLabel('Idea Title *')).toBeVisible()
    await expect(page.getByLabel('Category *')).toBeVisible()
    await expect(page.getByLabel('Summary *')).toBeVisible()
    await expect(page.getByLabel('Impact Scope *')).toBeVisible()
    
    // Test form validation
    await page.getByRole('button', { name: 'Submit Idea' }).click()
    await expect(page.getByText('Title is required')).toBeVisible()
  })

  test('language toggle works', async ({ page }) => {
    await page.goto('/')
    
    // Check initial language
    await expect(page.getByText('Ideas, debate, and accountability—together.')).toBeVisible()
    
    // Toggle to Nepali
    await page.getByText('नेपाली').click()
    await expect(page.getByText('विचार, बहस र जवाफदेहिता—सँगै।')).toBeVisible()
    
    // Toggle back to English
    await page.getByText('English').click()
    await expect(page.getByText('Ideas, debate, and accountability—together.')).toBeVisible()
  })

  test('has proper metadata', async ({ page }) => {
    await page.goto('/')
    
    await expect(page).toHaveTitle('bhedatantra - Ideas, debate, and accountability—together.')
    
    // Check meta description
    const metaDescription = page.locator('meta[name="description"]')
    await expect(metaDescription).toHaveAttribute('content', /meaningful discourse/)
  })

  test('dark mode toggle works', async ({ page }) => {
    await page.goto('/')
    
    const darkModeButton = page.getByRole('button', { name: 'Toggle dark mode' })
    
    // Toggle dark mode
    await darkModeButton.click()
    
    // Check if dark mode is applied (you can check for specific dark mode styles)
    const html = page.locator('html')
    await expect(html).toHaveClass(/dark/)
  })
})