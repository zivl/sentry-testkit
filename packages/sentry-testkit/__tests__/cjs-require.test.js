const sentryTestkit = require('../dist/index')
const sentryTestkitBrowser = require('../dist/browser')

describe('commonjs require', () => {
  it('should allow to require both default and non-default exports', () => {
    expect(sentryTestkit()).toBeDefined()
    expect(sentryTestkit.default()).toBeDefined()
  })

  it('should allow to require both default and non-default exports of the browser entry', () => {
    expect(sentryTestkitBrowser()).toBeDefined()
    expect(sentryTestkitBrowser.default()).toBeDefined()
  })
})
