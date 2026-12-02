import type { Config } from "jest";

const config: Config = {
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: "tsconfig.test.json" }],
  },
  collectCoverage: false,
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.test.ts", "!src/typings/**"],
  coverageProvider: "v8",
  coverageReporters: ["text"],
};

export default config;
