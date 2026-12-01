import mockSentryTestkit from './index'

jest.mock('@sentry/browser', () => {
  const { testkit, sentryTransport } = mockSentryTestkit()
  const Sentry = jest.requireActual('@sentry/browser')
  // @ts-expect-error
  global.testkit = testkit
  return Object.assign({}, Sentry, {
    __esModule: true,
    init: (options: any) =>
      Sentry.init(Object.assign({}, options, { transport: sentryTransport })),
  })
})
