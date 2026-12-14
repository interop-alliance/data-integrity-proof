/*!
 * Copyright (c) 2026 Interop Alliance. All rights reserved.
 */
import { describe, expect, it } from 'vitest'
import { sha256digest, sha384digest, sha512digest } from '../../src/index.js'

describe('sha256digest()', () => {
  it('should hash the UTF-8 encoding of a string', async () => {
    const digest = await sha256digest({ string: 'hello world' })
    expect(Buffer.from(digest).toString('hex')).toBe(
      'b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9'
    )
  })
})

describe('sha384digest()', () => {
  it('should hash the UTF-8 encoding of a string', async () => {
    const digest = await sha384digest({ string: 'hello world' })
    expect(Buffer.from(digest).toString('hex')).toBe(
      'fdbd8e75a67f29f701a4e040385e2e23986303ea10239211af907fcbb83578b3' +
        'e417cb71ce646efd0819dd8c088de1bd'
    )
  })
})

describe('sha512digest()', () => {
  it('should hash the UTF-8 encoding of a string', async () => {
    const digest = await sha512digest({ string: 'hello world' })
    expect(Buffer.from(digest).toString('hex')).toBe(
      '309ecc489c12d6eb4cc40f50c902f2b4d0ed77ee511a7c7a9bcd3ca86d4cd86f' +
        '989dd35bc5ff499670da34255b45b0cfd830e81f605dcf7dc5542e93ae9cd76f'
    )
  })
})
