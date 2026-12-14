/*!
 * Copyright (c) 2026 Interop Alliance. All rights reserved.
 */
import { describe, expect, it } from 'vitest'
import { sha256digest } from '../../src/index.js'

describe('sha256digest()', () => {
  it('should hash the UTF-8 encoding of a string', async () => {
    const digest = await sha256digest({ string: 'hello world' })
    expect(Buffer.from(digest).toString('hex')).toBe(
      'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'
    )
  })
})
