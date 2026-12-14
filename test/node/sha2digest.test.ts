/*!
 * Copyright (c) 2026 Interop Alliance. All rights reserved.
 */
import { describe, expect, it } from 'vitest'
import { sha256digest, sha384digest, sha512digest } from '../../src/index.js'

describe('sha2 digest exports', () => {
  it('should export the three digest functions', () => {
    expect(typeof sha256digest).toBe('function')
    expect(typeof sha384digest).toBe('function')
    expect(typeof sha512digest).toBe('function')
  })

  it('should produce a known SHA-256 vector', async () => {
    const digest = await sha256digest({ string: 'hello world' })
    expect(Buffer.from(digest).toString('hex')).toBe(
      'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'
    )
  })
})
