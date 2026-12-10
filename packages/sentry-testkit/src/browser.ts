'use strict'

import { createTestkit } from './testkit'
import { createInitNetworkInterceptor } from './initNetworkInterceptor'
import { createSentryTransport } from './sentryTransport'

function create() {
  const testkit = createTestkit()
  const sentryTransport = createSentryTransport(testkit)
  const initNetworkInterceptor = createInitNetworkInterceptor(testkit)

  return {
    sentryTransport,
    testkit,
    initNetworkInterceptor,
  }
}

create.default = create
export = create
