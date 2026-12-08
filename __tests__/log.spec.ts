import { test, expect, vi, afterEach } from 'vitest'
import { log } from '@src/log.js'
import { pass } from '@blackglory/pass'

const logSpy = vi.spyOn(console, 'log').mockImplementation(pass)

afterEach(() => logSpy.mockClear())

test('log', () => {
  const result = log('foo', 'bar')

  expect(logSpy).toBeCalledWith('foo', 'bar')
  expect(result).toBe('bar')
})
