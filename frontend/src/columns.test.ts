import { expect, it } from 'vitest'
import { columns } from './columns'

it.each([
  [0, 1],
  [1, 1],
  [2, 2],
  [3, 3],
  [4, 2],
  [5, 3],
  [6, 3],
  [7, 3],
  [20, 3],
])('%d ta karta %d ustunda turadi', (count, expected) => {
  expect(columns(count)).toEqual({ '--columns': expected })
})
