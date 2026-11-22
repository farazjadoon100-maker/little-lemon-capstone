import '@testing-library/jest-dom'
import { TextDecoder, TextEncoder } from 'node:util'

// React Router needs these, and Jest's browser-like environment does not include them
Object.assign(globalThis, { TextDecoder, TextEncoder })

// jsdom does not implement scrolling
window.scrollTo = jest.fn()

afterEach(() => {
  localStorage.clear()
  jest.restoreAllMocks()
})
