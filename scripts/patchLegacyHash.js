// webpack@4 hardcodes createHash('md4') in several places (Compilation, ModuleFilenameHelpers,
// SplitChunksPlugin, ConcatenatedModule). Node 17+ ships OpenSSL 3, which removes md4 from the
// default provider, so any of those code paths throw "digital envelope routines::unsupported".
// Redirect md4 to sha256 at the crypto layer so webpack's build/dev scripts work on modern
// Node without needing --openssl-legacy-provider. This only affects webpack's internal,
// non-cryptographic identifier hashing (module ids, sourcemap disambiguation, etc.) - it
// has no effect on output content.
const crypto = require('crypto')

const originalCreateHash = crypto.createHash
crypto.createHash = (algorithm, options) =>
  originalCreateHash(algorithm === 'md4' ? 'sha256' : algorithm, options)
