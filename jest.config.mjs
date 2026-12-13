import { withTestSelection } from '@variance-authority/sense/jest';

export default withTestSelection(
  {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    snapshotFormat: { escapeString: true },
    testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
    testPathIgnorePatterns: ['<rootDir>/dist/', '<rootDir>/node_modules/'],
  },
  { suite: 'unit' },
);
