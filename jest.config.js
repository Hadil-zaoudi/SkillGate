const nextJest = require("next/jest");

// Providing the path to your Next.js app directory
const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  // Automatically clear mock calls, instances, contexts, and results before every test
  clearMocks: true,

  // Collect coverage data while running tests
  collectCoverage: true,

  // Specify the directory for coverage files
  coverageDirectory: "coverage",

  // Use jsdom as the test environment (necessary for Next.js apps)
  testEnvironment: "jsdom",

  // Module name mapping for handling CSS and asset imports
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "<rootDir>/src/__mocks__/styleMock.js",
    "\\.(jpg|jpeg|png|gif|webp|svg)$": "<rootDir>/src/__mocks__/fileMock.js",
  },

  // Run setup scripts after Jest environment is ready
  setupFilesAfterEnv: ["<rootDir>/src/jest.setup.js"],

  // Transform configuration to handle various file types
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest", // Use Babel for JavaScript/TypeScript files
  },

  // Ignore transforming specific patterns like node_modules
  transformIgnorePatterns: ["/node_modules/", "\\.pnp\\.[^\\/]+$"],
};

module.exports = createJestConfig(customJestConfig);
