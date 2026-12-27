import { execFileSync } from 'child_process'
import path from 'path'

const repoRoot = path.resolve(__dirname, '../../..')

describe('package exports', () => {
  test.each([
    'sentry-testkit/dist/jestMock',
    'sentry-testkit/dist/jestMock.js',
  ])('resolves %s to the built jest mock', specifier => {
    const resolved = execFileSync(
      process.execPath,
      ['-e', `process.stdout.write(require.resolve('${specifier}'))`],
      { cwd: repoRoot, encoding: 'utf8' }
    )

    expect(resolved).toBe(path.resolve(__dirname, '../dist/jestMock.js'))
  })
})
