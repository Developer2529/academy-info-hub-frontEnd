import { expect, test, describe } from 'vitest'
import { sum, addArray } from '../../src/helpers/sum'

describe('Todas las pruebas', () => {

test('adds 1 + 2 to equal 3', () => {
  //preparacion
  const a = 1
  const b = 2

  //estimulo
  const result = sum(a, b)

  //El comportamiento esperado
  expect(result).toBe(a + b)
})

test('total of the amount should be 42', () => {
  //preparacion 
  
  //estimulo
  const result_1 = addArray([39,1,2])

  //result

  expect(result_1).toBe(42)
})

test('hello', () => {
  //estimulo
  const disc = -5
  const numberArray = [5, 5, 20]  

  console.log(numberArray);
  
  //result
  const total = addArray(numberArray ) + disc
 console.log(total);
  //expected
  expect(total).toBe(25)
})


})

