import { test, expect, vi, afterEach } from 'vitest'
import { timeFunction } from '@src/time-function.js'
import { pass } from '@blackglory/pass'

const logSpy = vi.spyOn(console, 'log').mockImplementation(pass)

afterEach(() => logSpy.mockClear())

test('timeFunction', () => {
  const fn = timeFunction('foo', (text: string) => text)
  const result = fn('bar')

  expect(logSpy).toBeCalledWith('foo', expect.stringMatching(/^\d+(?:\.\d+)?ms$/))
  expect(result).toBe('bar')
})
