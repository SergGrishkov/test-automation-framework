import { expect } from '@jest/globals';
import { customMatchers } from '@src/matchers/jest/matchers';

expect.extend(customMatchers);