const rollup = require('./rollup.js')

/**
 * Load, transform, bundle and compress JS.
 *
 * @public
 * @param {string} filePath - Absolute path to file.
 * @param {?object} options - Options.
 * @returns {Promise<string>} JS.
 */
// eslint-disable-next-line require-await
module.exports = async function (filePath, options = {}) {
  /* eslint-disable unicorn/prefer-type-error -- Keep the public Error type for invalid arguments. */
  if (typeof filePath !== 'string') throw new Error(`'filePath' must be a string`)
  if (typeof options !== 'object') throw new Error(`'options' must be undefined or an object`)
  /* eslint-enable unicorn/prefer-type-error */

  options = Object.assign(
    {
      optimize: false,
    },
    options,
  )

  return rollup(filePath, options)
}

/**
 * Tell Rosid with which file extension it should load the file.
 *
 * @public
 * @param {?object} options - Options.
 * @returns {string} File extension.
 */
module.exports.in = function (options) {
  return options == null || options.in == null ? '.js' : options.in
}

/**
 * Tell Rosid with which file extension it should save the file.
 *
 * @public
 * @param {?object} options - Options.
 * @returns {string} File extension.
 */
module.exports.out = function (options) {
  return options == null || options.out == null ? '.js' : options.out
}

/**
 * Attach an array to the function, which contains a list of
 * file patterns used by the handler. The array will be used by Rosid for caching purposes.
 *
 * @public
 */
module.exports.cache = ['**/*.js', '**/*.json']
