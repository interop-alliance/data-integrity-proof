import { test, expect } from '@playwright/test'

/**
 * Smoke test for the browser isomorphic code path: the package root's SHA-2
 * re-exports and base58btc encoding, exercised in real Chromium via the Vite
 * dev server. The full sign/verify suite runs in Node (see test/node).
 */
test('browser root exports sha256digest with a known vector', async ({
  page
}) => {
  await page.goto('/test/index.html')
  const result = await page.evaluate(async () => {
    const mod = await import('/src/index.ts')
    const digest = await mod.sha256digest({ string: 'hello world' })
    return {
      hasAll:
        typeof mod.sha256digest === 'function' &&
        typeof mod.sha384digest === 'function' &&
        typeof mod.sha512digest === 'function',
      hex: [...digest].map(b => b.toString(16).padStart(2, '0')).join('')
    }
  })
  expect(result.hasAll).toBe(true)
  expect(result.hex).toBe(
    'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'
  )
})

test('browser base58btc round-trips bytes', async ({ page }) => {
  await page.goto('/test/index.html')
  const result = await page.evaluate(async () => {
    const { base58btc } = await import('/src/baseX.ts')
    const bytes = new Uint8Array([1, 2, 3, 4, 5])
    const encoded = base58btc.encode(bytes)
    const decoded = base58btc.decode(encoded)
    return { encoded, matches: [...decoded].join(',') === [...bytes].join(',') }
  })
  expect(typeof result.encoded).toBe('string')
  expect(result.matches).toBe(true)
})
