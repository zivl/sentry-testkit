const sentryTestkit = require('sentry-testkit')
const sentryTestkitBrowser = require('sentry-testkit/browser')

describe('commonjs require', () => {
  it('should return the factory from require', () => {
    expect(sentryTestkit()).toBeDefined()
  })

  it('should allow to require the browser entry', () => {
    expect(sentryTestkitBrowser()).toBeDefined()
  })
})
