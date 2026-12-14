/*!
 * Copyright (c) 2026 Interop Alliance. All rights reserved.
 * Copyright (c) 2022 Digital Bazaar, Inc. All rights reserved.
 */
export { DataIntegrityProof } from './DataIntegrityProof.js'
export type {
  Cryptosuite,
  DataIntegrityProofOptions,
  VerifyProofResult
} from './DataIntegrityProof.js'
export type { SignatureSuiteClass } from './SuiteClass.js'
export {
  sha256digest,
  sha384digest,
  sha512digest
} from '@interop/data-integrity-core/sha2digest'
