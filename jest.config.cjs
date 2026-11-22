module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  moduleNameMapper: {
    // Tests don't need real styles or images, so they are replaced with simple stand-ins
    '\\.css$': 'identity-obj-proxy',
    '\\.(svg|png|jpg|jpeg|webp)$': '<rootDir>/src/__mocks__/fileMock.js',
  },
}
