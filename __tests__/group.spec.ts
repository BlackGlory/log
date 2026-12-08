import { describe, test, expect, vi, afterEach } from 'vitest'
import { group } from '@src/group.js'
import { pass } from '@blackglory/pass'

const groupSpy = vi.spyOn(console, 'group').mockImplementation(pass)
const groupEndSpy = vi.spyOn(console, 'groupEnd').mockImplementation(pass)

afterEach(() => {
  groupSpy.mockClear()
  groupEndSpy.mockClear()
})

describe('group', () => {
  describe('fn', () => {
    test('sync', () => {
      const fn = vi.fn(() => 'foo')

      const result = group(fn)

      expect(result).toBe('foo')
      expect(groupSpy).toBeCalledTimes(1)
      expect(fn).toBeCalledTimes(1)
      expect(groupEndSpy).toBeCalledTimes(1)
    })

    test('async', async () => {
      const fn = vi.fn(async () => 'foo')

      const promise = group(fn)
      const groupEndSpyCalls1 = groupEndSpy.mock.calls.length
      const result = await promise
      const groupEndSpyCalls2 = groupEndSpy.mock.calls.length

      expect(result).toBe('foo')
      expect(groupSpy).toBeCalledTimes(1)
      expect(fn).toBeCalledTimes(1)
      expect(groupEndSpyCalls1).toBe(0)
      expect(groupEndSpyCalls2).toBe(1)
    })
  })

  describe('label', () => {
    test('without label', () => {
      const fn = vi.fn(() => 'foo')

      const result = group(fn)

      expect(result).toBe('foo')
      expect(groupSpy).toBeCalledWith()
    })

    test('with label', () => {
      const fn = vi.fn(() => 'foo')

      const result = group('label', fn)

      expect(result).toBe('foo')
      expect(groupSpy).toBeCalledWith('label')
    })
  })
})
