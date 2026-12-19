export default {
    collectCoverage: true,
    collectCoverageFrom: [
        "**/*.js",
        "!**/node_modules/**",
        "!**/coverage/**",
        "!**/*.test.js"
    ],

    testEnvironment: 'node',
    transform: {},
}
