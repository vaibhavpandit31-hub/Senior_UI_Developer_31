/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest', // <-- use the base preset instead of js-with-ts
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/setupTests.tsx'],
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
}