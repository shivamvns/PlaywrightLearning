import { test, expect } from '@playwright/test'

test.beforeAll('', async () => {
    console.log("This is Before All")
})

test.afterAll('', async () => {
    console.log("This is afterAll")
})

test('test 1', ({ }) => {
    console.log("This is test 1")
})

test('test 2', ({ }) => {
    console.log("This is test 2")
})
test('test 3', ({ }) => {
    console.log("This is test 3")
})
test('test 4', ({ }) => {
    console.log("This is test 4")
})
test('test 5', ({ }) => {
    console.log("This is test 5")
})